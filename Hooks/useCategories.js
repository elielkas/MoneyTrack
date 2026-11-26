
import { useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

import {
  categoriesRevenus,
  categoriesDepenses,
} from '../data/categories';

const CLE_CATEGORIES = '@MoneyTrack:categories';

const categoriesParDefaut = {
  revenus: categoriesRevenus,
  depenses: categoriesDepenses,
};

export function useCategories() {
  const [categories, setCategories] = useState({
    revenus: [],
    depenses: [],
  });

  const [chargementCategories, setChargementCategories] = useState(false);

  useEffect(() => {
    async function chargerCategories() {
      try {
        const donnees = await AsyncStorage.getItem(CLE_CATEGORIES);

        if (donnees) {
          const categoriesEnregistrees = JSON.parse(donnees);

          setCategories({
            revenus: Array.isArray(categoriesEnregistrees.revenus)
              ? categoriesEnregistrees.revenus
              : categoriesParDefaut.revenus,
            depenses: Array.isArray(categoriesEnregistrees.depenses)
              ? categoriesEnregistrees.depenses
              : categoriesParDefaut.depenses,
          });
        } else {
          setCategories(categoriesParDefaut);

          await AsyncStorage.setItem(
            CLE_CATEGORIES,
            JSON.stringify(categoriesParDefaut)
          );
        }
      } catch (erreur) {
        console.error('Erreur de chargement des catégories :', erreur);
        setCategories(categoriesParDefaut);
      } finally {
        setChargementCategories(true);
      }
    }

    chargerCategories();
  }, []);

  async function sauvegarderCategories(nouvellesCategories) {
    try {
      await AsyncStorage.setItem(
        CLE_CATEGORIES,
        JSON.stringify(nouvellesCategories)
      );

      setCategories(nouvellesCategories);
      return true;
    } catch (erreur) {
      console.error('Erreur de sauvegarde des catégories :', erreur);
      return false;
    }
  }

  async function ajouterCategorie(type, nom) {
    const nomNettoye = nom.trim();

    if (!nomNettoye || !['revenus', 'depenses'].includes(type)) {
      return { succes: false, message: 'Nom de catégorie invalide.' };
    }

    const existe = categories[type].some(
      (categorie) => categorie.toLowerCase() === nomNettoye.toLowerCase()
    );

    if (existe) {
      return { succes: false, message: 'Cette catégorie existe déjà.' };
    }

    const nouvellesCategories = {
      ...categories,
      [type]: [...categories[type], nomNettoye],
    };

    const succes = await sauvegarderCategories(nouvellesCategories);

    return {
      succes,
      message: succes
        ? 'Catégorie ajoutée avec succès.'
        : 'Impossible de sauvegarder cette catégorie.',
    };
  }

  async function supprimerCategorie(type, nom) {
    if (!['revenus', 'depenses'].includes(type)) {
      return false;
    }

    const nouvellesCategories = {
      ...categories,
      [type]: categories[type].filter(
        (categorie) => categorie !== nom
      ),
    };

    return await sauvegarderCategories(nouvellesCategories);
  }

  return {
    categories,
    chargementCategories,
    ajouterCategorie,
    supprimerCategorie,
  };
}
