// src\screens\ComponentsScreen.jsx
import React, { useMemo } from 'react';
import {SafeAreaView, StyleSheet, Text, View, FlatList, Pressable} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { componentLibrary } from '../data/componentLibrary';

export function ComponentsScreen() {
  const navigation = useNavigation();

  const sorted = useMemo(
    () => [...componentLibrary].sort((a, b) => a.label.localeCompare(b.label)),
    []
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.title}>Componentes disponíveis</Text>
          <Text style={styles.subtitle}>
            Estes são os “blocos” que o usuário pode combinar no construtor:
            Texto, Botão, Imagem, Input e Card. Cada um representa um conceito
            importante de interface em React Native.
          </Text>
        </View>

        <FlatList
          data={sorted}
          keyExtractor={(item) => item.type}
          contentContainerStyle={styles.listContent}
          renderItem={({ item }) => (
            <Pressable
              style={({ pressed }) => [
                styles.card,
                pressed && styles.cardPressed,
              ]}
              onPress={() => navigation.navigate('Builder')}
            >
              <View style={styles.iconBubble}>
                <Text style={styles.iconText}>{item.icon}</Text>
              </View>
              <View style={styles.cardTextArea}>
                <Text style={styles.cardTitle}>{item.label}</Text>
                <Text style={styles.cardDescription}>
                  {item.description}
                </Text>
                <Text style={styles.cardHint}>
                  Default: configurado aqui e ajustado depois no construtor.
                </Text>
              </View>
              <Text style={styles.cardLink}>Ir para o construtor →</Text>
            </Pressable>
          )}
        />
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
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  header: {
    marginBottom: 16,
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    color: '#F9FAFB',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 12,
    color: '#9CA3AF',
  },
  listContent: {
    paddingBottom: 16,
    gap: 10,
  },
  card: {
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#1F2937',
    padding: 10,
    backgroundColor: '#020617',
    flexDirection: 'row',
    alignItems: 'center',
  },
  cardPressed: {
    opacity: 0.8,
  },
  iconBubble: {
    width: 34,
    height: 34,
    borderRadius: 999,
    backgroundColor: '#0F172A',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  iconText: {
    color: '#E5E7EB',
    fontSize: 12,
    fontWeight: '700',
  },
  cardTextArea: {
    flex: 1,
  },
  cardTitle: {
    color: '#F9FAFB',
    fontWeight: '700',
    fontSize: 14,
    marginBottom: 2,
  },
  cardDescription: {
    color: '#9CA3AF',
    fontSize: 11,
    marginBottom: 4,
  },
  cardHint: {
    color: '#6B7280',
    fontSize: 10,
  },
  cardLink: {
    color: '#38BDF8',
    fontSize: 11,
    fontWeight: '600',
    marginLeft: 6,
  },
});