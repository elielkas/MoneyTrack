
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function ResumeMois({
  transactions = [],
  devise = 'CDF',
  theme,
}) {
  const couleurs = theme || {
    mode: 'clair',
    carte: '#FFFFFF',
    texte: '#111827',
    texteSecondaire: '#6B7280',
    bordure: '#E5E7EB',
    bleu: '#1E3A8A',
    vert: '#16A34A',
    rouge: '#DC2626',
  };

  const moisActuel = new Date().getMonth();
  const anneeActuelle = new Date().getFullYear();

  const transactionsMois = transactions.filter((transaction) => {
    const date = new Date(transaction.date);

    return (
      !Number.isNaN(date.getTime()) &&
      date.getMonth() === moisActuel &&
      date.getFullYear() === anneeActuelle
    );
  });

  const revenus = transactionsMois
    .filter((t) => t.type === 'revenu')
    .reduce((total, t) => total + Number(t.montant || 0), 0);

  const depenses = transactionsMois
    .filter((t) => t.type === 'depense')
    .reduce((total, t) => total + Number(t.montant || 0), 0);

  const solde = revenus - depenses;

  return (
    <View
      style={[
        styles.carte,
        { backgroundColor: couleurs.carte },
      ]}
    >
      <Text style={[styles.titre, { color: couleurs.bleu }]}>
        Résumé du mois
      </Text>

      <View style={styles.ligne}>
        <Text
          style={[
            styles.label,
            { color: couleurs.texteSecondaire },
          ]}
        >
          Revenus du mois
        </Text>

        <Text
          style={[
            styles.revenu,
            { color: couleurs.vert },
          ]}
        >
          {revenus.toLocaleString('fr-FR')} {devise}
        </Text>
      </View>

      <View style={styles.ligne}>
        <Text
          style={[
            styles.label,
            { color: couleurs.texteSecondaire },
          ]}
        >
          Dépenses du mois
        </Text>

        <Text
          style={[
            styles.depense,
            { color: couleurs.rouge },
          ]}
        >
          {depenses.toLocaleString('fr-FR')} {devise}
        </Text>
      </View>

      <View
        style={[
          styles.separateur,
          { backgroundColor: couleurs.bordure },
        ]}
      />

      <View style={styles.ligne}>
        <Text
          style={[
            styles.labelSolde,
            { color: couleurs.texte },
          ]}
        >
          Différence
        </Text>

        <Text
          style={[
            styles.solde,
            { color: solde >= 0 ? couleurs.vert : couleurs.rouge },
          ]}
        >
          {solde.toLocaleString('fr-FR')} {devise}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  carte: {
    borderRadius: 20,
    padding: 18,
    marginVertical: 12,
    elevation: 2,
  },
  titre: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 18,
  },
  ligne: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: 10,
    flexWrap: 'wrap',
  },
  label: {
    fontSize: 14,
  },
  revenu: {
    fontWeight: 'bold',
  },
  depense: {
    fontWeight: 'bold',
  },
  separateur: {
    height: 1,
    marginVertical: 10,
  },
  labelSolde: {
    fontWeight: 'bold',
  },
  solde: {
    fontWeight: 'bold',
    fontSize: 17,
  },
});
