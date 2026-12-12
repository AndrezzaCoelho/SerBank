import React, { useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { styles } from './style'; //  caminho do arquivo de estilos
import { showAlert } from '../../utils/alert';

/// Componente NavigationBar
/// Barra de navegação inferior da Home. Cada ícone leva para uma tela que
/// já existe no app; os que ainda não têm tela mostram um aviso "Em breve".
const NavigationBar: React.FC = () => {
  const navigation = useNavigation<any>();
  const [activeTab, setActiveTab] = useState<string>("Inicio");

  const goTo = (tab: string, route: string) => {
    setActiveTab(tab);
    navigation.navigate(route);
  };

  const comingSoon = (feature: string) => {
    showAlert(
      "Em breve",
      `A área ${feature} ainda está em construção e chega numa próxima versão do SerBank.`
    );
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.tab}
        onPress={() => goTo("Inicio", "Home")}
      >
        <Ionicons // Ícone de casa
          name="home"
          size={24}
          color={activeTab === "Inicio" ? '#673AB7' : '#777'}
        />
        <Text
          style={[
            styles.tabText,
            { color: activeTab === "Inicio" ? '#673AB7' : '#777' },
          ]}
        >
          Início
        </Text>
      </TouchableOpacity>

      <TouchableOpacity // Botão de Status: abre o histórico/extrato
        style={styles.tab}
        onPress={() => goTo("Status", "Historico")}
      >
        <Ionicons // Ícone de gráfico de pizza
          name="pie-chart"
          size={24}
          color={activeTab === "Status" ? '#673AB7' : '#777'}
        />
        <Text
          style={[
            styles.tabText,
            { color: activeTab === "Status" ? '#673AB7' : '#777' },
          ]}
        >
          Status
        </Text>
      </TouchableOpacity>

      {/* Botão do meio (adicionar): abre a Área Pix para nova transferência */}
      <View style={styles.middleButtonContainer}>
        <TouchableOpacity
          style={styles.middleButton}
          onPress={() => navigation.navigate("Transition")}
          accessibilityLabel="Nova transferência Pix"
        >
          <View style={styles.middleButtonContent}>
            <Ionicons name="add" size={32} color="#424242" />
          </View>
        </TouchableOpacity>
      </View>

      <TouchableOpacity // Botão de Explorar: ainda não há tela própria
        style={styles.tab}
        onPress={() => comingSoon("Explorar")}
      >
        <Ionicons // Ícone de bússola
          name="compass"
          size={24}
          color={activeTab === "Explorar" ? '#673AB7' : '#777'}
        />
        <Text
          style={[
            styles.tabText,
            { color: activeTab === "Explorar" ? '#673AB7' : '#777' },
          ]}
        >
          Explorar
        </Text>
      </TouchableOpacity>

      <TouchableOpacity // Botão de Perfil: ainda não há tela própria
        style={styles.tab}
        onPress={() => comingSoon("Perfil")}
      >
        <Ionicons
          name="person"
          size={24}
          color={activeTab === "Perfil" ? '#673AB7' : '#777'}
        />
        <Text
          style={[
            styles.tabText,
            { color: activeTab === "Perfil" ? '#673AB7' : '#777' },
          ]}
        >
          Perfil
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default NavigationBar;
