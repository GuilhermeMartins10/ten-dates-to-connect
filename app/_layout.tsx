
import { useColorScheme } from '@/hooks/use-color-scheme';
import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';

import { DancingScript_700Bold, useFonts as useDancingScript } from '@expo-google-fonts/dancing-script';
import { Lato_400Regular, useFonts as useLato } from '@expo-google-fonts/lato';
import { Montserrat_700Bold, useFonts as useMontserrat } from '@expo-google-fonts/montserrat';
import { Nunito_700Bold, useFonts as useNunito } from '@expo-google-fonts/nunito';
import { OpenSans_400Regular, useFonts as useOpenSans } from '@expo-google-fonts/open-sans';
import { Pacifico_400Regular, useFonts as usePacifico } from '@expo-google-fonts/pacifico';
import { Poppins_700Bold, useFonts as usePoppins } from '@expo-google-fonts/poppins';
import { Raleway_700Bold, useFonts as useRaleway } from '@expo-google-fonts/raleway';
import { ActivityIndicator, View } from 'react-native';

export const unstable_settings = {
  anchor: '(tabs)',
};

export default function RootLayout() {
  const colorScheme = useColorScheme();

  // Carregar todas as fontes necessárias
  const [poppinsLoaded] = usePoppins({ 
    Poppins_700Bold 
  });
  const [montserratLoaded] = useMontserrat({ 
    Montserrat_700Bold 
  });
  const [openSansLoaded] = useOpenSans({ 
    OpenSans_400Regular 
  });
  const [ralewayLoaded] = useRaleway({ 
    Raleway_700Bold 
  });
  const [nunitoLoaded] = useNunito({ 
    Nunito_700Bold 
  });
  const [pacificoLoaded] = usePacifico({ 
    Pacifico_400Regular 
  });
  const [dancingScriptLoaded] = useDancingScript({ 
    DancingScript_700Bold 
  });
  const [latoLoaded] = useLato({ 
    Lato_400Regular
  });

  const fontsLoaded = poppinsLoaded && montserratLoaded && openSansLoaded && ralewayLoaded && nunitoLoaded && pacificoLoaded && dancingScriptLoaded && latoLoaded;

  if (!fontsLoaded) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#fff' }}>
        <ActivityIndicator size="large" color="#04414D" />
      </View>
    );
  }

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen 
          name="how-to-play-screen" 
          options={{ 
            title: 'Como Jogar — 10 Dates para se Conectar',
            headerTitleStyle: {
              fontFamily: 'Poppins_700Bold',
              fontSize: 18,
            }
          }} 
        />
        <Stack.Screen name="modal" options={{ presentation: 'modal', title: 'Modal' }} />
      </Stack>
      <StatusBar style="auto" />
    </ThemeProvider>
  );
}
