import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  StyleSheet,
  Alert,
  ScrollView,
} from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import * as Location from 'expo-location';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { BirdEntry } from '../types/types';

export default function AddEntryScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id?: string }>(); // Pobieramy id z URL

  const [name, setName] = useState<string>('');
  const [image, setImage] = useState<string | null>(null);

  // Funkcja: Ładowanie danych do edycji
  useEffect(() => {
    if (id) {
      loadEntryData();
    }
  }, [id]);

  const takePhoto = async () => {
    // Prośba o uprawnienia do aparatu
    const { status } = await ImagePicker.requestCameraPermissionsAsync();

    if (status !== 'granted') {
      Alert.alert('Błąd', 'Aplikacja potrzebuje dostępu do aparatu, aby zrobić zdjęcie!');
      return;
    }

    const result = await ImagePicker.launchCameraAsync({
      allowsEditing: true,
      aspect: [4, 3],
      quality: 0.7,
    });

    if (!result.canceled) {
      setImage(result.assets[0].uri);
    }
  };

  const loadEntryData = async () => {
    const existingData = await AsyncStorage.getItem('birb_entries');
    if (existingData) {
      const entries: BirdEntry[] = JSON.parse(existingData);
      const entryToEdit = entries.find(e => e.id === id);
      if (entryToEdit) {
        setName(entryToEdit.name);
        setImage(entryToEdit.imageUri);
      }
    }
  };

  const handleSave = async () => {
  if (!name.trim() || !image) {
    Alert.alert('Błąd', 'Uzupełnij dane.');
    return;
  }

  try {
    const existingData = await AsyncStorage.getItem('birb_entries');
    let entries = existingData ? JSON.parse(existingData) : [];

    if (id) {
      // Edycja (nazwa/zdjęcie)
      entries = entries.map((e: any) => e.id === id ? { ...e, name, imageUri: image } : e);
    } else {
      // Nowy wpis - pobieramy lokalizację i adres
      const { status } = await Location.requestForegroundPermissionsAsync();
      let readableAddress = "Nieznana lokalizacja";

      if (status === 'granted') {
        const loc = await Location.getCurrentPositionAsync({});
        // REVERSE GEOCODING:
        const reverseGeocode = await Location.reverseGeocodeAsync({
          latitude: loc.coords.latitude,
          longitude: loc.coords.longitude
        });

        if (reverseGeocode.length > 0) {
          const { city, street, streetNumber } = reverseGeocode[0];
          readableAddress = `${city || ''} ${street || ''} ${streetNumber || ''}`.trim() || "Okolica nieznana";
        }
      }

      const newEntry: BirdEntry = {
        id: Date.now().toString(),
        name: name.trim(),
        imageUri: image,
        address: readableAddress,
        timestamp: Date.now(),
      };
      entries.push(newEntry);
    }

    await AsyncStorage.setItem('birb_entries', JSON.stringify(entries));
    router.back();
  } catch (e) {
    Alert.alert('Błąd', 'Wystąpił problem przy pobieraniu adresu.');
  }
};

  const deleteEntry = async () => {
    Alert.alert("Usuń wpis", "Czy na pewno chcesz usunąć tę obserwację?", [
      { text: "Anuluj", style: "cancel" },
      {
        text: "Usuń", style: "destructive", onPress: async () => {
          const existingData = await AsyncStorage.getItem('birb_entries');
          if (existingData) {
            const entries: BirdEntry[] = JSON.parse(existingData);
            const filtered = entries.filter(e => e.id !== id);
            await AsyncStorage.setItem('birb_entries', JSON.stringify(filtered));
            router.back();
          }
        }
      }
    ]);
  };

  return (
    <ScrollView contentContainerStyle={styles.scrollContainer}>
      <View style={styles.container}>
        <Text style={styles.header}>{id ? 'Edytuj Obserwację' : 'Nowa Obserwacja'}</Text>

        <Text style={styles.label}>Co to za ptak?</Text>
        <TextInput
          style={styles.input}
          value={name}
          onChangeText={setName}
          placeholder="np. Kowalik, Sikorka..."
          placeholderTextColor="#999"
        />

        <TouchableOpacity style={styles.cameraButton} onPress={takePhoto}>
          <Text style={styles.cameraButtonText}>📸 Zrób zdjęcie</Text>
        </TouchableOpacity>

        {image ? (
          <Image source={{ uri: image }} style={styles.previewImage} />
        ) : (
          <View style={styles.placeholderImage}>
            <Text style={styles.placeholderText}>Brak zdjęcia</Text>
          </View>
        )}

        <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
          <Text style={styles.saveButtonText}>
            {id ? 'Zapisz Zmiany' : 'Dodaj do Birbwatch'}
          </Text>
        </TouchableOpacity>
        {id && (
          <TouchableOpacity onPress={deleteEntry} style={{ marginTop: 20 }}>
            <Text style={{ color: 'red', textAlign: 'center' }}>Usuń obserwację</Text>
          </TouchableOpacity>
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollContainer: {
    flexGrow: 1,
    backgroundColor: '#f5f5f5',
  },
  container: {
    padding: 20,
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 20,
    textAlign: 'center',
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
    color: '#555',
  },
  input: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    marginBottom: 20,
  },
  cameraButton: {
    backgroundColor: '#007AFF',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 15,
  },
  cameraButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  previewImage: {
    width: '100%',
    height: 250,
    borderRadius: 12,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#ccc',
  },
  placeholderImage: {
    width: '100%',
    height: 150,
    backgroundColor: '#e0e0e0',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
    borderStyle: 'dashed',
    borderWidth: 2,
    borderColor: '#bbb',
  },
  placeholderText: {
    color: '#888',
  },
  footer: {
    marginTop: 10,
  },
  saveButton: {
    backgroundColor: '#2e7d32',
    padding: 18,
    borderRadius: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },
  saveButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 18,
  },
});