import React, { useState, useCallback } from 'react';
import {
  View,
  StyleSheet,
} from 'react-native';
import { useFocusEffect } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { BirdEntry } from '../types/types';
import { BirdList } from '../components/BirdList';
import { FloatingLinkButton } from '../components/FloatingLinkButton';

export default function HomeScreen() {
  const [birds, setBirds] = useState<BirdEntry[]>([]);

  useFocusEffect(
    useCallback(() => {
      loadBirds();
    }, [])
  );

  const loadBirds = async () => {
    try {
      const data = await AsyncStorage.getItem('birb_entries');
      if (data) {
        // Sortujemy od najnowszych
        const parsed: BirdEntry[] = JSON.parse(data);
        setBirds(parsed.sort((a, b) => b.timestamp - a.timestamp));
      }
    } catch (error) {
      console.error("Błąd podczas ładowania danych:", error);
    }
  };

  return (
    <View style={styles.container}>
      <BirdList birds={birds}/>
      <FloatingLinkButton to={"/add-entry"}/>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f2f0',
  }
});