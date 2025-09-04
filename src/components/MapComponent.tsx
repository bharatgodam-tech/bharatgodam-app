import React, {useEffect, useRef, useState} from 'react';
import {StyleSheet, View} from 'react-native';
import MapView, {Marker, Region} from 'react-native-maps';
import getAddressFromLocation, {fetchGeocodeData} from '../utils/Location';

export type Address = {
  locality_area: string;
  landmark: string;
  pincode: string;
  city: string;
  State: string;
};

export type Location = {
  latitude: number;
  longitude: number;
};

interface MapComponentProps {
  onAddressSelected: (address: Address | undefined, markerPos?: {latitude: number, longitude: number}) => void;
}

const MapComponent: React.FC<MapComponentProps> = ({onAddressSelected}) => {
  const mapRef = useRef<MapView | null>(null); // Reference for MapView

  const [region, setRegion] = useState<Region>({
    latitude: 20.5937, // Default to India (Delhi coordinates)
    longitude: 78.9629,
    latitudeDelta: 0.0922,
    longitudeDelta: 0.0421,
  });

  const [markerPosition, setMarkerPosition] = useState<Location>({
    latitude: 20.5937, // Default to India
    longitude: 78.9629,
  });

  useEffect(() => {
    console.log('MapComponent: Initializing location services...');
    
    getAddressFromLocation((address: Address, location: Location) => {
      console.log('MapComponent: Received location data:', { 
        hasAddress: !!address, 
        location: location,
        addressDetails: address 
      });
      
      if (address && location) {
        console.log('MapComponent: Updating map with real location');

        setMarkerPosition(location);
        onAddressSelected(address, location);

        const newRegion = {
          latitude: location.latitude,
          longitude: location.longitude,
          latitudeDelta: region.latitudeDelta,
          longitudeDelta: region.longitudeDelta,
        };

        setRegion(newRegion);

        // Animate the map to the new location
        if (mapRef.current) {
          mapRef.current.animateToRegion(newRegion, 1000);
        }
      } else {
        console.log('MapComponent: Using default location (address or location is null)');
        // Still call onAddressSelected with null address but current marker position
        onAddressSelected(address, location || markerPosition);
      }
    });
  }, []);

    const handleDragEnd = async (e: any) => {
    const {latitude, longitude} = e.nativeEvent.coordinate;
    console.log('Marker dragged to:', latitude, longitude);

    setMarkerPosition({latitude, longitude});

    const address = await fetchGeocodeData(latitude, longitude);
    if (address) {
      // Pass address and coordinates to parent component
      onAddressSelected(address, {latitude, longitude});
      
      // Log coordinates for debugging
      console.log('Map coordinates updated:', {latitude, longitude});
    }    const newRegion = {
      latitude,
      longitude,
      latitudeDelta: region.latitudeDelta,
      longitudeDelta: region.longitudeDelta,
    };

    setRegion(newRegion);

    // Animate the map to the new position
    if (mapRef.current) {
      mapRef.current.animateToRegion(newRegion, 1000);
    }
  };

  return (
    <View style={styles.container}>
      <MapView
        ref={mapRef} // Assigning reference to MapView
        style={styles.map}
        initialRegion={region}
        showsUserLocation={true}
        showsMyLocationButton={true}
        followsUserLocation={false}
      >
        <Marker
          coordinate={markerPosition}
          draggable
          onDragEnd={handleDragEnd}
        />
      </MapView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'flex-end',
    alignItems: 'center',
  },
  map: {
    ...StyleSheet.absoluteFillObject,
    height: '100%',
    width: '100%',
  },
});

export default MapComponent;
