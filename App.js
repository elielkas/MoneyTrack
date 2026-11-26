
import { useEffect, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';

import AsyncStorage from '@react-native-async-storage/async-storage';
import { Ionicons } from '@expo/vector-icons';

import { useTransactions } from './Hooks/useTransactions';
import { useBudget } from './Hooks/useBudget';
import { useBudgetsCategories } from './Hooks/useBudgetsCategories';
import { useCategories } from './Hooks/useCategories';
import { useProtectionPIN } from './Hooks/useProtectionPIN';

import CarteMontant from './components/CarteMontant';
import CarteSolde from './components/CarteSolde';
import FormulaireTransaction from './components/FormulaireTransaction';
import HistoriqueTransactions from './components/HistoriqueTransactions';
import StatistiquesDepenses from './components/StatistiquesDepenses';
import Chargement from './components/Chargement';
import BarreNavigation from './components/BarreNavigation';
import BarreLateralNavigation from './components/BarreLateralNavigation';
import GestionCategories from './components/GestionCategories';
import Budget from './components/Budget';
import ResumeMois from './components/ResumeMois';
import Profil from './components/Profil';
import Parametres from './components/Parametres';
import APropos from './components/APropos';

import EcranVerrouillage from './components/EcranVerrouillage';
import EcranConfigurationPIN from './components/EcranConfigurationPIN';

import { stylesGlobaux } from './styles/styles';

const CLE_DEVISE = '@MoneyTrack:devise';
const CLE_THEME = '@MoneyTrack:theme';

const THEME_CLAIR = {
  mode: 'clair',
  fond: '#F3F4F6',
  carte: '#FFFFFF',
  texte: '#111827',
  texteSecondaire: '#6B7280',
  bordure: '#E5E7EB',
  fondInput: '#F9FAFB',
  fondSecondaire: '#EFF6FF',
  bleu: '#1E3A8A',
  vert: '#16A34A',
  rouge: '#DC2626',
};

const THEME_SOMBRE = {
  mode: 'sombre',
  fond: '#111827',
  carte: '#1F2937',
  texte: '#F9FAFB',
  texteSecondaire: '#9CA3AF',
  bordure: '#374151',
  fondInput: '#374151',
  fondSecondaire: '#273449',
  bleu: '#60A5FA',
  vert: '#4ADE80',
  rouge: '#F87171',
};

export default function App() {
  const [ongletActif, setOngletActif] = useState('accueil');

  const [devise, setDevise] = useState('CDF');
  const [chargementDevise, setChargementDevise] = useState(false);

  const [themeMode, setThemeMode] = useState('clair');
  const [chargementTheme, setChargementTheme] = useState(false);

  const [menuOuvert, setMenuOuvert] = useState(false);
  const [pageMenu, setPageMenu] = useState(null);

  const theme = themeMode === 'sombre'
    ? THEME_SOMBRE
    : THEME_CLAIR;

  // Protection par code PIN
  const {
    pinConfigure,
    deverrouille,
    chargementPIN,
    erreurStockage,
    enregistrerPIN,
    verifierPIN,
    supprimerPIN,
  } = useProtectionPIN();

  // Gestion des transactions
  const {
    revenus,
    depenses,
    solde,
    transactions,
    chargementTermine,
    ajouterTransaction,
    modifierTransaction,
    supprimerTransaction,
  } = useTransactions();

  const {
    budget,
    setBudget,
    chargementBudget,
  } = useBudget();

  const {
    budgetsCategories,
    setBudgetsCategories,
  } = useBudgetsCategories();

  const {
    categories,
    chargementCategories,
    ajouterCategorie,
    supprimerCategorie,
  } = useCategories();

  // Chargement de la devise
  useEffect(() => {
    async function chargerDevise() {
      try {
        const deviseEnregistree = await AsyncStorage.getItem(CLE_DEVISE);

        if (
          deviseEnregistree === 'CDF' ||
          deviseEnregistree === 'USD'
        ) {
          setDevise(deviseEnregistree);
        } else {
          const profilEnregistre = await AsyncStorage.getItem(
            '@MoneyTrack:profil'
          );

          if (profilEnregistre) {
            const profil = JSON.parse(profilEnregistre);

            if (
              profil.devise === 'CDF' ||
              profil.devise === 'USD'
            ) {
              setDevise(profil.devise);

              await AsyncStorage.setItem(
                CLE_DEVISE,
                profil.devise
              );
            }
          }
        }
      } catch (erreur) {
        console.error('Erreur de chargement de la devise :', erreur);
      } finally {
        setChargementDevise(true);
      }
    }

    chargerDevise();
  }, []);

  // Chargement du thème
  useEffect(() => {
    async function chargerTheme() {
      try {
        const themeEnregistre = await AsyncStorage.getItem(CLE_THEME);

        if (
          themeEnregistre === 'clair' ||
          themeEnregistre === 'sombre'
        ) {
          setThemeMode(themeEnregistre);
        }
      } catch (erreur) {
        console.error('Erreur de chargement du thème :', erreur);
      } finally {
        setChargementTheme(true);
      }
    }

    chargerTheme();
  }, []);

  // Changement de devise
  async function changerDevise(nouvelleDevise) {
    if (
      nouvelleDevise !== 'CDF' &&
      nouvelleDevise !== 'USD'
    ) {
      return;
    }

    setDevise(nouvelleDevise);

    try {
      await AsyncStorage.setItem(CLE_DEVISE, nouvelleDevise);

      const profilEnregistre = await AsyncStorage.getItem(
        '@MoneyTrack:profil'
      );

      const profil = profilEnregistre
        ? JSON.parse(profilEnregistre)
        : {};

      profil.devise = nouvelleDevise;

      await AsyncStorage.setItem(
        '@MoneyTrack:profil',
        JSON.stringify(profil)
      );
    } catch (erreur) {
      console.error('Erreur de sauvegarde de la devise :', erreur);
    }
  }

  // Changement de thème
  async function changerTheme(nouveauTheme) {
    if (
      nouveauTheme !== 'clair' &&
      nouveauTheme !== 'sombre'
    ) {
      return;
    }

    setThemeMode(nouveauTheme);

    try {
      await AsyncStorage.setItem(CLE_THEME, nouveauTheme);
    } catch (erreur) {
      console.error('Erreur de sauvegarde du thème :', erreur);
    }
  }

  function ouvrirPageMenu(page) {
    setPageMenu(page);
  }

  function retournerApplication() {
    setPageMenu(null);
  }

  // Attendre le chargement des données et du PIN
  if (
    !chargementTermine ||
    !chargementBudget ||
    !chargementDevise ||
    !chargementCategories ||
    !chargementTheme ||
    !chargementPIN
  ) {
    return <Chargement />;
  }

  // Ne jamais contourner le verrouillage en cas d'erreur SecureStore
  if (erreurStockage) {
    return (
      <View style={[styles.ecranErreur, { backgroundColor: theme.fond }]}>
        <Ionicons
          name="lock-closed"
          size={55}
          color={theme.rouge}
        />

        <Text style={[styles.titreErreur, { color: theme.texte }]}>
          Protection indisponible
        </Text>

        <Text style={[styles.messageErreur, { color: theme.texteSecondaire }]}>
          MoneyTrack ne peut pas vérifier le code PIN enregistré sur cet
          appareil. L'accès est bloqué pour protéger vos données.
        </Text>

        <Text style={[styles.messageErreur, { color: theme.texteSecondaire }]}>
          Fermez puis relancez l'application. Si le problème persiste,
          vérifiez le fonctionnement du stockage sécurisé de votre appareil.
        </Text>
      </View>
    );
  }

  // Première utilisation : création du PIN obligatoire
  if (!pinConfigure) {
    return (
      <EcranConfigurationPIN
        enregistrerPIN={enregistrerPIN}
        theme={theme}
      />
    );
  }

  // Application verrouillée au démarrage
  if (!deverrouille) {
    return (
      <EcranVerrouillage
        verifierPIN={verifierPIN}
        theme={theme}
      />
    );
  }

  function afficherContenu() {
    if (pageMenu === 'categories') {
      return (
        <GestionCategories
          categories={categories}
          ajouterCategorie={ajouterCategorie}
          supprimerCategorie={supprimerCategorie}
          theme={theme}
        />
      );
    }

    if (pageMenu === 'parametres') {
      return (
        <Parametres
          devise={devise}
          changerDevise={changerDevise}
          theme={theme}
          themeMode={themeMode}
          changerTheme={changerTheme}

          pinConfigure={pinConfigure}
          verifierPIN={verifierPIN}
          enregistrerPIN={enregistrerPIN}
          supprimerPIN={supprimerPIN}
        />
      );
    }

    if (pageMenu === 'apropos') {
      return <APropos theme={theme} />;
    }

    if (pageMenu) {
      return (
        <View
          style={[
            styles.pageSecondaire,
            { backgroundColor: theme.carte },
          ]}
        >
          <Text
            style={[
              styles.titreSecondaire,
              { color: theme.bleu },
            ]}
          >
            Menu
          </Text>

          <Text
            style={[
              styles.texteSecondaire,
              { color: theme.texteSecondaire },
            ]}
          >
            Cet espace sera construit dans la prochaine étape.
          </Text>
        </View>
      );
    }

    switch (ongletActif) {
      case 'accueil':
        return (
          <>
            <CarteSolde
              solde={solde}
              devise={devise}
              theme={theme}
            />

            <View style={styles.ligneMontants}>
              <View style={styles.carteMontant}>
                <CarteMontant
                  titre="Revenus"
                  montant={revenus}
                  couleur={theme.vert}
                  devise={devise}
                  theme={theme}
                />
              </View>

              <View style={styles.carteMontant}>
                <CarteMontant
                  titre="Dépenses"
                  montant={depenses}
                  couleur={theme.rouge}
                  devise={devise}
                  theme={theme}
                />
              </View>
            </View>

            <FormulaireTransaction
              ajouterTransaction={ajouterTransaction}
              categories={categories}
              theme={theme}
            />

            <ResumeMois
              transactions={transactions}
              devise={devise}
              theme={theme}
            />
          </>
        );

      case 'transactions':
        return (
          <HistoriqueTransactions
            transactions={transactions}
            supprimerTransaction={supprimerTransaction}
            modifierTransaction={modifierTransaction}
            categories={categories}
            devise={devise}
            theme={theme}
          />
        );

      case 'stats':
        return (
          <StatistiquesDepenses
            transactions={transactions}
            devise={devise}
            theme={theme}
          />
        );

      case 'budget':
        return (
          <Budget
            budget={budget}
            setBudget={setBudget}
            transactions={transactions}
            budgetsCategories={budgetsCategories}
            setBudgetsCategories={setBudgetsCategories}
            devise={devise}
            categories={categories}
            theme={theme}
          />
        );

      case 'profil':
        return (
          <Profil
            transactions={transactions}
            theme={theme}
          />
        );

      default:
        return null;
    }
  }

  return (
    <View
      style={[
        stylesGlobaux.page,
        { backgroundColor: theme.fond },
      ]}
    >
      <View
        style={[
          styles.entete,
          {
            backgroundColor: theme.carte,
            borderBottomColor: theme.bordure,
          },
        ]}
      >
        {pageMenu ? (
          <TouchableOpacity
            style={styles.boutonRetour}
            onPress={retournerApplication}
          >
            <Ionicons
              name="arrow-back"
              size={25}
              color={theme.bleu}
            />
          </TouchableOpacity>
        ) : (
          <BarreLateralNavigation
            visible={menuOuvert}
            ouvrirMenu={() => setMenuOuvert(true)}
            fermerMenu={() => setMenuOuvert(false)}
            ouvrirPage={ouvrirPageMenu}
            theme={theme}
          />
        )}

        <View style={styles.informationsEntete}>
          <Text
            style={[
              styles.nomApplication,
              { color: theme.bleu },
            ]}
          >
            MoneyTrack
          </Text>

          <Text
            style={[
              styles.sousTitre,
              { color: theme.texteSecondaire },
            ]}
          >
            {pageMenu
              ? 'Votre espace personnel'
              : 'Gérez votre argent simplement.'}
          </Text>
        </View>
      </View>

      <ScrollView
        style={[
          styles.zoneContenu,
          { backgroundColor: theme.fond },
        ]}
        contentContainerStyle={stylesGlobaux.contenu}
      >
        {afficherContenu()}
      </ScrollView>

      {!pageMenu && (
        <BarreNavigation
          ongletActif={ongletActif}
          changerOnglet={setOngletActif}
          theme={theme}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  entete: {
    paddingHorizontal: 16,
    paddingTop: 26,
    paddingBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
  },

  informationsEntete: {
    flex: 1,
  },

  boutonRetour: {
    width: 42,
    height: 42,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },

  nomApplication: {
    fontSize: 26,
    fontWeight: 'bold',
  },

  sousTitre: {
    fontSize: 13,
    marginTop: 4,
  },

  zoneContenu: {
    flex: 1,
  },

  ligneMontants: {
    flexDirection: 'row',
    gap: 10,
  },

  carteMontant: {
    flex: 1,
  },

  pageSecondaire: {
    padding: 20,
    borderRadius: 14,
    marginTop: 10,
  },

  titreSecondaire: {
    fontSize: 21,
    fontWeight: 'bold',
    marginBottom: 10,
  },

  texteSecondaire: {
    fontSize: 14,
  },

  ecranErreur: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 28,
  },

  titreErreur: {
    fontSize: 22,
    fontWeight: 'bold',
    marginTop: 20,
    marginBottom: 12,
    textAlign: 'center',
  },

  messageErreur: {
    fontSize: 14,
    lineHeight: 21,
    textAlign: 'center',
    marginBottom: 12,
  },
});
