
import React, { useState } from 'react';
import {
  View,
  Text,
  Pressable,
  StyleSheet,
  TextInput,
  Modal,
  Alert,
  ScrollView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function Parametres({
  devise = 'CDF',
  changerDevise,
  theme,
  themeMode = 'clair',
  changerTheme,

  pinConfigure = false,
  verifierPIN,
  enregistrerPIN,
  supprimerPIN,
}) {
  const couleurs = theme || {
    mode: 'clair',
    fond: '#F3F4F6',
    carte: '#FFFFFF',
    texte: '#111827',
    texteSecondaire: '#6B7280',
    bordure: '#E5E7EB',
    fondInput: '#F9FAFB',
    fondSecondaire: '#EFF6FF',
    bleu: '#1E3A8A',
    vert: '#16A34A',
    rouge: '#DC2626',
  };

  const [modalSecurite, setModalSecurite] = useState(false);
  const [actionSecurite, setActionSecurite] = useState('');
  const [ancienPIN, setAncienPIN] = useState('');
  const [nouveauPIN, setNouveauPIN] = useState('');
  const [confirmationPIN, setConfirmationPIN] = useState('');
  const [erreurPIN, setErreurPIN] = useState('');
  const [traitement, setTraitement] = useState(false);

  const devises = [
    { code: 'CDF', nom: 'Franc congolais', symbole: 'FC' },
    { code: 'USD', nom: 'Dollar américain', symbole: '$' },
  ];

  const themes = [
    {
      code: 'clair',
      nom: 'Mode clair',
      description: 'Apparence claire et lumineuse',
      icone: 'sunny-outline',
    },
    {
      code: 'sombre',
      nom: 'Mode sombre',
      description: 'Apparence sombre pour tes yeux',
      icone: 'moon-outline',
    },
  ];

  const styles = StyleSheet.create({
    container: {
      marginVertical: 10,
      backgroundColor: couleurs.fond,
    },

    titre: {
      fontSize: 22,
      fontWeight: 'bold',
      marginVertical: 15,
    },

    carte: {
      padding: 18,
      borderRadius: 20,
      elevation: 2,
    },

    titreCarte: {
      fontSize: 17,
      fontWeight: 'bold',
      marginBottom: 8,
    },

    description: {
      lineHeight: 21,
      marginBottom: 18,
    },

    option: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: 15,
      borderRadius: 12,
      marginBottom: 10,
      borderWidth: 1,
    },

    informations: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 12,
      flex: 1,
    },

    informationsTheme: {
      flex: 1,
    },

    code: {
      fontWeight: 'bold',
      fontSize: 16,
    },

    nom: {
      fontSize: 14,
    },

    descriptionOption: {
      fontSize: 12,
      marginTop: 3,
    },

    note: {
      padding: 16,
      borderRadius: 14,
      marginTop: 15,
      marginBottom: 20,
    },

    noteTitre: {
      fontWeight: 'bold',
      marginBottom: 6,
    },

    noteTexte: {
      lineHeight: 21,
    },

    optionSecurite: {
      flexDirection: 'row',
      alignItems: 'center',
      padding: 15,
      borderWidth: 1,
      borderRadius: 12,
      marginBottom: 10,
      gap: 12,
    },

    texteOption: {
      flex: 1,
    },

    statut: {
      fontSize: 12,
      fontWeight: 'bold',
      marginTop: 4,
    },

    fondModal: {
      flex: 1,
      justifyContent: 'center',
      padding: 22,
      backgroundColor: 'rgba(0,0,0,0.55)',
    },

    carteModal: {
      padding: 22,
      borderRadius: 20,
      maxWidth: 420,
      width: '100%',
      alignSelf: 'center',
    },

    titreModal: {
      fontSize: 20,
      fontWeight: 'bold',
      marginBottom: 8,
    },

    descriptionModal: {
      fontSize: 13,
      lineHeight: 20,
      marginBottom: 18,
    },

    label: {
      fontSize: 13,
      fontWeight: '600',
      marginBottom: 7,
      marginTop: 12,
    },

    champPIN: {
      height: 50,
      borderWidth: 1,
      borderRadius: 11,
      textAlign: 'center',
      fontSize: 18,
      letterSpacing: 5,
      paddingHorizontal: 12,
    },

    erreur: {
      color: '#DC2626',
      textAlign: 'center',
      fontSize: 13,
      marginTop: 12,
    },

    boutonPrincipal: {
      height: 48,
      borderRadius: 11,
      justifyContent: 'center',
      alignItems: 'center',
      marginTop: 20,
    },

    texteBouton: {
      color: '#FFFFFF',
      fontWeight: 'bold',
      fontSize: 14,
    },

    boutonAnnuler: {
      padding: 13,
      alignItems: 'center',
      marginTop: 8,
    },

    texteAnnuler: {
      fontWeight: '600',
    },
  });

  function ouvrirModalSecurite(action) {
    setActionSecurite(action);
    setAncienPIN('');
    setNouveauPIN('');
    setConfirmationPIN('');
    setErreurPIN('');
    setModalSecurite(true);
  }

  function fermerModalSecurite() {
    if (traitement) return;

    setModalSecurite(false);
    setAncienPIN('');
    setNouveauPIN('');
    setConfirmationPIN('');
    setErreurPIN('');
  }

  async function traiterSecurite() {
    setErreurPIN('');

    if (!/^\d{4,6}$/.test(ancienPIN)) {
      setErreurPIN('Entre ton PIN actuel (4 à 6 chiffres).');
      return;
    }

    setTraitement(true);

    try {
      const pinValide = await verifierPIN(ancienPIN);

      if (!pinValide) {
        setErreurPIN('Le code PIN actuel est incorrect.');
        setAncienPIN('');
        return;
      }

      if (actionSecurite === 'modifier') {
        if (!/^\d{4,6}$/.test(nouveauPIN)) {
          setErreurPIN('Le nouveau PIN doit contenir 4 à 6 chiffres.');
          return;
        }

        if (nouveauPIN === ancienPIN) {
          setErreurPIN('Choisis un PIN différent de l’ancien.');
          return;
        }

        if (nouveauPIN !== confirmationPIN) {
          setErreurPIN('Les deux nouveaux PIN ne correspondent pas.');
          setConfirmationPIN('');
          return;
        }

        await enregistrerPIN(nouveauPIN);

        setModalSecurite(false);

        Alert.alert(
          'PIN modifié',
          'Ton nouveau code PIN a été enregistré avec succès.'
        );
      } else if (actionSecurite === 'desactiver') {
        await supprimerPIN();

        setModalSecurite(false);

        Alert.alert(
          'Protection désactivée',
          'Le verrouillage PIN au démarrage a été désactivé.'
        );
      }
    } catch (erreur) {
      setErreurPIN(
        erreur.message || 'Une erreur est survenue.'
      );
    } finally {
      setTraitement(false);
    }
  }

  return (
    <ScrollView
      style={styles.container}
      keyboardShouldPersistTaps="handled"
    >
      <Text style={[styles.titre, { color: couleurs.bleu }]}>
        Paramètres
      </Text>

      {/* Apparence */}
      <View style={[styles.carte, { backgroundColor: couleurs.carte }]}>
        <Text style={[styles.titreCarte, { color: couleurs.bleu }]}>
          Apparence de l'application
        </Text>

        <Text style={[styles.description, { color: couleurs.texteSecondaire }]}>
          Personnalise l'apparence de MoneyTrack selon tes préférences.
        </Text>

        {themes.map((item) => {
          const selectionne = themeMode === item.code;

          return (
            <Pressable
              key={item.code}
              style={({ pressed }) => [
                styles.option,
                {
                  backgroundColor: selectionne
                    ? couleurs.fondSecondaire
                    : couleurs.fondInput,
                  borderColor: selectionne
                    ? couleurs.bleu
                    : couleurs.bordure,
                  opacity: pressed ? 0.8 : 1,
                },
              ]}
              onPress={() => changerTheme && changerTheme(item.code)}
            >
              <View style={styles.informations}>
                <Ionicons
                  name={item.icone}
                  size={24}
                  color={selectionne ? couleurs.bleu : couleurs.texteSecondaire}
                />

                <View style={styles.informationsTheme}>
                  <Text
                    style={[
                      styles.nom,
                      {
                        color: selectionne ? couleurs.bleu : couleurs.texte,
                        fontWeight: selectionne ? 'bold' : 'normal',
                      },
                    ]}
                  >
                    {item.nom}
                  </Text>

                  <Text
                    style={[
                      styles.descriptionOption,
                      { color: couleurs.texteSecondaire },
                    ]}
                  >
                    {item.description}
                  </Text>
                </View>
              </View>

              {selectionne && (
                <Ionicons
                  name="checkmark-circle"
                  size={23}
                  color={couleurs.vert}
                />
              )}
            </Pressable>
          );
        })}
      </View>

      {/* Devise */}
      <View
        style={[
          styles.carte,
          { backgroundColor: couleurs.carte, marginTop: 16 },
        ]}
      >
        <Text style={[styles.titreCarte, { color: couleurs.bleu }]}>
          Devise de l'application
        </Text>

        <Text style={[styles.description, { color: couleurs.texteSecondaire }]}>
          Choisis la devise utilisée pour afficher tes revenus,
          tes dépenses et tes budgets.
        </Text>

        {devises.map((item) => {
          const selectionnee = devise === item.code;

          return (
            <Pressable
              key={item.code}
              style={({ pressed }) => [
                styles.option,
                {
                  backgroundColor: selectionnee
                    ? couleurs.fondSecondaire
                    : couleurs.fondInput,
                  borderColor: selectionnee
                    ? couleurs.bleu
                    : couleurs.bordure,
                  opacity: pressed ? 0.8 : 1,
                },
              ]}
              onPress={() => changerDevise && changerDevise(item.code)}
            >
              <View style={styles.informations}>
                <Text
                  style={[
                    styles.code,
                    { color: selectionnee ? couleurs.bleu : couleurs.texte },
                  ]}
                >
                  {item.code}
                </Text>

                <Text
                  style={[
                    styles.nom,
                    {
                      color: selectionnee
                        ? couleurs.bleu
                        : couleurs.texteSecondaire,
                      fontWeight: selectionnee ? 'bold' : 'normal',
                    },
                  ]}
                >
                  {item.nom}
                </Text>
              </View>

              {selectionnee && (
                <Ionicons
                  name="checkmark-circle"
                  size={23}
                  color={couleurs.vert}
                />
              )}
            </Pressable>
          );
        })}
      </View>

      {/* Sécurité */}
      <View
        style={[
          styles.carte,
          { backgroundColor: couleurs.carte, marginTop: 16 },
        ]}
      >
        <Text style={[styles.titreCarte, { color: couleurs.bleu }]}>
          Sécurité
        </Text>

        <Text style={[styles.description, { color: couleurs.texteSecondaire }]}>
          Protège l'accès à MoneyTrack grâce à un code PIN
          demandé au démarrage de l'application.
        </Text>

        <View
          style={[
            styles.optionSecurite,
            {
              backgroundColor: couleurs.fondSecondaire,
              borderColor: couleurs.bordure,
            },
          ]}
        >
          <Ionicons
            name="shield-checkmark"
            size={25}
            color={pinConfigure ? couleurs.vert : couleurs.texteSecondaire}
          />

          <View style={styles.texteOption}>
            <Text style={[styles.nom, { color: couleurs.texte }]}>
              Protection par PIN
            </Text>

            <Text
              style={[
                styles.statut,
                {
                  color: pinConfigure ? couleurs.vert : couleurs.rouge,
                },
              ]}
            >
              {pinConfigure ? 'Protection activée' : 'Protection désactivée'}
            </Text>
          </View>
        </View>

        {pinConfigure && (
          <>
            <Pressable
              style={({ pressed }) => [
                styles.optionSecurite,
                {
                  backgroundColor: couleurs.fondInput,
                  borderColor: couleurs.bordure,
                  opacity: pressed ? 0.8 : 1,
                },
              ]}
              onPress={() => ouvrirModalSecurite('modifier')}
            >
              <Ionicons
                name="key-outline"
                size={24}
                color={couleurs.bleu}
              />

              <View style={styles.texteOption}>
                <Text style={[styles.nom, { color: couleurs.texte }]}>
                  Modifier le code PIN
                </Text>

                <Text
                  style={[
                    styles.descriptionOption,
                    { color: couleurs.texteSecondaire },
                  ]}
                >
                  Choisis un nouveau code de sécurité
                </Text>
              </View>

              <Ionicons
                name="chevron-forward"
                size={20}
                color={couleurs.texteSecondaire}
              />
            </Pressable>

            <Pressable
              style={({ pressed }) => [
                styles.optionSecurite,
                {
                  backgroundColor: couleurs.fondInput,
                  borderColor: couleurs.bordure,
                  opacity: pressed ? 0.8 : 1,
                },
              ]}
              onPress={() => ouvrirModalSecurite('desactiver')}
            >
              <Ionicons
                name="lock-open-outline"
                size={24}
                color={couleurs.rouge}
              />

              <View style={styles.texteOption}>
                <Text style={[styles.nom, { color: couleurs.rouge }]}>
                  Désactiver la protection
                </Text>

                <Text
                  style={[
                    styles.descriptionOption,
                    { color: couleurs.texteSecondaire },
                  ]}
                >
                  Supprimer le verrouillage au démarrage
                </Text>
              </View>

              <Ionicons
                name="chevron-forward"
                size={20}
                color={couleurs.texteSecondaire}
              />
            </Pressable>
          </>
        )}
      </View>

      {/* Note devise */}
      <View style={[styles.note, { backgroundColor: couleurs.fondSecondaire }]}>
        <Text style={[styles.noteTitre, { color: couleurs.bleu }]}>
          Information
        </Text>

        <Text style={[styles.noteTexte, { color: couleurs.texte }]}>
          Le changement de devise modifie uniquement l'affichage
          des montants. Il ne convertit pas automatiquement
          les valeurs déjà enregistrées.
        </Text>
      </View>

      {/* Modal de gestion du PIN */}
      <Modal
        visible={modalSecurite}
        transparent
        animationType="fade"
        onRequestClose={fermerModalSecurite}
      >
        <View style={styles.fondModal}>
          <View
            style={[
              styles.carteModal,
              { backgroundColor: couleurs.carte },
            ]}
          >
            <Text style={[styles.titreModal, { color: couleurs.texte }]}>
              {actionSecurite === 'modifier'
                ? 'Modifier le code PIN'
                : 'Désactiver la protection'}
            </Text>

            <Text
              style={[
                styles.descriptionModal,
                { color: couleurs.texteSecondaire },
              ]}
            >
              {actionSecurite === 'modifier'
                ? 'Confirme ton ancien code puis choisis un nouveau PIN.'
                : 'Entre ton code PIN actuel pour désactiver le verrouillage.'}
            </Text>

            <Text style={[styles.label, { color: couleurs.texte }]}>
              Code PIN actuel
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
              value={ancienPIN}
              onChangeText={(valeur) => {
                setAncienPIN(valeur.replace(/[^0-9]/g, '').slice(0, 6));
                setErreurPIN('');
              }}
              keyboardType="number-pad"
              secureTextEntry
              maxLength={6}
              placeholder="4 à 6 chiffres"
              placeholderTextColor={couleurs.texteSecondaire}
            />

            {actionSecurite === 'modifier' && (
              <>
                <Text style={[styles.label, { color: couleurs.texte }]}>
                  Nouveau code PIN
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
                  value={nouveauPIN}
                  onChangeText={(valeur) => {
                    setNouveauPIN(valeur.replace(/[^0-9]/g, '').slice(0, 6));
                    setErreurPIN('');
                  }}
                  keyboardType="number-pad"
                  secureTextEntry
                  maxLength={6}
                  placeholder="4 à 6 chiffres"
                  placeholderTextColor={couleurs.texteSecondaire}
                />

                <Text style={[styles.label, { color: couleurs.texte }]}>
                  Confirmer le nouveau PIN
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
                  value={confirmationPIN}
                  onChangeText={(valeur) => {
                    setConfirmationPIN(
                      valeur.replace(/[^0-9]/g, '').slice(0, 6)
                    );
                    setErreurPIN('');
                  }}
                  keyboardType="number-pad"
                  secureTextEntry
                  maxLength={6}
                  placeholder="Répète le nouveau PIN"
                  placeholderTextColor={couleurs.texteSecondaire}
                />
              </>
            )}

            {!!erreurPIN && (
              <Text style={styles.erreur}>{erreurPIN}</Text>
            )}

            <Pressable
              style={[
                styles.boutonPrincipal,
                {
                  backgroundColor:
                    actionSecurite === 'desactiver'
                      ? couleurs.rouge
                      : couleurs.bleu,
                  opacity: traitement ? 0.6 : 1,
                },
              ]}
              onPress={traiterSecurite}
              disabled={traitement}
            >
              <Text style={styles.texteBouton}>
                {traitement
                  ? 'Vérification...'
                  : actionSecurite === 'modifier'
                    ? 'Enregistrer le nouveau PIN'
                    : 'Désactiver le PIN'}
              </Text>
            </Pressable>

            <Pressable
              style={styles.boutonAnnuler}
              onPress={fermerModalSecurite}
              disabled={traitement}
            >
              <Text
                style={[
                  styles.texteAnnuler,
                  { color: couleurs.texteSecondaire },
                ]}
              >
                Annuler
              </Text>
            </Pressable>
          </View>
        </View>
      </Modal>
    </ScrollView>
  );
}
