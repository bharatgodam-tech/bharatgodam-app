import { PermissionsAndroid, Platform } from 'react-native';
import Geolocation from '@react-native-community/geolocation';
import { set } from './auth';


const GOOGLE_MAPS_API_KEY = 'AIzaSyA45cVTPi8-ePUls0EQsv2q7nSAZIUux9Y';

async function getAddressFromLocation(cb: (address: any, location: any) => void) {
  const granted = await requestLocationPermission();
  if (!granted) {
    console.warn('Location permission not granted');
    cb(null, null); // Call callback with null values
    return;
  }
  try {
    Geolocation.getCurrentPosition(async(location) => {
      const { latitude, longitude } = location.coords;
      console.log(latitude,longitude)
      try {
        const temp = await fetchGeocodeData(latitude, longitude);
        console.log(temp,111)
        cb(temp, { latitude, longitude })
      } catch (geocodeError) {
        console.error('Error fetching geocode data:', geocodeError);
        cb(null, { latitude, longitude }); // Call with location but no address
      }
    }, (error) => {
      console.error('Error getting current position:', error);
      cb(null, null); // Call with null values on error
    }, {
      enableHighAccuracy: true,
      timeout: 15000,
      maximumAge: 10000
    });
  } catch (error) {
    console.error('Error getting location:', error);
    cb(null, null); // Call with null values on error
  }
}

export async function fetchGeocodeData(latitude: number, longitude: number) {
  const url = `https://maps.googleapis.com/maps/api/geocode/json?latlng=${latitude},${longitude}&key=${GOOGLE_MAPS_API_KEY}`;
  const response = await fetch(url);
  const data = await response.json();
  // console.log(data)

  if (data.status === 'OK') {
    const addressComponents = data.results[0].address_components;
    const address = {
      locality_area: '',
      landmark: '',
      pincode: '',
      city: '',
      State: '',
    };

    for (const component of addressComponents) {
      const types = component.types;
      switch (true) {
        case types.includes('sublocality_level_1'): // Locality (e.g., neighborhood)
          address.locality_area = component.long_name;
          break;
        case types.includes('sublocality_level_2'): // Landmark (e.g., point of interest)
          address.landmark = component.long_name;
          break;
        case types.includes('postal_code'):
          address.pincode = component.long_name;
          break;
        case types.includes('locality'):
          address.city = component.long_name;
          break;
        case types.includes('administrative_area_level_1'): // State
          address.State = component.long_name;
          break;
      }
    }

    return address
  } else {
    console.error('Error fetching geocode data:', data.status);
  }
}

export async function requestLocationPermission() {
  if (Platform.OS === 'android') {
    const granted = await PermissionsAndroid.request(
      PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
      {
        title: 'Location Permission',
        message: 'This app needs access to your location to provide you with the best experience.',
        buttonPositive:'Allow',
        buttonNegative:'Deny'
      }
    );
    if (granted === PermissionsAndroid.RESULTS.GRANTED) {
      return true;
    } else {
      return false;
    }
  } else {
    // iOS permission handling (if needed)
    return true; // Assuming iOS permission is handled automatically
  }
}

export default getAddressFromLocation;