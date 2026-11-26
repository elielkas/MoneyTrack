
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
  Alert,
} from 'react-native';

export default function FormulaireTransaction({
  ajouterTransaction,
  modifierTransaction,
  transactionInitiale,
  categories,
  theme,
  onAnnuler,
}) {
  const modeEdition = !!transactionInitiale;

  const couleurs = theme || {
    mode: 'clair',
    carte: '#FFFFFF',
    texte: '#111827',
    texteSecondaire: '#6B7280',
    bordure: '#E5E7EB',
    fondInput: '#F9FAFB',
    fondSecondaire: '#F3F4F6',
    bleu: '#1E3A8A',
    vert: '#16A34A',
    rouge: '#DC2626',
  };

  function datePourChamp(date) {
    if (!date) return '';

    const valeur = new Date(date);

    if (Number.isNaN(valeur.getTime())) return '';

    const annee = valeur.getFullYear();
    const mois = String(valeur.getMonth() + 1).padStart(2, '0');
    const jour = String(valeur.getDate()).padStart(2, '0');

    return `${annee}-${mois}-${jour}`;
  }

  const [type, setType] = useState(
    transactionInitiale?.type || 'depense'
  );

  const [montant, setMontant] = useState(
    transactionInitiale
      ? String(transactionInitiale.montant)
      : ''
  );

  const [categorie, setCategorie] = useState(
    transactionInitiale?.categorie || ''
  );

  const [description, setDescription] = useState(
    transactionInitiale?.description || ''
  );

  const [date, setDate] = useState(
    datePourChamp(
      transactionInitiale?.date || new Date().toISOString()
    )
  );

  const listeCategories =
    type === 'revenu'
      ? categories?.revenus || []
      : categories?.depenses || [];

  useEffect(() => {
    if (!listeCategories.includes(categorie)) {
      setCategorie('');
    }
  }, [type, categories]);

  function enregistrer() {
    const valeur = Number(montant);

    if (
      !montant.trim() ||
      !Number.isFinite(valeur) ||
      valeur <= 0
    ) {
      Alert.alert(
        'Montant invalide',
        'Saisis un montant supérieur à zéro.'
      );
      return;
    }

    if (!categorie) {
      Alert.alert('Catégorie', 'Choisis une catégorie.');
      return;
    }

    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
      Alert.alert(
        'Date invalide',
        'Saisis une date au format AAAA-MM-JJ.'
      );
      return;
    }

    const [annee, mois, jour] = date.split('-').map(Number);
    const dateConvertie = new Date(annee, mois - 1, jour);

    if (
      dateConvertie.getFullYear() !== annee ||
      dateConvertie.getMonth() !== mois - 1 ||
      dateConvertie.getDate() !== jour
    ) {
      Alert.alert('Date invalide', 'Cette date n’existe pas.');
      return;
    }

    const donnees = {
      type,
      montant: valeur,
      categorie,
      description: description.trim(),
      date: dateConvertie.toISOString(),
    };

    if (modeEdition) {
      modifierTransaction(
        transactionInitiale.id,
        donnees
      );

      Alert.alert(
        'Modification réussie',
        'La transaction a été mise à jour.'
      );

      onAnnuler?.();
      return;
    }

    ajouterTransaction(donnees);

    setMontant('');
    setCategorie('');
    setDescription('');
    setDate(datePourChamp(new Date().toISOString()));

    Alert.alert('Enregistré', 'Transaction enregistrée.');
  }

  return (
    <View
      style={[
        styles.carte,
        { backgroundColor: couleurs.carte },
      ]}
    >
      <Text style={[styles.titre, { color: couleurs.bleu }]}>
        {modeEdition
          ? 'Modifier la transaction'
          : 'Nouvelle transaction'}
      </Text>

      <View style={styles.ligne}>
        <Pressable
          style={[
            styles.boutonType,
            { backgroundColor: couleurs.fondSecondaire },
            type === 'revenu' && styles.revenuActif,
          ]}
          onPress={() => {
            setType('revenu');
            setCategorie('');
          }}
        >
          <Text
            style={[
              styles.texteType,
              { color: couleurs.texte },
              type === 'revenu' && styles.texteActif,
            ]}
          >
            Revenu
          </Text>
        </Pressable>

        <Pressable
          style={[
            styles.boutonType,
            { backgroundColor: couleurs.fondSecondaire },
            type === 'depense' && styles.depenseActif,
          ]}
          onPress={() => {
            setType('depense');
            setCategorie('');
          }}
        >
          <Text
            style={[
              styles.texteType,
              { color: couleurs.texte },
              type === 'depense' && styles.texteActif,
            ]}
          >
            Dépense
          </Text>
        </Pressable>
      </View>

      <Text style={[styles.label, { color: couleurs.texte }]}>
        Montant
      </Text>

      <TextInput
        style={[
          styles.input,
          {
            backgroundColor: couleurs.fondInput,
            borderColor: couleurs.bordure,
            color: couleurs.texte,
          },
        ]}
        placeholder="Saisir le montant"
        placeholderTextColor={couleurs.texteSecondaire}
        keyboardType="decimal-pad"
        value={montant}
        onChangeText={setMontant}
      />

      <Text style={[styles.label, { color: couleurs.texte }]}>
        Catégorie
      </Text>

      {listeCategories.length === 0 ? (
        <Text
          style={[
            styles.messageVide,
            {
              color: couleurs.texteSecondaire,
              backgroundColor: couleurs.fondInput,
            },
          ]}
        >
          Aucune catégorie disponible. Ajoute-en depuis le menu latéral.
        </Text>
      ) : (
        <View style={styles.categories}>
          {listeCategories.map((item) => (
            <Pressable
              key={item}
              style={[
                styles.categorie,
                { backgroundColor: couleurs.fondSecondaire },
                categorie === item && styles.categorieActive,
              ]}
              onPress={() => setCategorie(item)}
            >
              <Text
                style={[
                  styles.texteCategorie,
                  { color: couleurs.texte },
                  categorie === item && styles.texteCategorieActive,
                ]}
              >
                {item}
              </Text>
            </Pressable>
          ))}
        </View>
      )}

      <Text style={[styles.label, { color: couleurs.texte }]}>
        Description (facultative)
      </Text>

      <TextInput
        style={[
          styles.input,
          {
            backgroundColor: couleurs.fondInput,
            borderColor: couleurs.bordure,
            color: couleurs.texte,
          },
        ]}
        placeholder="Description"
        placeholderTextColor={couleurs.texteSecondaire}
        value={description}
        onChangeText={setDescription}
      />

      <Text style={[styles.label, { color: couleurs.texte }]}>
        Date (AAAA-MM-JJ)
      </Text>

      <TextInput
        style={[
          styles.input,
          {
            backgroundColor: couleurs.fondInput,
            borderColor: couleurs.bordure,
            color: couleurs.texte,
          },
        ]}
        placeholder="2026-11-24"
        placeholderTextColor={couleurs.texteSecondaire}
        value={date}
        onChangeText={setDate}
        keyboardType="numbers-and-punctuation"
        maxLength={10}
      />

      <Pressable
        style={styles.enregistrer}
        onPress={enregistrer}
      >
        <Text style={styles.texteEnregistrer}>
          {modeEdition ? 'Enregistrer les modifications' : 'Enregistrer'}
        </Text>
      </Pressable>

      {modeEdition && (
        <Pressable
          style={[
            styles.annuler,
            { borderColor: couleurs.bordure },
          ]}
          onPress={onAnnuler}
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
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  carte: {
    padding: 18,
    borderRadius: 20,
    marginVertical: 12,
    elevation: 2,
  },
  titre: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  ligne: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 16,
  },
  boutonType: {
    flex: 1,
    padding: 13,
    borderRadius: 12,
    alignItems: 'center',
  },
  revenuActif: {
    backgroundColor: '#16A34A',
  },
  depenseActif: {
    backgroundColor: '#DC2626',
  },
  texteType: {
    fontWeight: 'bold',
  },
  texteActif: {
    color: '#FFFFFF',
  },
  label: {
    fontWeight: '600',
    marginTop: 10,
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderRadius: 12,
    padding: 13,
    fontSize: 16,
  },
  categories: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  categorie: {
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 10,
  },
  categorieActive: {
    backgroundColor: '#1E3A8A',
  },
  texteCategorie: {
    fontSize: 13,
  },
  texteCategorieActive: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  messageVide: {
    fontSize: 13,
    padding: 12,
    borderRadius: 10,
  },
  enregistrer: {
    backgroundColor: '#16A34A',
    borderRadius: 12,
    padding: 15,
    marginTop: 20,
    alignItems: 'center',
  },
  texteEnregistrer: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 16,
    textAlign: 'center',
  },
  annuler: {
    borderWidth: 1,
    borderRadius: 12,
    padding: 13,
    marginTop: 10,
    alignItems: 'center',
  },
  texteAnnuler: {
    fontWeight: '600',
  },
});
