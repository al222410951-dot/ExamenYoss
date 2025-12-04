import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView, ActivityIndicator, Linking, Alert } from 'react-native';
import * as Location from 'expo-location';
import PrimaryButton from '../components/PrimaryButton';

interface LocationCoords {
  latitude: number;
  longitude: number;
}

const GpsScreen: React.FC = () => {
  const [location, setLocation] = useState<LocationCoords | null>(null);
  const [locationPermissionStatus, setLocationPermissionStatus] = useState<string | null>(null);
  const [loadingLocation, setLoadingLocation] = useState<boolean>(false);

  const requestLocation = async () => {
    setLoadingLocation(true);
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      setLocationPermissionStatus(status);

      if (status !== 'granted') {
        setLocation(null);
        return;
      }

      const currentLocation = await Location.getCurrentPositionAsync({});
      setLocation({
        latitude: currentLocation.coords.latitude,
        longitude: currentLocation.coords.longitude,
      });
    } catch (e) {
      setLocationPermissionStatus('error');
    } finally {
      setLoadingLocation(false);
    }
  };

  const openInMaps = () => {
    if (!location) {
      Alert.alert('Ubicación', 'Primero obtén tu ubicación.');
      return;
    }

    const url = `https://www.google.com/maps/search/?api=1&query=${location.latitude},${location.longitude}`;
    Linking.openURL(url).catch(() => {
      Alert.alert('Error', 'No se pudo abrir Google Maps.');
    });
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent}>
        <View style={styles.container}>
          <Text style={styles.header}>Buscar tienda en Google maps </Text>
          <Text style={styles.sectionText}>
            Solicita permisos de ubicación, obtén tus coordenadas actuales y luego ábrelas en Google Maps.
          </Text>

          <PrimaryButton label="Obtener tu ubicación" onPress={requestLocation} />
          {loadingLocation && <ActivityIndicator size="small" color="#16a34a" />}
          {locationPermissionStatus === 'denied' && (
            <Text style={styles.error}>Permiso de ubicación denegado</Text>
          )}
          {location && (
            <Text style={styles.locationText}>
              Lat: {location.latitude.toFixed(6)} | Lng: {location.longitude.toFixed(6)}
            </Text>
          )}

          <PrimaryButton label="Abrir Maps y buscar tienda" onPress={openInMaps} />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#f9fafb',
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 16,
  },
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#f9fafb',
  },
  header: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 12,
  },
  sectionText: {
    fontSize: 14,
    color: '#4b5563',
    marginBottom: 12,
  },
  error: {
    color: '#b91c1c',
    marginTop: 6,
    marginBottom: 4,
  },
  locationText: {
    marginTop: 10,
    fontSize: 14,
    color: '#111827',
    marginBottom: 12,
  },
});

export default GpsScreen;
