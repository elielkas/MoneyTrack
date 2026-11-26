
import React, { useMemo, useState } from 'react';
import {
  View,
  Text,
  Pressable,
  StyleSheet,
  Alert,
  TextInput,
  ScrollView,
  Modal,
} from 'react-native';

import FormulaireTransaction from './FormulaireTransaction';

export default function HistoriqueTransactions({
  transactions = [],
  supprimerTransaction,
  modifierTransaction,
  categories,
  devise = 'CDF',
  theme,
}) {
  const [recherche, setRecherche] = useState('');
  const [typeActif, setTypeActif] = useState('tous');
  const [periodeActive, setPeriodeActive] = useState('toutes');
  const [categorieActive, setCategorieActive] = useState('Toutes');
  const [transactionEnEdition, setTransactionEnEdition] = useState(null);

  const couleurs = theme || {
    mode: 'clair',
    carte: '#FFFFFF',
    texte: '#111827',
    texteSecondaire: '#6B7280',
    fondInput: '#F9FAFB',
    bordure: '#E5E7EB',
    fondSecondaire: '#EFF6FF',
    bleu: '#1E3A8A',
    vert: '#16A34A',
    rouge: '#DC2626',
  };

  const sombre = couleurs.mode === 'sombre';

  const categoriesHistorique = useMemo(() => {
    return [
      'Toutes',
      ...new Set(
        transactions
          .map((transaction) => transaction.categorie)
          .filter(Boolean)
      ),
    ];
  }, [transactions]);

  function confirmerSuppression(id) {
    Alert.alert(
      'Supprimer cette transaction ?',
      'Cette opération sera supprimée définitivement.',
      [
        { text: 'Annuler', style: 'cancel' },
        {
          text: 'Supprimer',
          style: 'destructive',
          onPress: () => supprimerTransaction(id),
        },
      ]
    );
  }

  function formaterDate(date) {
    const valeur = new Date(date);

    if (Number.isNaN(valeur.getTime())) {
      return 'Date inconnue';
    }

    return valeur.toLocaleDateString('fr-FR');
  }

  function obtenirDate(date) {
    if (!date) return null;

    const valeur = /^\d{4}-\d{2}-\d{2}$/.test(String(date))
      ? new Date(`${date}T00:00:00`)
      : new Date(date);

    return Number.isNaN(valeur.getTime()) ? null : valeur;
  }

  function correspondPeriode(dateTransaction) {
    if (periodeActive === 'toutes') return true;

    const date = obtenirDate(dateTransaction);

    if (!date) return false;

    const maintenant = new Date();

    if (periodeActive === 'mois') {
      return (
        date.getMonth() === maintenant.getMonth() &&
        date.getFullYear() === maintenant.getFullYear()
      );
    }

    if (periodeActive === 'precedent') {
      const moisPrecedent = new Date(
        maintenant.getFullYear(),
        maintenant.getMonth() - 1,
        1
      );

      return (
        date.getMonth() === moisPrecedent.getMonth() &&
        date.getFullYear() === moisPrecedent.getFullYear()
      );
    }

    return true;
  }

  const transactionsFiltrees = useMemo(() => {
    const terme = recherche.trim().toLowerCase();

    return transactions.filter((transaction) => {
      const correspondRecherche =
        !terme ||
        String(transaction.description || '').toLowerCase().includes(terme) ||
        String(transaction.categorie || '').toLowerCase().includes(terme) ||
        String(transaction.montant || '').toLowerCase().includes(terme);

      const correspondType =
        typeActif === 'tous' || transaction.type === typeActif;

      const correspondCategorie =
        categorieActive === 'Toutes' ||
        transaction.categorie === categorieActive;

      const correspondDate = correspondPeriode(transaction.date);

      return (
        correspondRecherche &&
        correspondType &&
        correspondCategorie &&
        correspondDate
      );
    });
  }, [
    transactions,
    recherche,
    typeActif,
    categorieActive,
    periodeActive,
  ]);

  function reinitialiserFiltres() {
    setRecherche('');
    setTypeActif('tous');
    setPeriodeActive('toutes');
    setCategorieActive('Toutes');
  }

  const filtresActifs =
    recherche.trim() !== '' ||
    typeActif !== 'tous' ||
    periodeActive !== 'toutes' ||
    categorieActive !== 'Toutes';

  function BoutonFiltre({ titre, actif, onPress }) {
    return (
      <Pressable
        onPress={onPress}
        style={[
          styles.filtre,
          {
            backgroundColor: actif ? couleurs.bleu : couleurs.fondInput,
            borderColor: actif ? couleurs.bleu : couleurs.bordure,
          },
        ]}
      >
        <Text
          style={[
            styles.texteFiltre,
            { color: actif ? '#FFFFFF' : couleurs.texteSecondaire },
          ]}
        >
          {titre}
        </Text>
      </Pressable>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={[styles.titre, { color: couleurs.bleu }]}>
        Historique des transactions
      </Text>

      {/* Barre de recherche */}
      <View
        style={[
          styles.barreRecherche,
          {
            backgroundColor: couleurs.fondInput,
            borderColor: couleurs.bordure,
          },
        ]}
      >
        <Text style={styles.iconeRecherche}>⌕</Text>

        <TextInput
          style={[styles.champRecherche, { color: couleurs.texte }]}
          placeholder="Rechercher une transaction..."
          placeholderTextColor={couleurs.texteSecondaire}
          value={recherche}
          onChangeText={setRecherche}
          autoCapitalize="none"
          returnKeyType="search"
        />

        {recherche.length > 0 && (
          <Pressable onPress={() => setRecherche('')}>
            <Text
              style={[
                styles.effacerRecherche,
                { color: couleurs.texteSecondaire },
              ]}
            >
              ✕
            </Text>
          </Pressable>
        )}
      </View>

      {/* Filtres par type */}
      <Text style={[styles.titreFiltre, { color: couleurs.texte }]}>
        Type de transaction
      </Text>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.listeFiltres}
      >
        <BoutonFiltre
          titre="Tout"
          actif={typeActif === 'tous'}
          onPress={() => setTypeActif('tous')}
        />
        <BoutonFiltre
          titre="Revenus"
          actif={typeActif === 'revenu'}
          onPress={() => setTypeActif('revenu')}
        />
        <BoutonFiltre
          titre="Dépenses"
          actif={typeActif === 'depense'}
          onPress={() => setTypeActif('depense')}
        />
      </ScrollView>

      {/* Filtres par période */}
      <Text style={[styles.titreFiltre, { color: couleurs.texte }]}>
        Période
      </Text>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.listeFiltres}
      >
        <BoutonFiltre
          titre="Toutes les dates"
          actif={periodeActive === 'toutes'}
          onPress={() => setPeriodeActive('toutes')}
        />
        <BoutonFiltre
          titre="Ce mois"
          actif={periodeActive === 'mois'}
          onPress={() => setPeriodeActive('mois')}
        />
        <BoutonFiltre
          titre="Mois dernier"
          actif={periodeActive === 'precedent'}
          onPress={() => setPeriodeActive('precedent')}
        />
      </ScrollView>

      {/* Filtres par catégorie */}
      {categoriesHistorique.length > 1 && (
        <>
          <Text style={[styles.titreFiltre, { color: couleurs.texte }]}>
            Catégorie
          </Text>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.listeFiltres}
          >
            {categoriesHistorique.map((categorie) => (
              <BoutonFiltre
                key={categorie}
                titre={categorie}
                actif={categorieActive === categorie}
                onPress={() => setCategorieActive(categorie)}
              />
            ))}
          </ScrollView>
        </>
      )}

      {/* Nombre de résultats */}
      <View style={styles.enteteResultats}>
        <Text
          style={[
            styles.nombreResultats,
            { color: couleurs.texteSecondaire },
          ]}
        >
          {transactionsFiltrees.length} transaction(s)
        </Text>

        {filtresActifs && (
          <Pressable onPress={reinitialiserFiltres}>
            <Text style={[styles.reinitialiser, { color: couleurs.bleu }]}>
              Réinitialiser
            </Text>
          </Pressable>
        )}
      </View>

      {/* Liste des transactions */}
      {transactionsFiltrees.length === 0 ? (
        <View
          style={[styles.vide, { backgroundColor: couleurs.carte }]}
        >
          <Text
            style={[
              styles.texteVide,
              { color: couleurs.texteSecondaire },
            ]}
          >
            {transactions.length === 0
              ? 'Aucune transaction enregistrée.'
              : 'Aucune transaction ne correspond à votre recherche.'}
          </Text>
        </View>
      ) : (
        transactionsFiltrees.map((transaction) => {
          const estRevenu = transaction.type === 'revenu';

          return (
            <View
              key={transaction.id}
              style={[
                styles.carte,
                {
                  backgroundColor: couleurs.carte,
                  borderColor: couleurs.bordure,
                },
              ]}
            >
              <View style={styles.infos}>
                {/* Description principale */}
                <Text
                  style={[styles.descriptionPrincipale, { color: couleurs.texte }]}
                  numberOfLines={2}
                >
                  {transaction.description || transaction.categorie || 'Transaction'}
                </Text>

                {/* Catégorie secondaire */}
                <Text
                  style={[
                    styles.categorie,
                    { color: couleurs.texteSecondaire },
                  ]}
                >
                  {transaction.categorie}
                </Text>

                <Text
                  style={[
                    styles.date,
                    { color: couleurs.texteSecondaire },
                  ]}
                >
                  {formaterDate(transaction.date)}
                </Text>
              </View>

              <View style={styles.actions}>
                <Text
                  style={[
                    styles.montant,
                    {
                      color: estRevenu ? couleurs.vert : couleurs.rouge,
                    },
                  ]}
                  numberOfLines={1}
                >
                  {estRevenu ? '+' : '-'}
                  {Number(transaction.montant).toLocaleString('fr-FR')}
                  {' '}{devise}
                </Text>

                {/* Boutons harmonisés */}
                <Pressable
                  style={[
                    styles.boutonAction,
                    {
                      backgroundColor: sombre ? '#1E3A5F' : '#DBEAFE',
                    },
                  ]}
                  onPress={() => setTransactionEnEdition(transaction)}
                >
                  <Text style={[styles.texteAction, { color: couleurs.bleu }]}>
                    Modifier
                  </Text>
                </Pressable>

                <Pressable
                  style={[
                    styles.boutonAction,
                    {
                      backgroundColor: sombre ? '#4B252B' : '#FEE2E2',
                    },
                  ]}
                  onPress={() => confirmerSuppression(transaction.id)}
                >
                  <Text style={[styles.texteAction, { color: couleurs.rouge }]}>
                    Supprimer
                  </Text>
                </Pressable>
              </View>
            </View>
          );
        })
      )}

      {/* Fenêtre de modification */}
      <Modal
        visible={transactionEnEdition !== null}
        transparent
        animationType="slide"
        onRequestClose={() => setTransactionEnEdition(null)}
      >
        <View style={styles.fondModal}>
          <View
            style={[
              styles.contenuModal,
              { backgroundColor: couleurs.carte },
            ]}
          >
            <View style={styles.enteteModal}>
              <Text
                style={[styles.titreModal, { color: couleurs.texte }]}
              >
                Modifier la transaction
              </Text>

              <Pressable
                onPress={() => setTransactionEnEdition(null)}
                style={styles.boutonFermer}
              >
                <Text
                  style={[
                    styles.texteFermer,
                    { color: couleurs.texteSecondaire },
                  ]}
                >
                  ✕
                </Text>
              </Pressable>
            </View>

            <ScrollView
              showsVerticalScrollIndicator={false}
              keyboardShouldPersistTaps="handled"
            >
              {transactionEnEdition && (
                <FormulaireTransaction
                  modifierTransaction={modifierTransaction}
                  transactionInitiale={transactionEnEdition}
                  categories={categories}
                  theme={theme}
                  onAnnuler={() => setTransactionEnEdition(null)}
                />
              )}
            </ScrollView>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginVertical: 10,
  },
  titre: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  barreRecherche: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 12,
    marginBottom: 18,
    minHeight: 48,
  },
  iconeRecherche: {
    fontSize: 25,
    color: '#6B7280',
    marginRight: 8,
  },
  champRecherche: {
    flex: 1,
    fontSize: 14,
    paddingVertical: 10,
  },
  effacerRecherche: {
    fontSize: 17,
    paddingHorizontal: 5,
  },
  titreFiltre: {
    fontSize: 14,
    fontWeight: 'bold',
    marginBottom: 9,
    marginTop: 3,
  },
  listeFiltres: {
    flexDirection: 'row',
    gap: 8,
    paddingBottom: 13,
  },
  filtre: {
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 20,
    borderWidth: 1,
  },
  texteFiltre: {
    fontSize: 12,
    fontWeight: '600',
  },
  enteteResultats: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 5,
    marginBottom: 12,
  },
  nombreResultats: {
    fontSize: 12,
    fontWeight: '600',
  },
  reinitialiser: {
    fontSize: 12,
    fontWeight: 'bold',
  },
  vide: {
    padding: 25,
    borderRadius: 18,
    alignItems: 'center',
  },
  texteVide: {
    fontSize: 14,
    textAlign: 'center',
  },
  carte: {
    borderRadius: 16,
    borderWidth: 1,
    padding: 15,
    marginBottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    elevation: 1,
  },
  infos: {
    flex: 1,
    paddingRight: 10,
  },
  descriptionPrincipale: {
    fontSize: 15,
    fontWeight: 'bold',
  },
  categorie: {
    fontSize: 12,
    marginTop: 5,
  },
  date: {
    fontSize: 11,
    marginTop: 5,
  },
  actions: {
    alignItems: 'flex-end',
    minWidth: 105,
  },
  montant: {
    fontSize: 14,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  boutonAction: {
    width: 88,
    height: 30,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 6,
  },
  texteAction: {
    fontSize: 11,
    fontWeight: '600',
  },
  fondModal: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.55)',
    justifyContent: 'center',
    padding: 15,
  },
  contenuModal: {
    maxHeight: '90%',
    borderRadius: 20,
    padding: 18,
  },
  enteteModal: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  titreModal: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  boutonFermer: {
    padding: 5,
  },
  texteFermer: {
    fontSize: 22,
    fontWeight: 'bold',
  },
});
