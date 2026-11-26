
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

export default function EcranConfigurationPIN({
  enregistrerPIN,
  theme,
}) {
  const [pin, setPin] = useState('');
  const [confirmation, setConfirmation] = useState('');
  const [erreur, setErreur] = useState('');
  const [enregistrement, setEnregistrement] = useState(false);

  const couleurs = theme || {
    carte: '#FFFFFF',
    fond: '#F3F4F6',
    texte: '#111827',
    texteSecondaire: '#6B7280',
    fondInput: '#F9FAFB',
    bordure: '#E5E7EB',
    bleu: '#1E3A8A',
  };

  async function validerConfiguration() {
    setErreur('');

    if (!/^\d{4,6}$/.test(pin)) {
      setErreur('Le code PIN doit contenir entre 4 et 6 chiffres.');
      return;
    }

    if (pin !== confirmation) {
      setErreur('Les deux codes PIN ne correspondent pas.');
      setConfirmation('');
      return;
    }

    setEnregistrement(true);

    try {
      await enregistrerPIN(pin);
    } catch (erreurEnregistrement) {
      setErreur(
        erreurEnregistrement.message || 'Impossible d’enregistrer le PIN.'
      );
    } finally {
      setEnregistrement(false);
    }
  }

  return (
    <KeyboardAvoidingView
      style={[styles.container, { backgroundColor: couleurs.fond || '#F3F4F6' }]}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <View style={[styles.carte, { backgroundColor: couleurs.carte }]}>
        <View style={[styles.icone, { backgroundColor: couleurs.fondInput }]}>
          <Text style={styles.symbole}>🔐</Text>
        </View>

        <Text style={[styles.titre, { color: couleurs.texte }]}>
          Protégez MoneyTrack
        </Text>

        <Text style={[styles.sousTitre, { color: couleurs.texteSecondaire }]}>
          Créez un code PIN personnel pour protéger l'accès à vos données
          financières.
        </Text>

        <Text style={[styles.label, { color: couleurs.texte }]}>
          Nouveau code PIN
        </Text>

        <TextInput
          style={[
            styles.champ,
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
          placeholder="4 à 6 chiffres"
          placeholderTextColor={couleurs.texteSecondaire}
          keyboardType="number-pad"
          secureTextEntry
          maxLength={6}
        />

        <Text style={[styles.label, { color: couleurs.texte }]}>
          Confirmer le code PIN
        </Text>

        <TextInput
          style={[
            styles.champ,
            {
              color: couleurs.texte,
              backgroundColor: couleurs.fondInput,
              borderColor: couleurs.bordure,
            },
          ]}
          value={confirmation}
          onChangeText={(valeur) => {
            setConfirmation(valeur.replace(/[^0-9]/g, '').slice(0, 6));
            setErreur('');
          }}
          placeholder="Répétez votre code PIN"
          placeholderTextColor={couleurs.texteSecondaire}
          keyboardType="number-pad"
          secureTextEntry
          maxLength={6}
          onSubmitEditing={validerConfiguration}
          returnKeyType="done"
        />

        {!!erreur && (
          <Text style={styles.erreur}>{erreur}</Text>
        )}

        <Pressable
          style={[
            styles.bouton,
            {
              backgroundColor: couleurs.bleu,
              opacity: enregistrement ? 0.6 : 1,
            },
          ]}
          onPress={validerConfiguration}
          disabled={enregistrement}
        >
          <Text style={styles.texteBouton}>
            {enregistrement ? 'Enregistrement...' : 'Activer la protection'}
          </Text>
        </Pressable>

        <Text style={[styles.note, { color: couleurs.texteSecondaire }]}>
          Ne partagez pas votre code PIN et choisissez un code que vous pourrez
          retenir.
        </Text>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 22,
  },
  carte: {
    width: '100%',
    maxWidth: 390,
    padding: 24,
    borderRadius: 22,
    elevation: 4,
  },
  icone: {
    width: 68,
    height: 68,
    borderRadius: 35,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    marginBottom: 18,
  },
  symbole: {
    fontSize: 30,
  },
  titre: {
    fontSize: 23,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  sousTitre: {
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 21,
    marginTop: 10,
    marginBottom: 24,
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
    marginBottom: 8,
    marginTop: 12,
  },
  champ: {
    height: 52,
    borderWidth: 1,
    borderRadius: 11,
    paddingHorizontal: 14,
    fontSize: 18,
    letterSpacing: 5,
    textAlign: 'center',
  },
  erreur: {
    color: '#DC2626',
    fontSize: 13,
    marginTop: 12,
    textAlign: 'center',
  },
  bouton: {
    height: 50,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 22,
  },
  texteBouton: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: 'bold',
  },
  note: {
    fontSize: 11,
    textAlign: 'center',
    lineHeight: 17,
    marginTop: 16,
  },
});
