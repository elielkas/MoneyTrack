
import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const onglets = [
  { id: 'accueil', titre: 'Accueil', icone: 'home' },
  { id: 'transactions', titre: 'Transactions', icone: 'swap-horizontal' },
  { id: 'stats', titre: 'Stats', icone: 'pie-chart' },
  { id: 'budget', titre: 'Budget', icone: 'wallet' },
  { id: 'profil', titre: 'Profil', icone: 'person' },
];

export default function BarreNavigation({
  ongletActif,
  changerOnglet,
  theme,
}) {
  const couleurs = theme || {
    carte: '#FFFFFF',
    texteSecondaire: '#6B7280',
    bordure: '#E5E7EB',
    vert: '#16A34A',
  };

  const styles = StyleSheet.create({
    barre: {
      flexDirection: 'row',
      backgroundColor: couleurs.carte,
      borderTopWidth: 1,
      borderTopColor: couleurs.bordure,
      paddingVertical: 8,
      paddingHorizontal: 4,
      paddingBottom: 10,
      justifyContent: 'space-around',
      marginBottom: 47,
    },
    element: {
      flex: 1,
      alignItems: 'center',
    },
    capsule: {
      width: 48,
      height: 36,
      justifyContent: 'center',
      alignItems: 'center',
      borderRadius: 22,
    },
    capsuleActive: {
      backgroundColor: couleurs.vert,
    },
    texte: {
      color: couleurs.texteSecondaire,
      fontSize: 10,
      marginTop: 4,
    },
    texteActif: {
      color: couleurs.vert,
      fontWeight: 'bold',
    },
  });

  return (
    <View style={styles.barre}>
      {onglets.map((onglet) => {
        const actif = ongletActif === onglet.id;

        return (
          <Pressable
            key={onglet.id}
            style={styles.element}
            onPress={() => changerOnglet(onglet.id)}
          >
            <View style={[
              styles.capsule,
              actif && styles.capsuleActive,
            ]}>
              <Ionicons
                name={onglet.icone}
                size={22}
                color={actif ? '#FFFFFF' : couleurs.texteSecondaire}
              />
            </View>

            <Text style={[
              styles.texte,
              actif && styles.texteActif,
            ]}>
              {onglet.titre}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}
