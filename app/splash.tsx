/*import React, { useEffect } from 'react';
import { Dimensions, Image, StyleSheet, View } from 'react-native';
import { useRouter } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';

const { width, height } = Dimensions.get('window');

export default function Splash() {
  const router = useRouter();

  useEffect(() => {
    const prepare = async () => {
      // Keep native splash visible
      await new Promise(resolve => setTimeout(resolve, 2000));

      // Hide native splash
      await SplashScreen.hideAsync();

      // Navigate
      router.replace('/');
    };

    prepare();
  }, []);

  return (
    <View style={styles.container}>
      <Image
        source={require('@/assets/images/intimate_fashions.jpg')}
        style={styles.image}
        resizeMode="contain"
      />
    </View>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
    justifyContent: 'center',
    alignItems: 'center',
  },
  image: {
    width: width * 0.8, // Adjust size as needed
    height: height * 0.8,
    resizeMode: 'contain',
  },
});*/