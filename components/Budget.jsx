
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
  Alert,
  ScrollView,
} from 'react-native';

export default function Budget({
  budget = 0,
  setBudget,
  transactions = [],
  budgetsCategories = {},
  setBudgetsCategories,
  devise = 'CDF',
  categories = { revenus: [], depenses: [] },
  theme,
}) {
  const [nouveauBudget, setNouveauBudget] = useState('');
  const [categorieChoisie, setCategorieChoisie] = useState('');
  const [montantCategorie, setMontantCategorie] = useState('');

  const couleurs = theme || {
    mode: 'clair',
    fond: '#F3F4F6',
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

  const sombre = couleurs.mode === 'sombre';
  const categoriesDepenses = categories?.depenses || [];

  const moisActuel = new Date().getMonth();
  const anneeActuelle = new Date().getFullYear();

  const depensesMois = transactions.filter((t) => {
    const date = new Date(t.date);

    return (
      t.type === 'depense' &&
      !Number.isNaN(date.getTime()) &&
      date.getMonth() === moisActuel &&
      date.getFullYear() === anneeActuelle
    );
  });

  const totalDepenses = depensesMois.reduce(
    (total, t) => total + Number(t.montant || 0),
    0
  );

  const budgetGlobal = Number(budget || 0);

  const progression =
    budgetGlobal > 0 ? totalDepenses / budgetGlobal : 0;

  function enregistrerBudget() {
    const montant = Number(nouveauBudget);

    if (!nouveauBudget.trim() || !Number.isFinite(montant) || montant <= 0) {
      Alert.alert('Budget invalide', 'Saisis un budget positif.');
      return;
    }

    setBudget(montant);
    setNouveauBudget('');

    Alert.alert('Budget enregistré', 'Budget mensuel mis à jour.');
  }

  function enregistrerBudgetCategorie() {
    const montant = Number(montantCategorie);

    if (!categorieChoisie) {
      Alert.alert('Catégorie', 'Choisis une catégorie.');
      return;
    }

    if (!montantCategorie.trim() || !Number.isFinite(montant) || montant <= 0) {
      Alert.alert('Montant invalide', 'Saisis un montant positif.');
      return;
    }

    setBudgetsCategories((ancien) => ({
      ...ancien,
      [categorieChoisie]: montant,
    }));

    setCategorieChoisie('');
    setMontantCategorie('');

    Alert.alert('Enregistré', 'Budget de catégorie enregistré.');
  }

  function calculerDepensesCategorie(categorie) {
    return depensesMois
      .filter((t) => t.categorie === categorie)
      .reduce((total, t) => total + Number(t.montant || 0), 0);
  }

  function supprimerBudgetCategorie(categorie) {
    Alert.alert(
      'Supprimer le budget',
      `Supprimer le budget de ${categorie} ?`,
      [
        { text: 'Annuler', style: 'cancel' },
        {
          text: 'Supprimer',
          style: 'destructive',
          onPress: () => {
            setBudgetsCategories((ancien) => {
              const nouveau = { ...ancien };
              delete nouveau[categorie];
              return nouveau;
            });
          },
        },
      ]
    );
  }

  function afficherProgression(depense, plafond) {
    if (!plafond || plafond <= 0) return 0;

    return Math.min((depense / plafond) * 100, 100);
  }

  function couleurProgression(depense, plafond) {
    return depense / plafond >= 1 ? couleurs.rouge : couleurs.vert;
  }

  const stylesDynamiques = {
    carte: { backgroundColor: couleurs.carte },
    titre: { color: couleurs.bleu },
    texte: { color: couleurs.texte },
    secondaire: { color: couleurs.texteSecondaire },
    input: {
      backgroundColor: couleurs.fondInput,
      borderColor: couleurs.bordure,
      color: couleurs.texte,
    },
    fondBarre: {
      backgroundColor: sombre ? '#374151' : '#E5E7EB',
    },
    categorie: {
      backgroundColor: couleurs.fondSecondaire,
    },
  };

  return (
    <ScrollView>
      <Text style={[styles.titre, stylesDynamiques.titre]}>
        Gestion des budgets
      </Text>

      {/* BUDGET GLOBAL */}
      <View style={[styles.carte, stylesDynamiques.carte]}>
        <Text style={[styles.titreCarte, stylesDynamiques.titre]}>
          Budget mensuel global
        </Text>

        <Text style={[styles.label, stylesDynamiques.secondaire]}>
          Budget fixé
        </Text>

        <TextInput
          style={[styles.input, stylesDynamiques.input]}
          placeholder="Montant du budget"
          placeholderTextColor={couleurs.texteSecondaire}
          keyboardType="decimal-pad"
          value={nouveauBudget}
          onChangeText={setNouveauBudget}
        />

        <Pressable style={styles.bouton} onPress={enregistrerBudget}>
          <Text style={styles.texteBouton}>
            Enregistrer le budget
          </Text>
        </Pressable>

        <View style={styles.ligne}>
          <Text style={[styles.label, stylesDynamiques.secondaire]}>
            Budget
          </Text>
          <Text style={[styles.valeur, stylesDynamiques.texte]}>
            {budgetGlobal.toLocaleString('fr-FR')} {devise}
          </Text>
        </View>

        <View style={styles.ligne}>
          <Text style={[styles.label, stylesDynamiques.secondaire]}>
            Dépenses du mois
          </Text>
          <Text style={[styles.depense, { color: couleurs.rouge }]}>
            {totalDepenses.toLocaleString('fr-FR')} {devise}
          </Text>
        </View>

        <View style={styles.ligne}>
          <Text style={[styles.label, stylesDynamiques.secondaire]}>
            Disponible
          </Text>
          <Text
            style={[
              styles.valeur,
              {
                color: budgetGlobal - totalDepenses >= 0
                  ? couleurs.vert
                  : couleurs.rouge,
              },
            ]}
          >
            {(budgetGlobal - totalDepenses).toLocaleString('fr-FR')} {devise}
          </Text>
        </View>

        {budgetGlobal > 0 && (
          <>
            <View style={[styles.fondBarre, stylesDynamiques.fondBarre]}>
              <View
                style={[
                  styles.barre,
                  {
                    width: `${afficherProgression(
                      totalDepenses,
                      budgetGlobal
                    )}%`,
                    backgroundColor: couleurProgression(
                      totalDepenses,
                      budgetGlobal
                    ),
                  },
                ]}
              />
            </View>

            <Text style={[styles.pourcentage, stylesDynamiques.secondaire]}>
              {(progression * 100).toFixed(1)} % du budget utilisé
            </Text>

            {progression >= 1 && (
              <Text style={[styles.alerte, { color: couleurs.rouge }]}>
                Attention : budget mensuel dépassé !
              </Text>
            )}

            {progression >= 0.8 && progression < 1 && (
              <Text style={[styles.alerte, { color: couleurs.rouge }]}>
                Attention : tu approches de la limite du budget.
              </Text>
            )}
          </>
        )}
      </View>

      {/* BUDGET PAR CATEGORIE */}
      <View style={[styles.carte, stylesDynamiques.carte]}>
        <Text style={[styles.titreCarte, stylesDynamiques.titre]}>
          Budget par catégorie
        </Text>

        <Text style={[styles.label, stylesDynamiques.secondaire]}>
          Catégorie
        </Text>

        {categoriesDepenses.length === 0 ? (
          <Text style={[styles.messageVide, stylesDynamiques.secondaire]}>
            Aucune catégorie de dépense disponible.
            Ajoute-en depuis le menu latéral.
          </Text>
        ) : (
          <View style={styles.categories}>
            {categoriesDepenses.map((categorie) => (
              <Pressable
                key={categorie}
                style={[
                  styles.categorie,
                  stylesDynamiques.categorie,
                  categorieChoisie === categorie && styles.categorieActive,
                ]}
                onPress={() => setCategorieChoisie(categorie)}
              >
                <Text
                  style={[
                    styles.texteCategorie,
                    { color: couleurs.texte },
                    categorieChoisie === categorie && styles.texteActive,
                  ]}
                >
                  {categorie}
                </Text>
              </Pressable>
            ))}
          </View>
        )}

        <Text style={[styles.label, stylesDynamiques.secondaire]}>
          Montant du budget
        </Text>

        <TextInput
          style={[styles.input, stylesDynamiques.input]}
          placeholder="Montant"
          placeholderTextColor={couleurs.texteSecondaire}
          keyboardType="decimal-pad"
          value={montantCategorie}
          onChangeText={setMontantCategorie}
        />

        <Pressable
          style={styles.bouton}
          onPress={enregistrerBudgetCategorie}
        >
          <Text style={styles.texteBouton}>
            Enregistrer la catégorie
          </Text>
        </Pressable>
      </View>

      {/* BUDGETS ENREGISTRES */}
      {Object.entries(budgetsCategories).map(([categorie, plafond]) => {
        const depense = calculerDepensesCategorie(categorie);
        const limite = Number(plafond || 0);
        const pourcentage = limite > 0 ? depense / limite : 0;

        return (
          <View
            key={categorie}
            style={[styles.carte, stylesDynamiques.carte]}
          >
            <View style={styles.ligne}>
              <Text style={[styles.titreCarte, stylesDynamiques.titre]}>
                {categorie}
              </Text>

              <Pressable
                onPress={() => supprimerBudgetCategorie(categorie)}
              >
                <Text style={[styles.supprimer, { color: couleurs.rouge }]}>
                  Supprimer
                </Text>
              </Pressable>
            </View>

            <Text style={[styles.label, stylesDynamiques.secondaire]}>
              Dépenses : {depense.toLocaleString('fr-FR')} {devise}
            </Text>

            <Text style={[styles.label, stylesDynamiques.secondaire]}>
              Plafond : {limite.toLocaleString('fr-FR')} {devise}
            </Text>

            <View style={[styles.fondBarre, stylesDynamiques.fondBarre]}>
              <View
                style={[
                  styles.barre,
                  {
                    width: `${afficherProgression(depense, limite)}%`,
                    backgroundColor: couleurProgression(depense, limite),
                  },
                ]}
              />
            </View>

            <Text style={[styles.pourcentage, stylesDynamiques.secondaire]}>
              {(pourcentage * 100).toFixed(1)} % utilisé
            </Text>

            {pourcentage >= 1 && (
              <Text style={[styles.alerte, { color: couleurs.rouge }]}>
                Limite de catégorie dépassée.
              </Text>
            )}

            {pourcentage >= 0.8 && pourcentage < 1 && (
              <Text style={[styles.alerte, { color: couleurs.rouge }]}>
                Tu approches de la limite.
              </Text>
            )}
          </View>
        );
      })}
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
    elevation: 2,
  },
  titreCarte: {
    fontSize: 17,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  label: {
    marginTop: 10,
  },
  valeur: {
    fontWeight: 'bold',
  },
  depense: {
    fontWeight: 'bold',
  },
  input: {
    borderWidth: 1,
    padding: 13,
    borderRadius: 12,
    marginVertical: 10,
  },
  bouton: {
    backgroundColor: '#16A34A',
    padding: 14,
    borderRadius: 12,
    alignItems: 'center',
    marginVertical: 10,
  },
  texteBouton: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  ligne: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    marginVertical: 8,
    gap: 8,
  },
  fondBarre: {
    height: 10,
    borderRadius: 10,
    marginTop: 15,
    overflow: 'hidden',
  },
  barre: {
    height: 10,
    borderRadius: 10,
  },
  pourcentage: {
    textAlign: 'right',
    fontSize: 12,
    marginTop: 8,
  },
  alerte: {
    fontWeight: 'bold',
    marginTop: 10,
  },
  categories: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginVertical: 10,
  },
  categorie: {
    padding: 10,
    borderRadius: 10,
  },
  categorieActive: {
    backgroundColor: '#1E3A8A',
  },
  texteCategorie: {
    fontSize: 13,
  },
  texteActive: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  messageVide: {
    paddingVertical: 12,
  },
  supprimer: {
    fontWeight: 'bold',
  },
});
