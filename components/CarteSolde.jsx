
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function CarteSolde({
  solde = 0,
  devise = 'CDF',
  theme,
}) {
  const sombre = theme?.mode === 'sombre';

  return (
    <View
      style={[
        styles.carte,
        sombre && { backgroundColor: '#1F2937' },
      ]}
    >
      <Text
        style={[
          styles.titre,
          sombre && { color: '#BFDBFE' },
        ]}
      >
        Solde total
      </Text>

      <Text style={styles.montant}>
        {Number(solde).toLocaleString('fr-FR')} {devise}
      </Text>

      <Text
        style={[
          styles.sousTitre,
          sombre && { color: '#93C5FD' },
        ]}
      >
        Solde actuel
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  carte: {
    backgroundColor: '#1E3A8A',
    borderRadius: 22,
    padding: 22,
    marginVertical: 12,
    elevation: 3,
  },
  titre: {
    fontSize: 15,
    color: '#DBEAFE',
  },
  montant: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginTop: 10,
  },
  sousTitre: {
    fontSize: 12,
    color: '#BFDBFE',
    marginTop: 8,
  },
});
