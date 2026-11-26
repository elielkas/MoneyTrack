
import { useEffect, useState } from 'react';
import * as SecureStore from 'expo-secure-store';

const CLE_PIN = 'MoneyTrack_code_pin';

export function useProtectionPIN() {
  const [pinConfigure, setPinConfigure] = useState(false);
  const [deverrouille, setDeverrouille] = useState(false);
  const [chargementPIN, setChargementPIN] = useState(false);
  const [erreurStockage, setErreurStockage] = useState(false);

  // Vérifier si un PIN existe déjà au démarrage
  useEffect(() => {
    async function verifierConfiguration() {
      try {
        const pin = await SecureStore.getItemAsync(CLE_PIN);

        setPinConfigure(pin !== null);

        // Si aucun PIN n'existe, l'application reste accessible
        setDeverrouille(pin === null);
      } catch (erreur) {
        console.error('Erreur de lecture du PIN :', erreur);
        setErreurStockage(true);
      } finally {
        setChargementPIN(true);
      }
    }

    verifierConfiguration();
  }, []);

  // Enregistrer un nouveau PIN
  async function enregistrerPIN(pin) {
    if (!/^\d{4,6}$/.test(pin)) {
      throw new Error('Le PIN doit contenir entre 4 et 6 chiffres.');
    }

    try {
      await SecureStore.setItemAsync(CLE_PIN, pin);

      setPinConfigure(true);
      setDeverrouille(true);
      setErreurStockage(false);

      return true;
    } catch (erreur) {
      console.error('Erreur d’enregistrement du PIN :', erreur);
      throw new Error('Impossible d’enregistrer le code PIN.');
    }
  }

  // Vérifier le PIN saisi
  async function verifierPIN(pin) {
    try {
      const pinEnregistre = await SecureStore.getItemAsync(CLE_PIN);

      if (pinEnregistre === null) {
        return false;
      }

      if (pin === pinEnregistre) {
        setDeverrouille(true);
        return true;
      }

      return false;
    } catch (erreur) {
      console.error('Erreur de vérification du PIN :', erreur);
      return false;
    }
  }

  // Supprimer le PIN
  async function supprimerPIN() {
    try {
      await SecureStore.deleteItemAsync(CLE_PIN);

      setPinConfigure(false);
      setDeverrouille(true);

      return true;
    } catch (erreur) {
      console.error('Erreur de suppression du PIN :', erreur);
      throw new Error('Impossible de supprimer le code PIN.');
    }
  }

  return {
    pinConfigure,
    deverrouille,
    chargementPIN,
    erreurStockage,
    enregistrerPIN,
    verifierPIN,
    supprimerPIN,
  };
}
