
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function CarteMontant({
  titre,
  montant = 0,
  couleur = '#16A34A',
  devise = 'CDF',
  theme,
}) {
  const sombre = theme?.mode === 'sombre';

  const couleurMontant = sombre
    ? couleur === '#16A34A'
      ? '#4ADE80'
      : couleur === '#DC2626'
        ? '#F87171'
        : couleur
    : couleur;

  return (
    <View
      style={[
        styles.carte,
        {
          backgroundColor: theme?.carte || '#FFFFFF',
        },
      ]}
    >
      <Text
        style={[
          styles.titre,
          { color: theme?.texteSecondaire || '#6B7280' },
        ]}
      >
        {titre}
      </Text>

      <Text style={[styles.montant, { color: couleurMontant }]}>
        {Number(montant).toLocaleString('fr-FR')} {devise}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  carte: {
    padding: 16,
    borderRadius: 18,
    marginVertical: 8,
    minHeight: 100,
    justifyContent: 'center',
    elevation: 2,
  },
  titre: {
    fontSize: 14,
    marginBottom: 8,
  },
  montant: {
    fontSize: 19,
    fontWeight: 'bold',
  },
});
