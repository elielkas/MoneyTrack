
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';

export default function EcranVerrouillage({
  verifierPIN,
  theme,
}) {
  const [pin, setPin] = useState('');
  const [erreur, setErreur] = useState('');
  const [verificationEnCours, setVerificationEnCours] = useState(false);

  const couleurs = theme || {
    carte: '#FFFFFF',
    texte: '#111827',
    texteSecondaire: '#6B7280',
    fondInput: '#F9FAFB',
    bordure: '#E5E7EB',
    bleu: '#1E3A8A',
  };

  async function validerPIN() {
    if (!/^\d{4,6}$/.test(pin)) {
      setErreur('Entre un code de 4 à 6 chiffres.');
      return;
    }

    setErreur('');
    setVerificationEnCours(true);

    try {
      const valide = await verifierPIN(pin);

      if (!valide) {
        setErreur('Code PIN incorrect. Réessaie.');
        setPin('');
      }
    } catch (erreur) {
      setErreur('Une erreur est survenue. Réessaie.');
    } finally {
      setVerificationEnCours(false);
    }
  }

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <View
        style={[
          styles.carte,
          { backgroundColor: couleurs.carte },
        ]}
      >
        <View
          style={[
            styles.icone,
            { backgroundColor: couleurs.fondInput },
          ]}
        >
          <Text style={styles.symbole}>🔒</Text>
        </View>

        <Text style={[styles.titre, { color: couleurs.texte }]}>
          MoneyTrack
        </Text>

        <Text
          style={[
            styles.sousTitre,
            { color: couleurs.texteSecondaire },
          ]}
        >
          Entrez votre code PIN pour accéder à votre espace.
        </Text>

        <TextInput
          style={[
            styles.champPIN,
            {
              color: couleurs.texte,
              backgroundColor: couleurs.fondInput,
              borderColor: couleurs.bordure,
            },
          ]}
          value={pin}
          onChangeText={(valeur) => {
            setPin(valeur.replace(/[^0-9]/g, '').slice(0, 6));
            setErreur('');
          }}
          placeholder="••••"
          placeholderTextColor={couleurs.texteSecondaire}
          keyboardType="number-pad"
          secureTextEntry
          maxLength={6}
          textAlign="center"
          onSubmitEditing={validerPIN}
          returnKeyType="done"
        />

        {!!erreur && (
          <Text style={styles.erreur}>
            {erreur}
          </Text>
        )}

        <Pressable
          style={[
            styles.bouton,
            {
              backgroundColor: couleurs.bleu,
              opacity: verificationEnCours ? 0.6 : 1,
            },
          ]}
          onPress={validerPIN}
          disabled={verificationEnCours}
        >
          <Text style={styles.texteBouton}>
            {verificationEnCours ? 'Vérification...' : 'Déverrouiller'}
          </Text>
        </Pressable>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F4F6',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 25,
  },
  carte: {
    width: '100%',
    maxWidth: 380,
    padding: 25,
    borderRadius: 22,
    alignItems: 'center',
    elevation: 4,
  },
  icone: {
    width: 75,
    height: 75,
    borderRadius: 40,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  symbole: {
    fontSize: 32,
  },
  titre: {
    fontSize: 25,
    fontWeight: 'bold',
  },
  sousTitre: {
    fontSize: 14,
    textAlign: 'center',
    marginTop: 10,
    marginBottom: 25,
    lineHeight: 21,
  },
  champPIN: {
    width: '100%',
    height: 55,
    borderWidth: 1,
    borderRadius: 12,
    fontSize: 25,
    letterSpacing: 12,
  },
  erreur: {
    color: '#DC2626',
    fontSize: 13,
    marginTop: 12,
  },
  bouton: {
    width: '100%',
    height: 50,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 22,
  },
  texteBouton: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: 'bold',
  },
});
