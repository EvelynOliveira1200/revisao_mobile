import React from 'react';
import { SafeAreaView, ImageBackground, Text, StyleSheet, StatusBar } from 'react-native';

export default function App() {
  return (
    <SafeAreaView style={styles.container}>
      <ImageBackground
        source={require('./assets/background.png')}
        style={styles.background}
        imageStyle={styles.image}
      >
        <Text style={styles.title}>💡 Conteúdo do Dia</Text>
      </ImageBackground>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FDE8E9',
    paddingTop: StatusBar.currentHeight || 20,
  },
  background: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  image: {
    borderRadius: 24,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    backgroundColor: 'rgba(247, 148, 137, 0.8)',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 16,
    overflow: 'hidden',
  },
});
