import React, { useState, useEffect } from 'react';
import { View, StyleSheet } from 'react-native';
import MapView, { Marker, Region } from 'react-native-maps';
import getAddressFromLocation, { fetchGeocodeData } from '../utils/Location';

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
  onAddressSelected: (address: Address | undefined) => void;
}

const MapComponent: React.FC<MapComponentProps> = ({ onAddressSelected }) => {
  const [region, setRegion] = useState<Region>({
    latitude: 37.78825,
    longitude: -122.4324,
    latitudeDelta: 0.0922,
    longitudeDelta: 0.0421,
  });

  const [markerPosition, setMarkerPosition] = useState<Location>({
    latitude: 37.78825,
    longitude: -122.4324,
  });

  useEffect(() => {
    console.log('Fetching user location...');
    
    getAddressFromLocation((address: Address, location: Location) => {
      if (address && location) {
        console.log('User location:', location.latitude, location.longitude);
        
        setMarkerPosition(location);
        onAddressSelected(address);

        setRegion((prevRegion) => ({
          ...prevRegion,
          latitude: location.latitude,
          longitude: location.longitude,
        }));
      }
    });
  }, []);

  const handleDragEnd = async (e: any) => {
    const { latitude, longitude } = e.nativeEvent.coordinate;
    console.log('Marker dragged to:', latitude, longitude);

    setMarkerPosition({ latitude, longitude });
    const address = await fetchGeocodeData(latitude, longitude);
    
    if (address) {
      onAddressSelected(address);
    }
  };

  return (
    <View style={styles.container}>
      <MapView
        style={styles.map}
        region={region}
        onRegionChangeComplete={(region) => setRegion(region)}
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
