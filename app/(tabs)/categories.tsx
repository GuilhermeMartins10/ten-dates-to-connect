import { Poppins_400Regular, Poppins_600SemiBold, useFonts } from '@expo-google-fonts/poppins';
import { useRouter } from 'expo-router';
import React, { JSX, useEffect, useRef } from 'react';
import {
  Animated,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// Dados das categorias
const categories = [
  { id: 1, name: 'Sobre você e sobre mim', color: '#F48FB1', icon: '💕' },
  { id: 2, name: 'Metas, sonhos e futuro', color: '#81D4FA', icon: '✨' },
  { id: 3, name: 'Sexo e intimidade', color: '#CE93D8', icon: '🔥' },
  { id: 4, name: 'Trabalho e dinheiro', color: '#90A4AE', icon: '💼' },
  { id: 5, name: 'Comunicação e solução de conflitos', color: '#FFD54F', icon: '💬' },
  { id: 6, name: 'Tempo de qualidade, limites e compatibilidade', color: '#A5D6A7', icon: '🌿' },
  { id: 7, name: 'Saúde e estilo de vida', color: '#4DB6AC', icon: '💪' },
  { id: 8, name: 'Respeito e compromisso', color: '#FFAB91', icon: '🤝' },
  { id: 9, name: 'Date surpresa', color: '#BA68C8', icon: '🎁' },
  { id: 10, name: 'Nossa história', color: '#7986CB', icon: '📖' },
];

const CARD_FADE_DURATION = 350;
const CARD_STAGGER_DELAY = 50;
const CARD_PRESS_SCALE = 0.95;
const CARD_PRESS_DURATION = 200;
const CARD_HEIGHT = 140;
const CARD_RADIUS = 16;
const CARD_ELEVATION = 3;
const CARD_ICON_SIZE = 32;
const CARD_TEXT_SIZE = 14;
const TITLE_TEXT_SIZE = 24;
const GRID_SPACING = 12;
const GRID_COLUMNS = 2;
const HORIZONTAL_PADDING = 16;

// Tipagem do card
interface Category {
  id: number;
  name: string;
  color: string;
  icon: string;
}

const CategoriesScreen: React.FC = () => {
  const router = useRouter();
  const [fontsLoaded] = useFonts({
    Poppins_600SemiBold,
    Poppins_400Regular,
  });

  // Animations: fade-in for each card
  const fadeAnimRefs = useRef<Animated.Value[]>(
    categories.map(() => new Animated.Value(0))
  );

  // Animations: scale for press
  const scaleAnimRefs = useRef<Animated.Value[]>(
    categories.map(() => new Animated.Value(1))
  );

  // Fade-in staggered animation on mount
  useEffect(() => {
    const animations = categories.map((_, idx) =>
      Animated.timing(fadeAnimRefs.current[idx], {
        toValue: 1,
        duration: CARD_FADE_DURATION,
        delay: idx * CARD_STAGGER_DELAY,
        useNativeDriver: true,
      })
    );
    Animated.stagger(CARD_STAGGER_DELAY, animations).start();
  }, []);

  // Navegação ao pressionar card
  const handlePress = (category: Category, idx: number) => {
    // Press scale animation
    Animated.sequence([
      Animated.timing(scaleAnimRefs.current[idx], {
        toValue: CARD_PRESS_SCALE,
        duration: CARD_PRESS_DURATION / 2,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnimRefs.current[idx], {
        toValue: 1,
        duration: CARD_PRESS_DURATION / 2,
        useNativeDriver: true,
      }),
    ]).start(() => {
      router.push({
        pathname: '/questions',
        params: {
          category: category.name,
          color: category.color,
          icon: category.icon,
        },
      });
    });
  };

  // Grid: 2 columns
  const renderGrid = () => {
    const rows: JSX.Element[] = [];
    for (let i = 0; i < categories.length; i += GRID_COLUMNS) {
      const rowItems = categories.slice(i, i + GRID_COLUMNS);
      rows.push(
        <View key={`row-${i}`} style={styles.row}>
          {rowItems.map((cat, idx) => {
            const globalIdx = i + idx;
            return (
              <Animated.View
                key={cat.id}
                style={[
                  styles.card,
                  {
                    backgroundColor: cat.color,
                    opacity: fadeAnimRefs.current[globalIdx],
                    transform: [{ scale: scaleAnimRefs.current[globalIdx] }],
                  },
                ]}
                accessible
                accessibilityLabel={cat.name}
                accessibilityRole="button"
              >
                <TouchableOpacity
                  activeOpacity={0.85}
                  style={styles.cardTouchable}
                  onPress={() => handlePress(cat, globalIdx)}
                  accessibilityLabel={cat.name}
                  accessibilityRole="button"
                >
                  <Text style={styles.cardIcon}>{cat.icon}</Text>
                  <Text style={styles.cardText}>{cat.name}</Text>
                </TouchableOpacity>
              </Animated.View>
            );
          })}
        </View>
      );
    }
    return rows;
  };

  if (!fontsLoaded) {
    // Pode exibir um splash ou loader
    return <View style={styles.loader} />;
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.title} accessibilityRole="header">
          Escolham um tema para o date 💞
        </Text>
        <View style={styles.grid}>{renderGrid()}</View>
      </ScrollView>
    </SafeAreaView>
  );
};

// Estilos
const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FADADD', // Fundo base
  },
  scrollContent: {
    paddingHorizontal: HORIZONTAL_PADDING,
    paddingTop: 24,
    paddingBottom: 32,
  },
  title: {
    fontFamily: 'Poppins_600SemiBold',
    fontSize: TITLE_TEXT_SIZE,
    color: '#37474F',
    textAlign: 'center',
    marginBottom: 20,
    letterSpacing: 0.5,
  },
  grid: {
    flexDirection: 'column',
    gap: GRID_SPACING,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: GRID_SPACING,
  },
  card: {
    flex: 1,
    height: CARD_HEIGHT,
    borderRadius: CARD_RADIUS,
    marginHorizontal: 4,
    marginVertical: 2,
    shadowColor: '#E0E0E0',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.18,
    shadowRadius: 4,
    elevation: CARD_ELEVATION,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cardTouchable: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
    height: '100%',
    borderRadius: CARD_RADIUS,
    padding: 12,
  },
  cardIcon: {
    fontSize: CARD_ICON_SIZE,
    marginBottom: 10,
    textAlign: 'center',
  },
  cardText: {
    fontFamily: 'Poppins_600SemiBold',
    fontSize: CARD_TEXT_SIZE,
    color: '#FFFFFF',
    textAlign: 'center',
    letterSpacing: 0.2,
  },
  loader: {
    flex: 1,
    backgroundColor: '#FADADD',
  },
});

export default CategoriesScreen;
