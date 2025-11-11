import { Poppins_400Regular, Poppins_600SemiBold, useFonts } from '@expo-google-fonts/poppins';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useEffect, useRef, useState } from 'react';
import {
    Animated,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// Exemplo de perguntas por categoria
const QUESTIONS: Record<string, string[]> = {
  'Sobre você e sobre mim': [
    'Qual foi um momento marcante da sua infância?',
    'O que você mais admira em mim?',
    'Como você gosta de ser cuidado?',
  ],
  'Metas, sonhos e futuro': [
    'Qual seu maior sonho para o futuro?',
    'O que você gostaria de conquistar juntos?',
    'Como imagina nossa vida daqui a 5 anos?',
  ],
  'Sexo e intimidade': [
    'O que você mais gosta em nossos momentos íntimos?',
    'Como você gostaria que expressássemos mais carinho?',
    'Qual sua fantasia favorita?',
  ],
  'Trabalho e dinheiro': [
    'Como você se sente com nossas finanças?',
    'Qual seu objetivo profissional para o futuro?',
    'Como podemos trabalhar juntos para atingir nossas metas?',
  ],
  'Comunicação e solução de conflitos': [
    'Como podemos melhorar nossa comunicação?',
    'Qual é seu maior medo em nossas discussões?',
    'Como você gostaria que eu reagisse em conflitos?',
  ],
  'Tempo de qualidade, limites e compatibilidade': [
    'Como você gostaria de passar mais tempo de qualidade comigo?',
    'Quais são seus limites pessoais importantes?',
    'O que nos torna compatíveis?',
  ],
  'Saúde e estilo de vida': [
    'Como você cuida da sua saúde mental?',
    'Que hábitos saudáveis você gostaria de desenvolver juntos?',
    'Como podemos apoiar o bem-estar um do outro?',
  ],
  'Respeito e compromisso': [
    'O que significa respeito para você?',
    'Como você vê nosso compromisso evoluindo?',
    'O que faz você se sentir valorizado?',
  ],
  'Date surpresa': [
    'Qual seria seu date surpresa ideal?',
    'O que você mais aprecia quando planejamos surpresas?',
    'Para onde você gostaria de viajar comigo?',
  ],
  'Nossa história': [
    'Qual foi seu primeiro pensamento sobre mim?',
    'Qual momento juntos você nunca esquecerá?',
    'Como você gostaria que nossa história continuasse?',
  ],
};

const CARD_FADE_DURATION = 350;
const CARD_SLIDE_DURATION = 350;
const CARD_RADIUS = 16;
const CARD_ELEVATION = 3;
const CARD_HEIGHT = 220;
const CARD_PADDING = 24;
const CARD_ICON_SIZE = 32;
const CARD_TEXT_SIZE = 16;
const TITLE_TEXT_SIZE = 20;
const BUTTON_HEIGHT = 48;
const BUTTON_RADIUS = 12;
const BUTTON_TEXT_SIZE = 15;

interface SearchParams {
  category?: string;
  color?: string;
  icon?: string;
}

const QuestionsScreen: React.FC = () => {
  const router = useRouter();
  const params = useLocalSearchParams() as SearchParams;
  const { category, color, icon } = params;

  const [fontsLoaded] = useFonts({
    Poppins_600SemiBold,
    Poppins_400Regular,
  });

  // Perguntas da categoria selecionada
  const questions = (category && QUESTIONS[category]) || [
    'Nenhuma pergunta cadastrada para esta categoria ainda.',
  ];
  const [current, setCurrent] = useState(0);

  // Animações: fade + slide
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(40)).current;

  useEffect(() => {
    // Animar entrada do card
    fadeAnim.setValue(0);
    slideAnim.setValue(40);
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: CARD_FADE_DURATION,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: CARD_SLIDE_DURATION,
        useNativeDriver: true,
      }),
    ]).start();
  }, [current, fadeAnim, slideAnim]);

  // Avançar para próxima pergunta
  const handleNext = () => {
    if (current < questions.length - 1) {
      setCurrent(current + 1);
    } else {
      router.push('/final'); // Navega para tela final
    }
  };

  if (!fontsLoaded) {
    return <View style={styles.loader} />;
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <Animated.View
          style={[
            styles.card,
            {
              backgroundColor: color || '#FADADD',
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }],
            },
          ]}
          accessible
          accessibilityLabel={`Pergunta ${current + 1}`}
          accessibilityRole="text"
        >
          <Text style={styles.cardIcon}>{icon}</Text>
          <Text style={styles.cardTitle}>{category}</Text>
          <Text style={styles.cardQuestion}>{questions[current]}</Text>
        </Animated.View>
        <TouchableOpacity
          style={styles.button}
          activeOpacity={0.85}
          onPress={handleNext}
          accessibilityLabel={
            current < questions.length - 1 ? 'Próxima pergunta' : 'Finalizar date'
          }
          accessibilityRole="button"
        >
          <Text style={styles.buttonText}>
            {current < questions.length - 1 ? 'Próxima' : 'Finalizar'}
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FADADD', // Fundo base
  },
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  card: {
    width: '100%',
    minHeight: CARD_HEIGHT,
    borderRadius: CARD_RADIUS,
    padding: CARD_PADDING,
    shadowColor: '#E0E0E0',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.18,
    shadowRadius: 4,
    elevation: CARD_ELEVATION,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 32,
  },
  cardIcon: {
    fontSize: CARD_ICON_SIZE,
    marginBottom: 8,
    textAlign: 'center',
  },
  cardTitle: {
    fontFamily: 'Poppins_600SemiBold',
    fontSize: TITLE_TEXT_SIZE,
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 12,
    letterSpacing: 0.2,
  },
  cardQuestion: {
    fontFamily: 'Poppins_400Regular',
    fontSize: CARD_TEXT_SIZE,
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 4,
    letterSpacing: 0.1,
  },
  button: {
    height: BUTTON_HEIGHT,
    borderRadius: BUTTON_RADIUS,
    backgroundColor: '#B39DDB', // Roxo lavanda
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 32,
    alignSelf: 'center',
    shadowColor: '#E0E0E0',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.15,
    shadowRadius: 2,
    elevation: 2,
  },
  buttonText: {
    fontFamily: 'Poppins_600SemiBold',
    fontSize: BUTTON_TEXT_SIZE,
    color: '#FFFFFF',
    letterSpacing: 0.2,
  },
  loader: {
    flex: 1,
    backgroundColor: '#FADADD',
  },
});

export default QuestionsScreen;
