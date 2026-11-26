
import { useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const CLE = '@MoneyTrack:budget';

export function useBudget() {
  const [budget, setBudget] = useState(0);
  const [chargementBudget, setChargementBudget] = useState(false);

  useEffect(() => {
    async function chargerBudget() {
      try {
        const valeur = await AsyncStorage.getItem(CLE);

        if (valeur !== null) {
          setBudget(Number(valeur));
        }
      } catch (erreur) {
        console.error('Chargement budget :', erreur);
      } finally {
        setChargementBudget(true);
      }
    }

    chargerBudget();
  }, []);

  useEffect(() => {
    async function sauvegarderBudget() {
      if (!chargementBudget) return;

      try {
        await AsyncStorage.setItem(CLE, String(budget));
      } catch (erreur) {
        console.error('Sauvegarde budget :', erreur);
      }
    }

    sauvegarderBudget();
  }, [budget, chargementBudget]);

  return {
    budget,
    setBudget,
    chargementBudget,
  };
}
