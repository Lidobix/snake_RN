import {
  DarkTheme,
  DefaultTheme,
  ThemeProvider,
} from '@react-navigation/native';
// import { Stack } from 'expo-router';
// import { StatusBar } from 'expo-status-bar';
// import 'react-native-reanimated';

import { useColorScheme } from '@/hooks/use-color-scheme';

// export const unstable_settings = {
//   anchor: '(tabs)',
// };

// export default function RootLayout() {
//   const colorScheme = useColorScheme();

//   return (
//     <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
//       <Stack>
//         {/* <Stack.Screen name="(tabs)" options={{ headerShown: false }} /> */}
//         <Stack.Screen name="home" options={{ title: 'Home' }} />
//       </Stack>
//       <StatusBar style="auto" />
//     </ThemeProvider>
//   );
// }
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

export default function RootLayout() {
  const colorScheme = useColorScheme();
  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      {/* Le composant Stack est notre navigateur principal.
        Toutes les routes (index.js, about.js, user/[id].js, etc.) 
        définies dans le dossier 'app/' seront affichées dans cette pile.
      */}
      <Stack
        // Options globales pour l'en-tête
        screenOptions={{
          headerStyle: {
            backgroundColor: '#f4511e', // Couleur de fond de la barre
          },
          headerTintColor: '#fff', // Couleur du texte (titre et boutons)
          headerTitleStyle: {
            fontWeight: 'bold',
          },
        }}
      >
        {/* 1. Options spécifiques pour la route d'accueil (app/index.js)
             Le nom 'index' correspond au nom de fichier.
        */}
        <Stack.Screen
          name="index"
          options={{
            title: 'Bienvenue',
          }}
        />

        {/* 2. Options spécifiques pour la route /about (app/about.js)
         */}
        <Stack.Screen
          name="about"
          options={{
            title: 'À Propos de Nous',
            // Exemple : Masquer la flèche de retour sur cet écran (non recommandé habituellement)
            // headerLeft: () => null,
          }}
        />

        {/* 3. Masquer la route dynamique de l'en-tête par défaut
         */}
        {/* <Stack.Screen
          name="user/[id]"
          options={{
            title: "Détails de l'utilisateur",
            headerShown: true, // S'assurer que l'en-tête est visible
          }}
        /> */}

        {/* Il est souvent utile de définir la route 404/not found 
          (voir _not-found.js) ici si vous en avez une.
        */}
      </Stack>
      <StatusBar style="light" />
    </ThemeProvider>
  );
}
