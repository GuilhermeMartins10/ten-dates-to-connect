import { NavigationProp, ParamListBase } from '@react-navigation/native';
import React, { useEffect, useRef, useState } from 'react';
import {
  Animated,
  Dimensions,
  ScrollView,
  StyleSheet,
  Text,
  View
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
// Try to support both expo-router and react-navigation consumers
let useRouter: any = null;
try {
  // eslint-disable-next-line @typescript-eslint/no-var-requires
  useRouter = require('expo-router').useRouter;
} catch (e) {
  useRouter = null;
}

type Props = { navigation?: NavigationProp<ParamListBase> };

const HowToPlayScreen: React.FC<Props> = ({ navigation }) => {
  const router = useRouter ? useRouter() : null;
  const fade = useRef(new Animated.Value(0)).current;
  const scrollX = useRef(new Animated.Value(0)).current;
  const [currentIndex, setCurrentIndex] = useState(0);
  const carouselRef = useRef<ScrollView>(null);
  const { width } = Dimensions.get('window');

  useEffect(() => {
    Animated.timing(fade, {
      toValue: 1,
      duration: 450,
      useNativeDriver: true,
    }).start();
  }, [fade]);

  const goHome = () => {
    // prefer expo-router if available, otherwise try react-navigation
    if (router) {
      // try common expo-router targets: root or named file route
      try {
        if (typeof router.replace === 'function') router.replace('/');
        else if (typeof router.push === 'function') router.push('/');
        return;
      } catch (e) {
        // fallback to file route
        try {
          if (typeof router.push === 'function') router.push('/home-screen');
          return;
        } catch (err) {
          // ignore and continue to navigation fallback
        }
      }
    }

    if (navigation && typeof navigation.navigate === 'function') {
      // try several likely route names used in projects
      const possible = ['Home', 'home', 'HomeScreen', 'home-screen', 'Index', 'index']
      for (const name of possible) {
        try {
          navigation.navigate(name)
          return
        } catch (e) {
          // ignore and try next
        }
      }
      // As a last resort, try navigating back if possible
      if (typeof navigation.goBack === 'function') navigation.goBack()
    }
  };

  // Section data for carousel
  const sections = [
    {
      title: 'Olá, parabéns por embarcarem juntos nesta aventura que é o "10 Dates para se Conectar"!',
      body: 'Este não é apenas um jogo, mas uma jornada de descoberta. Cada carta que vocês seguram nas mãos é uma oportunidade única para que vocês possam mergulhar mais fundo no que faz o amor durar: a conexão entre pessoas.'
    },
    {
      title: 'Como Jogar',
      body: 'Escolham um tema para o encontro.\nPodem selecionar um tema que precise de atenção ou deixar na mão do destino: escolhendo uma carta de cada cor.',
      bodyBold: true,
      boldPart: 'Escolham um tema para o encontro.'
    },
    {
      title: 'Onde Jogar',
      body: 'Faça de cada partida um date especial.\nNão importa o lugar, a única regra é garantir que nada vai tirar o foco de vocês do que realmente importa: um ao outro.',
      bodyBold: true,
      boldPart: 'Faça de cada partida um date especial.'
    },
    {
      title: 'Durante o Jogo',
      body: 'Com as cartas em mãos, deixem que as palavras guiem o diálogo.\nUma pessoa pode ler a pergunta em voz alta e, então, ambos compartilham suas perspectivas. É uma troca, por isso, na conversa, se dêem espaço para que cada um explore seus pensamentos e emoções. Quem ganha aqui é a profundidade da conexão.',
      bodyBold: true,
      boldPart: 'Com as cartas em mãos, deixem que as palavras guiem o diálogo.'
    },
    {
      title: 'Rodada Final',
      body: 'No final do date, compartilhem abertamente como se sentiram.\nO que descobriram um sobre o outro? Como se sentem agora? Aproveitem esta oportunidade para se reconhecerem e se amarem. Esse jogo é o começo de uma partida que não termina quando o jogo acaba.',
      bodyBold: true,
      boldPart: 'No final do date, compartilhem abertamente como se sentiram.'
    },
  ];

  const handleScroll = Animated.event(
    [{ nativeEvent: { contentOffset: { x: scrollX } } }],
    {
      useNativeDriver: false,
      listener: (event: any) => {
        const newIndex = Math.round(event.nativeEvent.contentOffset.x / width);
        setCurrentIndex(newIndex);
      },
    }
  );

  const goToPrevious = () => {
    if (currentIndex > 0) {
      carouselRef.current?.scrollTo({
        x: (currentIndex - 1) * width,
        animated: true,
      });
    }
  };

  const goToNext = () => {
    if (currentIndex < sections.length - 1) {
      carouselRef.current?.scrollTo({
        x: (currentIndex + 1) * width,
        animated: true,
      });
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <Animated.View style={[styles.container, { opacity: fade }]}> 
        {/* Carousel */}
        <ScrollView
          ref={carouselRef}
          horizontal
          pagingEnabled
          scrollEventThrottle={16}
          onScroll={handleScroll}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.carouselContainer}
          accessibilityLabel="Carousel com seções do jogo"
        >
          {sections.map((section, idx) => (
            <View key={section.title} style={[styles.slide, { width }]}>
              <View style={styles.card}>
                <Text style={styles.cardTitle} accessibilityRole="header">{section.title}</Text>
                <ScrollView showsVerticalScrollIndicator={false}>
                  {section.boldPart ? (
                    <Text>
                      <Text style={styles.cardBoldPart}>{section.boldPart}</Text>
                      <Text style={styles.cardBody}>
                        {'\n'}{section.body.replace(section.boldPart + '\n', '')}
                      </Text>
                    </Text>
                  ) : (
                    <Text style={styles.cardBody}>{section.body}</Text>
                  )}
                </ScrollView>
              </View>
            </View>
          ))}
        </ScrollView>

        {/* Indicators and Navigation */}
        <View style={styles.indicatorContainer}>
          <View style={styles.indicators}>
            {sections.map((_, idx) => (
              <View
                key={idx}
                style={[
                  styles.dot,
                  idx === currentIndex && styles.activeDot,
                ]}
              />
            ))}
          </View>
          <Text style={styles.pageCounter}>
            <Text style={styles.pageNumber}>{currentIndex + 1}</Text>
            <Text style={styles.pageDivider}> / </Text>
            <Text style={styles.pageTotal}>{sections.length}</Text>
          </Text>
        </View>

        {/* Back to Home Button */}
      </Animated.View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    justifyContent: 'space-between',
  },
  carouselContainer: {
    flexGrow: 1,
  },
  slide: {
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  card: {
    flex: 1,
    backgroundColor: '#F7FBFC',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E0E7EA',
    padding: 32,
    shadowColor: '#04414D',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
    justifyContent: 'flex-start',
  },
  cardTitle: {
    fontSize: 24,
    color: '#04414D',
    fontFamily: 'Poppins_700Bold', // Título das seções: Poppins Bold
    marginBottom: 20,
    letterSpacing: 0.3,
    textAlign: 'left',
    lineHeight: 32,
  },
  cardBoldPart: {
    fontSize: 19,
    color: '#04414D',
    fontFamily: 'Montserrat_700Bold', // Destaque: Montserrat Bold
    marginBottom: 12,
    lineHeight: 28,
    letterSpacing: 0.2,
  },
  cardBody: {
    fontSize: 18,
    lineHeight: 28,
    color: '#04414D',
    fontFamily: 'Lato_400Regular', // Texto corrido: Lato Regular (limpo e acolhedor)
    marginTop: 8,
  },
  indicatorContainer: {
    alignItems: 'center',
    paddingVertical: 16,
    gap: 12,
  },
  indicators: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 8,
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#D0D8DC',
  },
  activeDot: {
    backgroundColor: '#04414D',
    width: 28,
  },
  pageCounter: {
    flexDirection: 'row',
    alignItems: 'center',
    fontSize: 18,
    color: '#04414D',
    fontFamily: 'Lato_400Regular',
    marginTop: 6,
  },
  pageNumber: {
    fontFamily: 'Raleway_700Bold', // Números: Raleway Bold
    fontSize: 20,
    color: '#04414D',
  },
  pageDivider: {
    fontFamily: 'Lato_400Regular',
    fontSize: 18,
    color: '#04414D',
  },
  pageTotal: {
    fontFamily: 'Nunito_700Bold', // Total: Nunito Bold
    fontSize: 20,
    color: '#04414D',
  },
});

export default HowToPlayScreen;
