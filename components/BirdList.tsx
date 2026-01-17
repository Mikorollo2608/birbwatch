import { FlatList, View, StyleSheet, Text } from "react-native"
import { BirdEntry } from "../types/types"
import { BirdCard } from "./BirdCard"

interface BirdListProps {
  birds: BirdEntry[]
}

export const BirdList = ({
  birds
}: BirdListProps) => {
  return <FlatList
    data={birds}
    keyExtractor={(item) => item.id}
    renderItem={({ item }) => (
      <BirdCard
        id={item.id}
        name={item.name}
        imageUri={item.imageUri}
        address={item.address}
        date={item.timestamp}
      />
    )}
    contentContainerStyle={styles.listContent}
    ListEmptyComponent={
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyText}>Nie zaobserwowano jeszcze żadnych ptaków.</Text>
        <Text style={styles.emptySubText}>Kliknij przycisk poniżej, aby zacząć!</Text>
      </View>
    }
  />
}

const styles = StyleSheet.create({
  listContent: {
    padding: 16,
    paddingBottom: 100,
  },
  emptyContainer: {
    marginTop: 100,
    alignItems: 'center',
    padding: 20,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#888',
    textAlign: 'center',
  },
  emptySubText: {
    fontSize: 14,
    color: '#aaa',
    marginTop: 8,
  }
});