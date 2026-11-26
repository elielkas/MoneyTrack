
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function StatistiquesDepenses({
  transactions = [],
  devise = 'CDF',
  theme,
}) {
  const couleurs = theme || {
    carte: '#FFFFFF',
    texte: '#111827',
    texteSecondaire: '#6B7280',
    fondInput: '#F9FAFB',
    bleu: '#1E3A8A',
    rouge: '#DC2626',
  };

  const depenses = transactions.filter((t) => t.type === 'depense');

  const total = depenses.reduce(
    (somme, t) => somme + Number(t.montant || 0),
    0
  );

  const regroupement = {};

  depenses.forEach((transaction) => {
    const categorie = transaction.categorie || 'Autres';

    regroupement[categorie] =
      (regroupement[categorie] || 0) + Number(transaction.montant || 0);
  });

  const liste = Object.entries(regroupement)
    .sort((a, b) => b[1] - a[1]);

  return (
    <View style={styles.container}>
      <Text style={[styles.titre, { color: couleurs.bleu }]}>
        Statistiques des dépenses
      </Text>

      <View style={[styles.total, { backgroundColor: couleurs.bleu }]}>
        <Text style={styles.labelTotal}>Total des dépenses</Text>

        <Text style={styles.montantTotal}>
          {total.toLocaleString('fr-FR')} {devise}
        </Text>
      </View>

      {liste.length === 0 ? (
        <View
          style={[
            styles.vide,
            { backgroundColor: couleurs.carte },
          ]}
        >
          <Text
            style={[
              styles.texteVide,
              { color: couleurs.texteSecondaire },
            ]}
          >
            Aucune dépense enregistrée pour le moment.
          </Text>
        </View>
      ) : (
        liste.map(([categorie, montant]) => {
          const pourcentage = total > 0 ? (montant / total) * 100 : 0;

          return (
            <View
              key={categorie}
              style={[
                styles.carte,
                { backgroundColor: couleurs.carte },
              ]}
            >
              <View style={styles.entete}>
                <Text
                  style={[
                    styles.categorie,
                    { color: couleurs.texte },
                  ]}
                >
                  {categorie}
                </Text>

                <Text style={[styles.montant, { color: couleurs.rouge }]}>
                  {montant.toLocaleString('fr-FR')} {devise}
                </Text>
              </View>

              <View
                style={[
                  styles.fondBarre,
                  { backgroundColor: theme?.mode === 'sombre'
                    ? '#374151'
                    : '#F3F4F6' },
                ]}
              >
                <View
                  style={[
                    styles.barre,
                    {
                      width: `${pourcentage}%`,
                      backgroundColor: couleurs.rouge,
                    },
                  ]}
                />
              </View>

              <Text
                style={[
                  styles.pourcentage,
                  { color: couleurs.texteSecondaire },
                ]}
              >
                {pourcentage.toFixed(1)} %
              </Text>
            </View>
          );
        })
      )}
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
  total: {
    padding: 20,
    borderRadius: 18,
    marginBottom: 15,
  },
  labelTotal: {
    color: '#DBEAFE',
  },
  montantTotal: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 24,
    marginTop: 10,
  },
  vide: {
    padding: 25,
    borderRadius: 16,
  },
  texteVide: {
    textAlign: 'center',
  },
  carte: {
    borderRadius: 16,
    padding: 15,
    marginBottom: 12,
    elevation: 1,
  },
  entete: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: 8,
  },
  categorie: {
    fontWeight: 'bold',
  },
  montant: {
    fontWeight: 'bold',
  },
  fondBarre: {
    height: 9,
    borderRadius: 10,
    marginTop: 12,
    overflow: 'hidden',
  },
  barre: {
    height: 9,
    borderRadius: 10,
  },
  pourcentage: {
    fontSize: 12,
    marginTop: 7,
    textAlign: 'right',
  },
});
