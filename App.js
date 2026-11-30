import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  Alert,
} from 'react-native';

const PROFIL = {
  nama: 'Agustin Mahdatiara',
  nim: '202413002',
  prodi: 'Sistem Informasi',
  gudang: 'Gudang Murni Sejahtera',
};

const STATISTIK = [
  { nilai: '120', label: 'Barang Aktif' },
  { nilai: '8', label: 'Kategori' },
];

export default function App() {
  const handlePress = () => {
    Alert.alert(
      'Mobile Warehouse',
      `Selamat datang, ${PROFIL.nama}!\nProject berhasil dijalankan.`
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.icon}>📦</Text>
      <Text style={styles.title}>Mobile Warehouse</Text>
      <Text style={styles.subtitle}>Management System</Text>
      <Text style={styles.warehouse}>{PROFIL.gudang}</Text>

      <View style={styles.statRow}>
        {STATISTIK.map((item) => (
          <View key={item.label} style={styles.statCard}>
            <Text style={styles.statValue}>{item.nilai}</Text>
            <Text style={styles.statLabel}>{item.label}</Text>
          </View>
        ))}
      </View>

      <View style={styles.identityCard}>
        <Text style={styles.identityText}>Nama : {PROFIL.nama}</Text>
        <Text style={styles.identityText}>NIM : {PROFIL.nim}</Text>
        <Text style={styles.identityText}>Program Studi : {PROFIL.prodi}</Text>
      </View>

      <Pressable style={styles.button} onPress={handlePress}>
        <Text style={styles.buttonText}>Mulai Aplikasi</Text>
      </Pressable>

      <Text style={styles.footer}>Modul 1 — Project Initialization</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f2f8f7',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  icon: { fontSize: 64, marginBottom: 16 },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: '#134e4a',
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 17,
    fontWeight: '600',
    color: '#0f766e',
    marginTop: 4,
  },
  warehouse: {
    fontSize: 14,
    color: '#5f6b76',
    marginTop: 12,
    marginBottom: 20,
  },
  statRow: { flexDirection: 'row', marginBottom: 20 },
  statCard: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#cfe3e0',
    paddingVertical: 14,
    paddingHorizontal: 24,
    alignItems: 'center',
    marginHorizontal: 6,
  },
  statValue: { fontSize: 24, fontWeight: '800', color: '#0f766e' },
  statLabel: { fontSize: 12, color: '#5f6b76', marginTop: 2 },
  identityCard: {
    width: '100%',
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 24,
  },
  identityText: { fontSize: 14, color: '#134e4a', lineHeight: 22 },
  button: {
    width: '100%',
    height: 52,
    borderRadius: 12,
    backgroundColor: '#0f766e',
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: { color: '#ffffff', fontSize: 15, fontWeight: '800' },
  footer: { marginTop: 24, fontSize: 12, color: '#8a949e' },
});