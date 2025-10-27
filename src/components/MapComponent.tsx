import React, {useEffect, useRef, useState} from 'react';
import {StyleSheet, View} from 'react-native';
import MapView, {Marker, Region} from 'react-native-maps';
import {ActivityIndicator} from 'react-native-paper';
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
  onAddressSelected: (address: Address | undefined, markerPos?: Location) => void;
}

const MapComponent: React.FC<MapComponentProps> = ({onAddressSelected}) => {
  const mapRef = useRef<MapView | null>(null); // Reference for MapView

  const [region, setRegion] = useState<Region>({
    latitude: 20.5937, // Default to India coordinates
    longitude: 78.9629,
    latitudeDelta: 0.0922,
    longitudeDelta: 0.0421,
  });

  const [markerPosition, setMarkerPosition] = useState<Location>({
    latitude: 20.5937, // Default to India coordinates
    longitude: 78.9629,
  });

  const [isLoadingLocation, setIsLoadingLocation] = useState(true);

  useEffect(() => {
    console.log('Fetching user location...');
    setIsLoadingLocation(true);

    getAddressFromLocation((address: Address, location: Location) => {
      if (address && location) {
        console.log('User location:', location.latitude, location.longitude);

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
      }
      setIsLoadingLocation(false);
    });

    // Set a timeout to stop loading if location takes too long
    const timeout = setTimeout(() => {
      setIsLoadingLocation(false);
    }, 10000);

    return () => clearTimeout(timeout);
  }, []);

  const handleDragEnd = async (e: any) => {
    const {latitude, longitude} = e.nativeEvent.coordinate;
    console.log('Marker dragged to:', latitude, longitude);

    setMarkerPosition({latitude, longitude});

    const address = await fetchGeocodeData(latitude, longitude);
    if (address) {
      onAddressSelected(address);
    }

    const newRegion = {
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
        initialRegion={region}>
        <Marker
          coordinate={markerPosition}
          draggable
          onDragEnd={handleDragEnd}
        />
      </MapView>
      {isLoadingLocation && (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#0C447D" />
        </View>
      )}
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
  loadingContainer: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: [{ translateX: -25 }, { translateY: -25 }],
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
    borderRadius: 50,
    padding: 10,
  },
});

export default MapComponent;
