
import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
  Alert,
  Image,
  ScrollView,
} from 'react-native';

import AsyncStorage from '@react-native-async-storage/async-storage';
import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import { File, Paths } from 'expo-file-system';
import * as Sharing from 'expo-sharing';

const CLE_PROFIL = '@MoneyTrack:profil';

export default function Profil({
  transactions = [],
  theme,
}) {
  const [pseudo, setPseudo] = useState('Utilisateur');
  const [photoProfil, setPhotoProfil] = useState(null);
  const [modification, setModification] = useState(false);

  const couleurs = theme || {
    mode: 'clair',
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

  useEffect(() => {
    async function chargerProfil() {
      try {
        const donnees = await AsyncStorage.getItem(CLE_PROFIL);

        if (donnees) {
          const profil = JSON.parse(donnees);

          setPseudo(profil.pseudo || 'Utilisateur');
          setPhotoProfil(profil.photo || null);
        }
      } catch (erreur) {
        console.error('Chargement profil :', erreur);
      }
    }

    chargerProfil();
  }, []);

  async function sauvegarderProfil(
    nouveauPseudo = pseudo,
    nouvellePhoto = photoProfil
  ) {
    try {
      const donnees = {
        pseudo: nouveauPseudo,
        photo: nouvellePhoto,
      };

      await AsyncStorage.setItem(
        CLE_PROFIL,
        JSON.stringify(donnees)
      );
    } catch (erreur) {
      console.error('Sauvegarde profil :', erreur);
    }
  }

  async function enregistrerPseudo() {
    const valeur = pseudo.trim();

    if (!valeur) {
      Alert.alert('Pseudo', 'Le pseudo ne peut pas être vide.');
      return;
    }

    setPseudo(valeur);
    await sauvegarderProfil(valeur);
    setModification(false);
  }

  async function choisirPhoto() {
    try {
      const permission =
        await ImagePicker.requestMediaLibraryPermissionsAsync();

      if (!permission.granted) {
        Alert.alert(
          'Permission nécessaire',
          'Autorise MoneyTrack à accéder à ta galerie.'
        );
        return;
      }

      const resultat = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ['images'],
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.7,
      });

      if (!resultat.canceled && resultat.assets.length > 0) {
        const uri = resultat.assets[0].uri;

        setPhotoProfil(uri);
        await sauvegarderProfil(pseudo, uri);
      }
    } catch (erreur) {
      Alert.alert('Erreur', 'Impossible de sélectionner la photo.');
      console.error(erreur);
    }
  }

  async function exporterTransactions() {
    if (transactions.length === 0) {
      Alert.alert('Exportation', 'Aucune transaction à exporter.');
      return;
    }

    try {
      function echapper(valeur) {
        return `"${String(valeur ?? '').replace(/"/g, '""')}"`;
      }

      const entete = [
        'Type',
        'Montant',
        'Catégorie',
        'Description',
        'Date',
      ];

      const lignes = transactions.map((transaction) => [
        transaction.type,
        transaction.montant,
        transaction.categorie,
        transaction.description,
        transaction.date,
      ]);

      const contenu = [
        entete.map(echapper).join(';'),
        ...lignes.map((ligne) => ligne.map(echapper).join(';')),
      ].join('\n');

      const contenuCSV = '\uFEFF' + contenu;

      const fichier = new File(
        Paths.cache,
        'MoneyTrack_transactions.csv'
      );

      fichier.create({ overwrite: true });
      await fichier.write(contenuCSV);

      const partageDisponible = await Sharing.isAvailableAsync();

      if (!partageDisponible) {
        Alert.alert(
          'Exportation',
          'Le partage de fichiers est indisponible sur cet appareil.'
        );
        return;
      }

      await Sharing.shareAsync(fichier.uri, {
        mimeType: 'text/csv',
        dialogTitle: 'Exporter mes transactions MoneyTrack',
        UTI: 'public.comma-separated-values-text',
      });
    } catch (erreur) {
      Alert.alert('Erreur', 'Impossible d’exporter les transactions.');
      console.error(erreur);
    }
  }

  async function reinitialiserProfil() {
    Alert.alert(
      'Réinitialiser le profil',
      'Réinitialiser le pseudo et la photo ? Les transactions, budgets et la devise ne seront pas modifiés.',
      [
        { text: 'Annuler', style: 'cancel' },
        {
          text: 'Réinitialiser',
          style: 'destructive',
          onPress: async () => {
            setPseudo('Utilisateur');
            setPhotoProfil(null);
            setModification(false);

            await AsyncStorage.setItem(
              CLE_PROFIL,
              JSON.stringify({
                pseudo: 'Utilisateur',
                photo: null,
              })
            );

            Alert.alert(
              'Profil réinitialisé',
              'Ton pseudo et ta photo ont été réinitialisés.'
            );
          },
        },
      ]
    );
  }

  return (
    <ScrollView>
      <Text style={[styles.titre, { color: couleurs.bleu }]}>
        Mon profil
      </Text>

      <View
        style={[
          styles.carte,
          { backgroundColor: couleurs.carte },
        ]}
      >
        <Pressable style={styles.photo} onPress={choisirPhoto}>
          {photoProfil ? (
            <Image source={{ uri: photoProfil }} style={styles.image} />
          ) : (
            <Ionicons name="person" size={45} color={couleurs.bleu} />
          )}
        </Pressable>

        <Pressable onPress={choisirPhoto}>
          <Text style={[styles.changerPhoto, { color: couleurs.vert }]}>
            Changer la photo
          </Text>
        </Pressable>

        {modification ? (
          <>
            <TextInput
              style={[
                styles.input,
                {
                  backgroundColor: couleurs.fondInput,
                  borderColor: couleurs.bordure,
                  color: couleurs.texte,
                },
              ]}
              value={pseudo}
              onChangeText={setPseudo}
              placeholder="Pseudo"
              placeholderTextColor={couleurs.texteSecondaire}
            />

            <Pressable
              style={styles.bouton}
              onPress={enregistrerPseudo}
            >
              <Text style={styles.texteBouton}>Enregistrer</Text>
            </Pressable>
          </>
        ) : (
          <>
            <Text style={[styles.pseudo, { color: couleurs.texte }]}>
              {pseudo}
            </Text>

            <Pressable
              style={[
                styles.boutonSecondaire,
                { backgroundColor: couleurs.fondSecondaire },
              ]}
              onPress={() => setModification(true)}
            >
              <Text style={[styles.texteSecondaire, { color: couleurs.bleu }]}>
                Modifier le pseudo
              </Text>
            </Pressable>
          </>
        )}
      </View>

      <View
        style={[
          styles.carte,
          { backgroundColor: couleurs.carte },
        ]}
      >
        <Text
          style={[
            styles.titreCarte,
            { color: couleurs.bleu },
          ]}
        >
          Mes données
        </Text>

        <Pressable
          style={styles.bouton}
          onPress={exporterTransactions}
        >
          <Ionicons name="download-outline" size={20} color="#FFFFFF" />

          <Text style={styles.texteBouton}>
            Exporter mes transactions
          </Text>
        </Pressable>

        <Text style={[styles.note, { color: couleurs.texteSecondaire }]}>
          Exportation de tes transactions enregistrées au format CSV.
        </Text>
      </View>

      <View
        style={[
          styles.carte,
          { backgroundColor: couleurs.carte },
        ]}
      >
        <Text
          style={[
            styles.titreCarte,
            { color: couleurs.bleu },
          ]}
        >
          Application
        </Text>

        <Text style={[styles.information, { color: couleurs.texte }]}>
          MoneyTrack
        </Text>

        <Text style={[styles.note, { color: couleurs.texteSecondaire }]}>
          Version 1.0.0
        </Text>

        <Text style={[styles.note, { color: couleurs.texteSecondaire }]}>
          Gestion personnelle de tes revenus, dépenses et budgets.
        </Text>
      </View>

      <Pressable
        style={[
          styles.boutonDanger,
          {
            backgroundColor: theme?.mode === 'sombre'
              ? '#4B252B'
              : '#FEE2E2',
          },
        ]}
        onPress={reinitialiserProfil}
      >
        <Text style={[styles.texteDanger, { color: couleurs.rouge }]}>
          Réinitialiser le profil
        </Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  titre: {
    fontSize: 22,
    fontWeight: 'bold',
    marginVertical: 15,
  },
  carte: {
    padding: 18,
    borderRadius: 20,
    marginVertical: 10,
    alignItems: 'center',
    elevation: 2,
  },
  titreCarte: {
    fontSize: 17,
    fontWeight: 'bold',
    alignSelf: 'flex-start',
    marginBottom: 15,
  },
  photo: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#DBEAFE',
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },
  image: {
    width: 100,
    height: 100,
  },
  changerPhoto: {
    marginVertical: 10,
    fontWeight: 'bold',
  },
  pseudo: {
    fontSize: 20,
    fontWeight: 'bold',
    marginVertical: 10,
  },
  input: {
    width: '100%',
    borderWidth: 1,
    borderRadius: 12,
    padding: 12,
    marginVertical: 10,
  },
  bouton: {
    flexDirection: 'row',
    gap: 10,
    backgroundColor: '#16A34A',
    padding: 14,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    marginVertical: 8,
  },
  texteBouton: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  boutonSecondaire: {
    padding: 12,
    borderRadius: 12,
  },
  texteSecondaire: {
    fontWeight: 'bold',
  },
  note: {
    fontSize: 12,
    marginTop: 8,
    alignSelf: 'flex-start',
  },
  information: {
    alignSelf: 'flex-start',
  },
  boutonDanger: {
    padding: 15,
    borderRadius: 12,
    marginVertical: 15,
    alignItems: 'center',
  },
  texteDanger: {
    fontWeight: 'bold',
  },
});
