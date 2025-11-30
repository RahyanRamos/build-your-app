// src\screens\HomeScreen.jsx
import React from 'react';
import {SafeAreaView, StyleSheet, Text, View, Pressable} from 'react-native';
import { useNavigation } from '@react-navigation/native';

export function HomeScreen() {
  const navigation = useNavigation();

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.badge}>Mini App Didático</Text>
          <Text style={styles.title}>Build Your First App</Text>
          <Text style={styles.subtitle}>
            Monte um mini aplicativo dentro deste app. Escolha componentes,
            configure texto, cores e ações e veja o JSX gerado em tempo real.
          </Text>
        </View>

        <View style={styles.buttonsContainer}>
          <Pressable
            style={({ pressed }) => [
              styles.primaryButton,
              pressed && styles.buttonPressed,
            ]}
            onPress={() => navigation.navigate('Builder')}
          >
            <Text style={styles.primaryButtonText}>Ir para o construtor</Text>
          </Pressable>

          <Pressable
            style={({ pressed }) => [
              styles.secondaryButton,
              pressed && styles.buttonPressed,
            ]}
            onPress={() => navigation.navigate('Components')}
          >
            <Text style={styles.secondaryButtonText}>
              Ver componentes disponíveis
            </Text>
          </Pressable>
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerText}>
            Na apresentação, você pode mostrar como o estado complexo
            (useReducer) controla a lista de componentes, como o preview
            executa botões reais e como o JSX é gerado a partir do estado.
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#020617',
  },
  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingVertical: 24,
  },
  header: {
    marginBottom: 32,
  },
  badge: {
    alignSelf: 'flex-start',
    backgroundColor: '#1D4ED8',
    color: '#E5E7EB',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    fontSize: 11,
    fontWeight: '600',
    marginBottom: 12,
  },
  title: {
    fontSize: 26,
    fontWeight: '800',
    color: '#F9FAFB',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 14,
    color: '#9CA3AF',
    lineHeight: 20,
  },
  buttonsContainer: {
    gap: 12,
  },
  primaryButton: {
    backgroundColor: '#22C55E',
    paddingVertical: 14,
    borderRadius: 999,
    alignItems: 'center',
  },
  primaryButtonText: {
    color: '#022C22',
    fontWeight: '700',
    fontSize: 15,
  },
  secondaryButton: {
    borderColor: '#4B5563',
    borderWidth: 1,
    paddingVertical: 12,
    borderRadius: 999,
    alignItems: 'center',
  },
  secondaryButtonText: {
    color: '#E5E7EB',
    fontWeight: '600',
    fontSize: 14,
  },
  buttonPressed: {
    opacity: 0.8,
  },
  footer: {
    marginTop: 'auto',
  },
  footerText: {
    fontSize: 11,
    color: '#6B7280',
  },
});