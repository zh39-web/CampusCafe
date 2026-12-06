import { useState } from 'react';
import { Button, FlatList, StyleSheet, Text, View } from 'react-native';
import MenuCard from '../components/MenuCard';

const MENU = [
  { id: '1', name: 'Chicken Burger', price: 220, details: 'Crispy fillet with sauce' },
  { id: '2', name: 'French Fries', price: 100 },
  { id: '3', name: 'Club Sandwich', price: 180, details: 'Chicken, egg and cheese' },
  { id: '4', name: 'Samosa', price: 40 },
  { id: '5', name: 'Tea', price: 60, details: 'Doodh patti' },
];

export default function Index() {
  const [count, setCount] = useState(0);
  const [total, setTotal] = useState(0);

  const handleAdd = (price) => {
    setCount(count + 1);
    setTotal(total + price);
  };

  const handleClear = () => {
    setCount(0);
    setTotal(0);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Campus Cafe</Text>
      <Text style={styles.count}>{MENU.length} items on the menu</Text>

      <FlatList
        data={MENU}
        keyExtractor={(item) => item.id}
        ListEmptyComponent={<Text style={styles.empty}>No items found</Text>}
        renderItem={({ item }) => (
          <MenuCard
            name={item.name}
            price={item.price}
            details={item.details}
            onPress={() => handleAdd(item.price)}
          />
        )}
      />

      <View style={styles.footer}>
        <Text style={styles.summary}>Items: {count}</Text>
        <Text style={styles.summary}>Total: Rs. {total}</Text>
        <Button title="Clear Order" onPress={handleClear} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, paddingTop: 50 },
  title: { fontSize: 26, fontWeight: 'bold', textAlign: 'center' },
  count: { fontSize: 16, marginVertical: 10 },
  empty: { textAlign: 'center', fontSize: 18, marginTop: 20 },
  footer: { paddingTop: 10, paddingBottom:60, borderTopWidth: 1, borderColor: '#999' },
  summary: { fontSize: 18, marginBottom: 4 },
});
