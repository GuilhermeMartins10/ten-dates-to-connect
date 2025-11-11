import { useFonts } from 'expo-font'
import React, { useEffect, useRef } from 'react'
import {
  AccessibilityRole,
  ActivityIndicator,
  Animated,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native'

// Try to support both expo-router and react-navigation consumers
let useRouter: any = null
try {
  // eslint-disable-next-line @typescript-eslint/no-var-requires
  useRouter = require('expo-router').useRouter
} catch (e) {
  useRouter = null
}

type Props = {
  navigation?: any // placeholder navigation prop; replace with proper typing from react-navigation in your app
}

const COLORS = {
  background: '#ef4846', // vibrant red
  lavender: '#FFFFFF', // buttons and accents (now white)
  petrol: '#FFFFFF', // main text (now white)
  white: '#FFFFFF',
}

function AnimatedButton({
  children,
  onPress,
  variant = 'primary',
  accessibilityLabel,
}: {
  children: React.ReactNode
  onPress: () => void
  variant?: 'primary' | 'secondary'
  accessibilityLabel?: string
}) {
  const scale = useRef(new Animated.Value(1)).current

  const handlePressIn = () => {
    Animated.spring(scale, { toValue: 0.95, useNativeDriver: true }).start()
  }

  const handlePressOut = () => {
    Animated.spring(scale, { toValue: 1, useNativeDriver: true }).start()
  }

  const isPrimary = variant === 'primary'

  return (
    <Pressable
      onPress={onPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      accessibilityRole={("button") as AccessibilityRole}
      accessibilityLabel={accessibilityLabel}
      style={{ marginVertical: 12 }}
    >
      <Animated.View
        style={[
          styles.buttonContainer,
          isPrimary ? styles.primaryButton : styles.secondaryButton,
          { transform: [{ scale }] },
        ]}
      >
        <Text style={[styles.buttonText, isPrimary ? styles.primaryText : styles.secondaryText]}>
          {children}
        </Text>
      </Animated.View>
    </Pressable>
  )
}

export default function HomeScreen({ navigation }: Props) {
  const router = useRouter ? useRouter() : null
  // Try to load the fonts. If you want to use local font files, put them in assets/fonts and
  // update the require paths below.
  const [fontsLoaded] = useFonts({
    // These require paths assume you will add the files to assets/fonts
    // 'Poppins-Bold': require('../assets/fonts/Poppins-Bold.ttf'),
    // 'OpenSans-Regular': require('../assets/fonts/OpenSans-Regular.ttf'),
  })

  // Fade-in animation
  const opacity = useRef(new Animated.Value(0)).current
  useEffect(() => {
    Animated.timing(opacity, { toValue: 1, duration: 500, useNativeDriver: true }).start()
  }, [opacity])

  // If you want the stack header hidden for this screen and you have react-navigation,
  // you can request it here. If your navigator sets it globally, this is optional.
  useEffect(() => {
    if (navigation?.setOptions) navigation.setOptions({ headerShown: false })
  }, [navigation])

  if (!fontsLoaded) {
    // keep a minimal loader while fonts (if any) are loaded
    return (
      <View style={[styles.container, { backgroundColor: COLORS.background }]}> 
        <ActivityIndicator size="large" color={COLORS.lavender} />
      </View>
    )
  }

  return (
    <Animated.View style={[styles.container, { backgroundColor: COLORS.background, opacity }]}> 
      <View style={styles.content}>
        <Text style={styles.title}>10 Dates para se Conectar</Text>
        <Text style={styles.subtitle}>
          Um jogo de perguntas para casais que querem se conectar mais profundamente.
        </Text>

        <View style={{ marginTop: 32, width: '100%', alignItems: 'center' }}>
            <AnimatedButton
              onPress={() => {
                // prefer expo-router if available, otherwise fallback to react-navigation
                if (router && typeof router.push === 'function') return router.push('/categories')
                return navigation?.navigate?.('Categories')
              }}
              variant="primary"
              accessibilityLabel="Começar o Jogo"
            >
              Começar o Jogo
            </AnimatedButton>

          <AnimatedButton
            onPress={() => {
              // prefer expo-router if available, otherwise fallback to react-navigation
              if (router && typeof router.push === 'function') return router.push('/how-to-play-screen')
              return navigation?.navigate?.('HowToPlay')
            }}
            variant="secondary"
            accessibilityLabel="Como Jogar"
          >
            Como Jogar
          </AnimatedButton>
        </View>
      </View>
    </Animated.View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  content: {
    width: '100%',
    maxWidth: 720,
    alignItems: 'center',
  },
  title: {
    fontSize: 32,
    lineHeight: 40,
    color: COLORS.lavender,
    textAlign: 'center',
    marginBottom: 12,
    fontFamily: Platform.select({ ios: 'Poppins-Bold', android: 'Poppins-Bold', default: 'System' }) as any,
    fontWeight: '700',
  },
  subtitle: {
    fontSize: 16,
    color: COLORS.petrol,
    textAlign: 'center',
    fontFamily: Platform.select({ ios: 'OpenSans-Regular', android: 'OpenSans-Regular', default: 'System' }) as any,
    paddingHorizontal: 6,
    lineHeight: 24,
  },
  buttonContainer: {
    minWidth: 280,
    minHeight: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 16,
    paddingHorizontal: 32,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 6,
  },
  primaryButton: {
    backgroundColor: '#FFFFFF',
  },
  secondaryButton: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  buttonText: {
    fontSize: 18,
    fontWeight: '600',
    fontFamily: Platform.select({ ios: 'OpenSans-Regular', android: 'OpenSans-Regular', default: 'System' }) as any,
  },
  primaryText: {
    color: '#ef4846',
  },
  secondaryText: {
    color: '#FFFFFF',
  },
})
