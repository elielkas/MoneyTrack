
import { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function GestionCategories({
  categories,
  ajouterCategorie,
  supprimerCategorie,
  theme,
}) {
  const [typeActif, setTypeActif] = useState('depenses');
  const [nouvelleCategorie, setNouvelleCategorie] = useState('');
  const [enregistrement, setEnregistrement] = useState(false);

  const couleurs = theme || {
    fond: '#F3F4F6',
    carte: '#FFFFFF',
    texte: '#1F2937',
    texteSecondaire: '#6B7280',
    bordure: '#E5E7EB',
    fondInput: '#F3F4F6',
    fondSecondaire: '#F3F4F6',
    bleu: '#1E3A8A',
    vert: '#16A34A',
    rouge: '#DC2626',
  };

  const listeCategories = categories?.[typeActif] || [];

  const styles = StyleSheet.create({
    conteneur: {
      flex: 1,
      backgroundColor: couleurs.fond,
    },
    contenu: {
      paddingBottom: 30,
    },
    titre: {
      fontSize: 21,
      fontWeight: 'bold',
      color: couleurs.bleu,
    },
    description: {
      fontSize: 13,
      color: couleurs.texteSecondaire,
      marginTop: 6,
      marginBottom: 22,
    },
    choixTypes: {
      flexDirection: 'row',
      gap: 10,
      marginBottom: 20,
    },
    boutonType: {
      flex: 1,
      backgroundColor: couleurs.carte,
      borderRadius: 12,
      paddingVertical: 13,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 8,
      borderWidth: 1,
      borderColor: couleurs.bordure,
    },
    boutonRevenuActif: {
      backgroundColor: couleurs.vert,
      borderColor: couleurs.vert,
    },
    boutonDepenseActif: {
      backgroundColor: couleurs.rouge,
      borderColor: couleurs.rouge,
    },
    texteType: {
      color: couleurs.texte,
      fontWeight: '600',
    },
    texteTypeActif: {
      color: '#FFFFFF',
    },
    carteAjout: {
      backgroundColor: couleurs.carte,
      padding: 16,
      borderRadius: 14,
      marginBottom: 24,
    },
    titreCarte: {
      fontSize: 15,
      fontWeight: 'bold',
      color: couleurs.texte,
      marginBottom: 12,
    },
    ligneAjout: {
      flexDirection: 'row',
      gap: 10,
    },
    champ: {
      flex: 1,
      backgroundColor: couleurs.fondInput,
      borderRadius: 10,
      paddingHorizontal: 13,
      height: 48,
      color: couleurs.texte,
    },
    boutonAjouter: {
      width: 48,
      height: 48,
      borderRadius: 10,
      backgroundColor: couleurs.bleu,
      alignItems: 'center',
      justifyContent: 'center',
    },
    boutonDesactive: {
      opacity: 0.5,
    },
    enteteListe: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: 12,
    },
    titreListe: {
      fontSize: 16,
      fontWeight: 'bold',
      color: couleurs.texte,
    },
    nombre: {
      color: couleurs.bleu,
      fontWeight: 'bold',
      backgroundColor: couleurs.fondSecondaire,
      paddingHorizontal: 10,
      paddingVertical: 4,
      borderRadius: 20,
    },
    element: {
      backgroundColor: couleurs.carte,
      padding: 13,
      borderRadius: 12,
      marginBottom: 9,
      flexDirection: 'row',
      alignItems: 'center',
    },
    iconeCategorie: {
      width: 38,
      height: 38,
      borderRadius: 10,
      backgroundColor: couleurs.fondSecondaire,
      alignItems: 'center',
      justifyContent: 'center',
    },
    nomCategorie: {
      flex: 1,
      marginLeft: 12,
      fontSize: 14,
      fontWeight: '600',
      color: couleurs.texte,
    },
    boutonSupprimer: {
      padding: 8,
    },
    vide: {
      backgroundColor: couleurs.carte,
      borderRadius: 12,
      padding: 25,
      alignItems: 'center',
    },
    texteVide: {
      color: couleurs.texteSecondaire,
      marginTop: 10,
    },
    information: {
      backgroundColor: couleurs.fondSecondaire,
      borderRadius: 10,
      padding: 12,
      marginTop: 20,
      flexDirection: 'row',
      alignItems: 'center',
      gap: 9,
    },
    texteInformation: {
      flex: 1,
      color: couleurs.bleu,
      fontSize: 12,
      lineHeight: 18,
    },
  });

  async function gererAjout() {
    if (!nouvelleCategorie.trim()) {
      Alert.alert('Attention', 'Saisis le nom de la catégorie.');
      return;
    }

    setEnregistrement(true);

    try {
      const resultat = await ajouterCategorie(
        typeActif,
        nouvelleCategorie
      );

      if (resultat.succes) {
        setNouvelleCategorie('');
        Alert.alert('Succès', resultat.message);
      } else {
        Alert.alert('Information', resultat.message);
      }
    } catch (erreur) {
      Alert.alert(
        'Erreur',
        'Une erreur est survenue lors de l’ajout de la catégorie.'
      );
    } finally {
      setEnregistrement(false);
    }
  }

  function confirmerSuppression(nom) {
    Alert.alert(
      'Supprimer la catégorie',
      `Veux-tu vraiment supprimer « ${nom} » ? Les anciennes transactions seront conservées.`,
      [
        {
          text: 'Annuler',
          style: 'cancel',
        },
        {
          text: 'Supprimer',
          style: 'destructive',
          onPress: async () => {
            const succes = await supprimerCategorie(typeActif, nom);

            if (!succes) {
              Alert.alert(
                'Erreur',
                'La catégorie n’a pas pu être supprimée.'
              );
            }
          },
        },
      ]
    );
  }

  return (
    <ScrollView
      style={styles.conteneur}
      contentContainerStyle={styles.contenu}
      keyboardShouldPersistTaps="handled"
    >
      <Text style={styles.titre}>
        Gestion des catégories
      </Text>

      <Text style={styles.description}>
        Personnalise les catégories utilisées dans MoneyTrack.
      </Text>

      <View style={styles.choixTypes}>
        <TouchableOpacity
          style={[
            styles.boutonType,
            typeActif === 'revenus' && styles.boutonRevenuActif,
          ]}
          onPress={() => setTypeActif('revenus')}
        >
          <Ionicons
            name="trending-up"
            size={19}
            color={typeActif === 'revenus' ? '#FFFFFF' : couleurs.vert}
          />
          <Text style={[
            styles.texteType,
            typeActif === 'revenus' && styles.texteTypeActif,
          ]}>
            Revenus
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.boutonType,
            typeActif === 'depenses' && styles.boutonDepenseActif,
          ]}
          onPress={() => setTypeActif('depenses')}
        >
          <Ionicons
            name="trending-down"
            size={19}
            color={typeActif === 'depenses' ? '#FFFFFF' : couleurs.rouge}
          />
          <Text style={[
            styles.texteType,
            typeActif === 'depenses' && styles.texteTypeActif,
          ]}>
            Dépenses
          </Text>
        </TouchableOpacity>
      </View>

      <View style={styles.carteAjout}>
        <Text style={styles.titreCarte}>
          Nouvelle catégorie
        </Text>

        <View style={styles.ligneAjout}>
          <TextInput
            style={styles.champ}
            placeholder="Nom de la catégorie"
            placeholderTextColor={couleurs.texteSecondaire}
            value={nouvelleCategorie}
            onChangeText={setNouvelleCategorie}
            maxLength={35}
          />

          <TouchableOpacity
            style={[
              styles.boutonAjouter,
              enregistrement && styles.boutonDesactive,
            ]}
            onPress={gererAjout}
            disabled={enregistrement}
          >
            <Ionicons name="add" size={25} color="#FFFFFF" />
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.enteteListe}>
        <Text style={styles.titreListe}>
          {typeActif === 'revenus'
            ? 'Catégories de revenus'
            : 'Catégories de dépenses'}
        </Text>

        <Text style={styles.nombre}>
          {listeCategories.length}
        </Text>
      </View>

      {listeCategories.length === 0 ? (
        <View style={styles.vide}>
          <Ionicons
            name="pricetags-outline"
            size={35}
            color={couleurs.texteSecondaire}
          />
          <Text style={styles.texteVide}>
            Aucune catégorie disponible.
          </Text>
        </View>
      ) : (
        listeCategories.map((nom, index) => (
          <View key={`${nom}-${index}`} style={styles.element}>
            <View style={styles.iconeCategorie}>
              <Ionicons
                name="pricetag-outline"
                size={19}
                color={typeActif === 'revenus' ? couleurs.vert : couleurs.rouge}
              />
            </View>

            <Text style={styles.nomCategorie}>
              {nom}
            </Text>

            <TouchableOpacity
              style={styles.boutonSupprimer}
              onPress={() => confirmerSuppression(nom)}
            >
              <Ionicons
                name="trash-outline"
                size={20}
                color={couleurs.rouge}
              />
            </TouchableOpacity>
          </View>
        ))
      )}

      <View style={styles.information}>
        <Ionicons
          name="information-circle-outline"
          size={20}
          color={couleurs.bleu}
        />
        <Text style={styles.texteInformation}>
          La suppression d'une catégorie ne supprime pas les transactions déjà enregistrées.
        </Text>
      </View>
    </ScrollView>
  );
}
