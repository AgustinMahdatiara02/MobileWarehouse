import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Pressable,
  Alert,
} from 'react-native';

const products = [
  { id: '1', code: 'BRG001', name: 'Laptop Lenovo', category: 'Elektronik', stock: 15 },
  { id: '2', code: 'BRG002', name: 'Keyboard Mechanical', category: 'Aksesoris', stock: 30 },
  { id: '3', code: 'BRG003', name: 'Mouse Wireless', category: 'Aksesoris', stock: 45 },
  { id: '4', code: 'BRG004', name: 'Monitor 24 Inch', category: 'Elektronik', stock: 12 },
  { id: '5', code: 'BRG005', name: 'Scanner Canon', category: 'Elektronik', stock: 8 },
  { id: '6', code: 'BRG006', name: 'Hard Disk Eksternal 1 TB', category: 'Penyimpanan', stock: 22 },
  { id: '7', code: 'BRG007', name: 'Kabel LAN Cat6', category: 'Jaringan', stock: 80 },
  { id: '8', code: 'BRG008', name: 'Power Bank 20000 mAh', category: 'Aksesoris', stock: 35 },
  { id: '9', code: 'BRG009', name: 'Stabilizer Listrik', category: 'Elektronik', stock: 16 },
];

export default function ProductScreen() {
  const handleDetail = (item) => {
    Alert.alert(
      'Detail Barang',
      `Kode: ${item.code}\n\n` +
      `Nama: ${item.name}\n\n` +
      `Kategori: ${item.category}\n\n` +
      `Stok: ${item.stock}`
    );
  };

  const renderItem = ({ item }) => (
    <Pressable
      style={styles.card}
      onPress={() => handleDetail(item)}
    >
      <View style={styles.iconContainer}>
        <Text style={styles.icon}>📦</Text>
      </View>
      <View style={styles.info}>
        <Text style={styles.code}>
          {item.code}
        </Text>
        <Text style={styles.name}>
          {item.name}
        </Text>
        <Text style={styles.category}>
          {item.category}
        </Text>
      </View>
      <View style={styles.stockBox}>
        <Text style={styles.stockNumber}>
          {item.stock}
        </Text>
        <Text style={styles.stockText}>
          stok
        </Text>
      </View>
    </Pressable>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        Data Barang
      </Text>
      <Text style={styles.subtitle}>
        Daftar barang yang tersedia di gudang
      </Text>
      <FlatList
        data={products}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingTop: 20,
          paddingBottom: 30,
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f7f4fc',
    paddingHorizontal: 20,
    paddingTop: 55,
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: '#3a2a5c',
  },
  subtitle: {
    fontSize: 13,
    color: '#6b7280',
    marginTop: 5,
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 15,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 14,
    backgroundColor: '#efe9fa',
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: {
    fontSize: 24,
  },
  info: {
    flex: 1,
    marginLeft: 13,
  },
  code: {
    fontSize: 10,
    fontWeight: '700',
    color: '#7e57c2',
  },
  name: {
    fontSize: 14,
    fontWeight: '800',
    color: '#3a2a5c',
    marginTop: 2,
  },
  category: {
    fontSize: 11,
    color: '#6b7280',
    marginTop: 3,
  },
  stockBox: {
    alignItems: 'center',
    marginLeft: 10,
  },
  stockNumber: {
    fontSize: 20,
    fontWeight: '800',
    color: '#7e57c2',
  },
  stockText: {
    fontSize: 10,
    color: '#6b7280',
  },
});