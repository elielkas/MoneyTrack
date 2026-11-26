
import { useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const CLE = '@MoneyTrack:budgets_categories';

export function useBudgetsCategories() {
  const [budgetsCategories, setBudgetsCategories] = useState({});
  const [chargement, setChargement] = useState(false);

  useEffect(() => {
    async function charger() {
      try {
        const donnees = await AsyncStorage.getItem(CLE);

        if (donnees !== null) {
          const valeurs = JSON.parse(donnees);
          if (valeurs && typeof valeurs === 'object') {
            setBudgetsCategories(valeurs);
          }
        }
      } catch (erreur) {
        console.error('Chargement budgets catégories :', erreur);
      } finally {
        setChargement(true);
      }
    }

    charger();
  }, []);

  useEffect(() => {
    async function sauvegarder() {
      if (!chargement) return;

      try {
        await AsyncStorage.setItem(
          CLE,
          JSON.stringify(budgetsCategories)
        );
      } catch (erreur) {
        console.error('Sauvegarde budgets catégories :', erreur);
      }
    }

    sauvegarder();
  }, [budgetsCategories, chargement]);

  return {
    budgetsCategories,
    setBudgetsCategories,
  };
}
