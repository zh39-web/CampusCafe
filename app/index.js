import { FlatList, StyleSheet, Text, View } from 'react-native';

const MENU = [
  { id: '1', name: 'Chicken Burger', price: 220 },
  { id: '2', name: 'French Fries', price: 100 },
  { id: '3', name: 'Club Sandwich', price: 180 },
  { id: '4', name: 'Samosa', price: 40 },
  { id: '5', name: 'Tea', price: 60 },
];

export default function Index() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Campus Cafe</Text>
      <Text style={styles.count}>{MENU.length} items on the menu</Text>

      <FlatList
        data={MENU}
        keyExtractor={(item) => item.id}
        ListEmptyComponent={<Text style={styles.empty}>No items found</Text>}
        renderItem={({ item }) => (
          <Text style={styles.row}>
            {item.name} - Rs. {item.price}
          </Text>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, paddingTop: 50 },
  title: { fontSize: 26, fontWeight: 'bold', textAlign: 'center' },
  count: { fontSize: 16, marginVertical: 10 },
  empty: { textAlign: 'center', fontSize: 18, marginTop: 20 },
  row: { fontSize: 18, paddingVertical: 8 },
});
