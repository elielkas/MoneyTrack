
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function APropos({ theme }) {
  const couleurs = theme || {
    fond: '#F3F4F6',
    carte: '#FFFFFF',
    texte: '#111827',
    texteSecondaire: '#6B7280',
    bleu: '#1E3A8A',
    vert: '#16A34A',
    bordure: '#E5E7EB',
  };

  const styles = StyleSheet.create({
    container: {
      marginVertical: 10,
    },
    entete: {
      backgroundColor: couleurs.bleu,
      borderRadius: 20,
      padding: 25,
      alignItems: 'center',
      marginBottom: 15,
    },
    logo: {
      width: 85,
      height: 85,
      borderRadius: 25,
      backgroundColor: '#3155A5',
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: 12,
    },
    nom: {
      color: '#FFFFFF',
      fontSize: 25,
      fontWeight: 'bold',
    },
    slogan: {
      color: '#DBEAFE',
      marginTop: 6,
    },
    version: {
      color: '#BFDBFE',
      marginTop: 15,
      fontSize: 12,
    },
    carte: {
      backgroundColor: couleurs.carte,
      borderRadius: 18,
      padding: 18,
      marginBottom: 15,
      elevation: 2,
    },
    titre: {
      color: couleurs.bleu,
      fontSize: 17,
      fontWeight: 'bold',
      marginBottom: 12,
    },
    description: {
      color: couleurs.texteSecondaire,
      lineHeight: 23,
      textAlign: 'justify',
    },
    fonction: {
      flexDirection: 'row',
      alignItems: 'center',
      marginVertical: 7,
      gap: 10,
    },
    texteFonction: {
      color: couleurs.texte,
      flex: 1,
    },
    pied: {
      alignItems: 'center',
      padding: 15,
    },
    copyright: {
      color: couleurs.texteSecondaire,
      fontWeight: 'bold',
    },
    signature: {
      color: couleurs.texteSecondaire,
      marginTop: 5,
      marginBottom: 5,
    },
  });

  return (
    <View style={styles.container}>
      <View style={styles.entete}>
        <View style={styles.logo}>
          <Ionicons name="wallet" size={42} color="#FFFFFF" />
        </View>

        <Text style={styles.nom}>MoneyTrack</Text>

        <Text style={styles.slogan}>
          Gérez votre argent intelligemment.
        </Text>

        <Text style={styles.version}>Version 1.0.0</Text>
      </View>

      <View style={styles.carte}>
        <Text style={styles.titre}>À propos de l'application</Text>

        <Text style={styles.description}>
          MoneyTrack est une application de gestion financière
          personnelle conçue pour vous aider à suivre vos revenus,
          vos dépenses et vos budgets au quotidien.
        </Text>
      </View>

      <View style={styles.carte}>
        <Text style={styles.titre}>Fonctionnalités</Text>

        {[
          'Suivi des revenus et des dépenses',
          'Gestion des budgets mensuels',
          'Budgets personnalisés par catégorie',
          'Statistiques financières',
          'Gestion des catégories',
          'Personnalisation de la devise',
        ].map((element, index) => (
          <View key={index} style={styles.fonction}>
            <Ionicons
              name="checkmark-circle"
              size={19}
              color={couleurs.vert}
            />
            <Text style={styles.texteFonction}>{element}</Text>
          </View>
        ))}
      </View>

      <View style={styles.pied}>
        <Text style={styles.copyright}>
          © {new Date().getFullYear()} MoneyTrack
        </Text>

        <Text style={styles.signature}>
          Développé avec passion par Eliel Kas
        </Text>
      </View>
    </View>
  );
}
