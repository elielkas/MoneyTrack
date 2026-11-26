
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Modal,
  Pressable,
  TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function BarreLateralNavigation({
  visible,
  ouvrirMenu,
  fermerMenu,
  ouvrirPage,
  theme,
}) {
  const couleurs = theme || {
    carte: '#FFFFFF',
    texte: '#374151',
    texteSecondaire: '#9CA3AF',
    bordure: '#F3F4F6',
    bleu: '#1E3A8A',
    vert: '#16A34A',
  };

  const elementsMenu = [
    {
      titre: 'Paramètres',
      icone: 'settings-outline',
      page: 'parametres',
    },
    {
      titre: 'Ajout Catégories',
      icone: 'pricetags-outline',
      page: 'categories',
    },
    {
      titre: 'À propos',
      icone: 'information-circle-outline',
      page: 'apropos',
    },
  ];

  const styles = StyleSheet.create({
    boutonMenu: {
      width: 40,
      height: 40,
      alignItems: 'center',
      justifyContent: 'center',
      marginRight: 10,
    },
    conteneurModal: {
      flex: 1,
      flexDirection: 'row',
    },
    fondSombre: {
      ...StyleSheet.absoluteFillObject,
      backgroundColor: 'rgba(0,0,0,0.45)',
    },
    menu: {
      width: '80%',
      maxWidth: 330,
      height: '100%',
      backgroundColor: couleurs.carte,
      elevation: 15,
    },
    enteteMenu: {
      backgroundColor: couleurs.bleu,
      paddingTop: 60,
      paddingHorizontal: 20,
      paddingBottom: 30,
      flexDirection: 'row',
      alignItems: 'center',
    },
    logo: {
      width: 48,
      height: 48,
      borderRadius: 14,
      backgroundColor: couleurs.vert,
      alignItems: 'center',
      justifyContent: 'center',
      marginRight: 12,
    },
    informations: {
      flex: 1,
    },
    nomApplication: {
      color: '#FFFFFF',
      fontSize: 20,
      fontWeight: 'bold',
    },
    slogan: {
      color: '#DBEAFE',
      fontSize: 11,
      marginTop: 4,
    },
    titreSection: {
      fontSize: 11,
      fontWeight: 'bold',
      color: couleurs.texteSecondaire,
      marginHorizontal: 20,
      marginTop: 28,
      marginBottom: 12,
    },
    elementMenu: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingVertical: 17,
      paddingHorizontal: 20,
      borderBottomWidth: 1,
      borderBottomColor: couleurs.bordure,
    },
    texteElement: {
      flex: 1,
      fontSize: 15,
      fontWeight: '600',
      color: couleurs.texte,
      marginLeft: 15,
    },
    piedMenu: {
      marginTop: 'auto',
      padding: 20,
      borderTopWidth: 1,
      borderTopColor: couleurs.bordure,
    },
    version: {
      color: couleurs.texteSecondaire,
      fontSize: 12,
      textAlign: 'center',
    },
  });

  return (
    <>
      <TouchableOpacity
        onPress={ouvrirMenu}
        style={styles.boutonMenu}
        activeOpacity={0.7}
      >
        <Ionicons name="menu" size={30} color={couleurs.bleu} />
      </TouchableOpacity>

      <Modal
        visible={visible}
        transparent
        animationType="fade"
        onRequestClose={fermerMenu}
      >
        <View style={styles.conteneurModal}>
          <Pressable
            style={styles.fondSombre}
            onPress={fermerMenu}
          />

          <View style={styles.menu}>
            <View style={styles.enteteMenu}>
              <View style={styles.logo}>
                <Ionicons
                  name="wallet"
                  size={30}
                  color="#FFFFFF"
                />
              </View>

              <View style={styles.informations}>
                <Text style={styles.nomApplication}>
                  MoneyTrack
                </Text>
                <Text style={styles.slogan}>
                  Gérez votre argent simplement.
                </Text>
              </View>

              <TouchableOpacity onPress={fermerMenu}>
                <Ionicons
                  name="close"
                  size={27}
                  color="#FFFFFF"
                />
              </TouchableOpacity>
            </View>

            <Text style={styles.titreSection}>
              MENU PRINCIPAL
            </Text>

            {elementsMenu.map((element) => (
              <TouchableOpacity
                key={element.page}
                style={styles.elementMenu}
                activeOpacity={0.7}
                onPress={() => {
                  fermerMenu();
                  ouvrirPage(element.page);
                }}
              >
                <Ionicons
                  name={element.icone}
                  size={23}
                  color={couleurs.bleu}
                />

                <Text style={styles.texteElement}>
                  {element.titre}
                </Text>

                <Ionicons
                  name="chevron-forward"
                  size={19}
                  color={couleurs.texteSecondaire}
                />
              </TouchableOpacity>
            ))}

            <View style={styles.piedMenu}>
              <Text style={styles.version}>
                MoneyTrack · Version 1.0
              </Text>
            </View>
          </View>
        </View>
      </Modal>
    </>
  );
}
