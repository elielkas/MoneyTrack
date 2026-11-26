
import React from 'react';
import { View, Text, ActivityIndicator, StyleSheet } from 'react-native';

export default function Chargement() {
  return (
    <View style={styles.container}>
      <Text style={styles.logo}>MoneyTrack</Text>
      <ActivityIndicator size="large" color="#16A34A" />
      <Text style={styles.texte}>Chargement...</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F3F4F6',
  },
  logo: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1E3A8A',
    marginBottom: 25,
  },
  texte: {
    color: '#6B7280',
    marginTop: 12,
  },
});
