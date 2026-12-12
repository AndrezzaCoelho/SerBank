import React from "react";
import { ScrollView, View, Text, Image } from "react-native";
import LogoHeader from "../../components/LogoHeader";
import FeatureCard from "../../components/FeatureCard/FeatureCard";
import SignupForm from "../../components/SingupForm/SingupForm";
import Footer from "../../components/Footer/Footer";
import BackButton from "../../components/BackButton";
import { styles } from "./style";

export default function CadastroScreen() {
  return (
    <ScrollView style={styles.container}>
      {/* Cabeçalho */}
      <View style={{marginTop: 40}}>
        <BackButton fallbackRoute="Login" />
      </View>
      <LogoHeader
        title="Serviços bancários feitos para a Geração Z"
        subtitle="Comece sua jornada financeira cedo com o SerBank"
      />

      {/* Descrição */}
      <View style={styles.descriptionContainer}>
        <Text style={styles.title}>Serviços bancários feitos para a Geração Z</Text>
        <Text style={styles.subtitle}>
          Comece sua jornada financeira cedo com o SerBank
        </Text>
      </View>

      {/* Imagem */}
      <View style={styles.imageContainer}>
        <Image
          source={require("../../../assets/illustration.png")} // Ensure this path is correct
          style={styles.image}
        />
      </View>

      {/* Recursos */}
      <FeatureCard
        title="Seguro e Protegido"
        description="Conta controlada pelos pais com notificações em tempo real"
        icon="shield"
      />
      <FeatureCard
        title="Fácil de Usar"
        description="Interface moderna projetada para usuários jovens"
        icon="smile"
      />

      {/* Formulário de Cadastro */}
      <SignupForm />

      {/* Rodapé */}
      <Footer />
    </ScrollView>
  );
}