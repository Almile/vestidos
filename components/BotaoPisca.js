import React, { useEffect, useRef } from 'react';
import { Animated, TouchableOpacity, Text, StyleSheet } from 'react-native';

export default function BotaoPisca() {
  const opacity = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(opacity, {
          toValue: 0,
          duration: 500,
          useNativeDriver: false, // Expo não suporta nativo, então usamos false
        }),
        Animated.timing(opacity, {
          toValue: 1,
          duration: 500,
          useNativeDriver: false,
        }),
      ])
    ).start();
  }, [opacity]);

  return (
    <Animated.View style={[styles.botao, { opacity }]}>
      <TouchableOpacity>
        <Text style={styles.texto}>Save the date</Text>
      </TouchableOpacity>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  botao: {
    backgroundColor: '#BF4646',
    height: 40,
    padding: 20,
    margin: 10,
    borderRadius: 5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  texto: {
    color: '#fff',
    fontWeight: 'bold',
  },
});
