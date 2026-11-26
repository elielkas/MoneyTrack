
import { useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const CLE = '@MoneyTrack:donnees';

export function useTransactions() {
  const [transactions, setTransactions] = useState([]);
  const [chargementTermine, setChargementTermine] = useState(false);

  // Chargement des transactions
  useEffect(() => {
    async function charger() {
      try {
        const donnees = await AsyncStorage.getItem(CLE);

        if (donnees !== null) {
          const liste = JSON.parse(donnees);

          if (Array.isArray(liste)) {
            setTransactions(liste);
          }
        }
      } catch (erreur) {
        console.error('Chargement transactions :', erreur);
      } finally {
        setChargementTermine(true);
      }
    }

    charger();
  }, []);

  // Sauvegarde automatique
  useEffect(() => {
    async function sauvegarder() {
      if (!chargementTermine) return;

      try {
        await AsyncStorage.setItem(
          CLE,
          JSON.stringify(transactions)
        );
      } catch (erreur) {
        console.error('Sauvegarde transactions :', erreur);
      }
    }

    sauvegarder();
  }, [transactions, chargementTermine]);

  // Ajouter une transaction
  function ajouterTransaction(transaction) {
    const nouvelleTransaction = {
      ...transaction,
      montant: Number(transaction.montant),
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
    };

    setTransactions((ancienne) => [
      nouvelleTransaction,
      ...ancienne,
    ]);
  }

  // Modifier une transaction existante
  function modifierTransaction(id, modifications) {
    setTransactions((ancienne) =>
      ancienne.map((transaction) => {
        if (transaction.id !== id) {
          return transaction;
        }

        return {
          ...transaction,
          ...modifications,
          montant:
            modifications.montant !== undefined
              ? Number(modifications.montant)
              : transaction.montant,
          id: transaction.id,
        };
      })
    );
  }

  // Supprimer une transaction
  function supprimerTransaction(id) {
    setTransactions((ancienne) =>
      ancienne.filter((transaction) => transaction.id !== id)
    );
  }

  // Calcul des revenus
  const revenus = transactions
    .filter((t) => t.type === 'revenu')
    .reduce(
      (somme, t) => somme + Number(t.montant || 0),
      0
    );

  // Calcul des dépenses
  const depenses = transactions
    .filter((t) => t.type === 'depense')
    .reduce(
      (somme, t) => somme + Number(t.montant || 0),
      0
    );

  // Calcul du solde
  const solde = revenus - depenses;

  return {
    transactions,
    revenus,
    depenses,
    solde,
    chargementTermine,
    ajouterTransaction,
    modifierTransaction,
    supprimerTransaction,
  };
}
