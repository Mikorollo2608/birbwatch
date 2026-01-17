import { useRouter } from 'expo-router';
import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity, Pressable } from 'react-native';

interface BirdCardProps {
  id?: string,
  name: string;
  address: string;
  imageUri: string;
  date: number;
}

export const BirdCard = ({ id, name, imageUri, date, address }: BirdCardProps) => {
  const router = useRouter();

  const formattedDate = new Date(date).toLocaleDateString('pl-PL', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });

  const handleEdit = () => {
    router.push({
      pathname: '/add-entry', params: { id }
    })
  }

  return (
    <Pressable
      onPress={handleEdit}
      style={({ pressed }) => [
        { opacity: pressed ? 0.7 : 1.0 }
      ]}
    >
      <View style={styles.card}>
        <Image source={{ uri: imageUri }} style={styles.image} />
        <View style={styles.info}>
          <Text style={styles.name}>{name}</Text>
          <Text style={styles.location}>📍 {address}</Text>
          <Text style={styles.date}>{formattedDate}</Text>
        </View>
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: 'white',
    borderRadius: 12,
    marginBottom: 16,
    overflow: 'hidden',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  location: {
    fontSize: 14,
    color: '#2e7d32', // Zielony kolor dla lokalizacji
    marginVertical: 4,
    fontStyle: 'italic',
  },
  image: {
    width: '100%',
    height: 180,
  },
  info: {
    padding: 12,
  },
  name: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  date: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
  },
});