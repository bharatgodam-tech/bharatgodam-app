import { PermissionsAndroid, Platform } from 'react-native';
import Geolocation from '@react-native-community/geolocation';
import { set } from './auth';


const GOOGLE_MAPS_API_KEY = 'AIzaSyA45cVTPi8-ePUls0EQsv2q7nSAZIUux9Y';

async function getAddressFromLocation(cb: (address: any, location: {latitude: number, longitude: number}) => void) {
  console.log('Location: Requesting location permission...');
  
  const granted = await requestLocationPermission();
  console.log('Location: Permission granted:', granted);
  
  if (!granted) {
    console.warn('Location: Permission not granted, using default location');
    cb(null, { latitude: 20.5937, longitude: 78.9629 }); // Default to India
    return;
  }
  
  console.log('Location: Getting current position...');
  try {
    Geolocation.getCurrentPosition(
      async (location) => {
        const { latitude, longitude } = location.coords;
        console.log('Location: Current position obtained:', latitude, longitude);
        
        try {
          console.log('Location: Fetching address from Google Maps API...');
          const address = await fetchGeocodeData(latitude, longitude);
          console.log('Location: Address fetched successfully:', address);
          cb(address, { latitude, longitude });
        } catch (error) {
          console.error('Location: Error fetching address:', error);
          // Even if geocoding fails, still provide the location
          console.log('Location: Providing location without address due to geocoding error');
          cb(null, { latitude, longitude });
        }
      },
      (error) => {
        console.error('Location: Error getting current position:', error);
        console.log('Location: Using default location due to error');
        cb(null, { latitude: 20.5937, longitude: 78.9629 }); // Default to India
      },
      {
        enableHighAccuracy: true,
        timeout: 15000,
        maximumAge: 10000
      }
    );
  } catch (error) {
    console.error('Location: Exception in getCurrentPosition:', error);
    cb(null, { latitude: 20.5937, longitude: 78.9629 }); // Default to India
  }
}

export async function fetchGeocodeData(latitude: number, longitude: number) {
  try {
    const url = `https://maps.googleapis.com/maps/api/geocode/json?latlng=${latitude},${longitude}&key=${GOOGLE_MAPS_API_KEY}`;
    console.log('Geocoding URL:', url);
    
    const response = await fetch(url);
    const data = await response.json();
    
    console.log('Geocoding response status:', data.status);

    if (data.status === 'OK' && data.results && data.results.length > 0) {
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

      console.log('Parsed address:', address);
      return address;
    } else {
      console.error('Geocoding failed:', data.status, data.error_message);
      return null;
    }
  } catch (error) {
    console.error('Error in fetchGeocodeData:', error);
    return null;
  }
}export async function requestLocationPermission() {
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