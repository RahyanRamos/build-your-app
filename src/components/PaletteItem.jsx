// src\components\PaletteItem.jsx
import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

export function PaletteItem({ item, onAdd }) {
  return (
    <Pressable
      style={({ pressed }) => [
        styles.container,
        pressed && styles.containerPressed,
      ]}
      onPress={() => onAdd(item.type)}
    >
      <View style={styles.iconBubble}>
        <Text style={styles.iconText}>{item.icon}</Text>
      </View>
      <Text style={styles.label}>{item.label}</Text>
      <Text style={styles.description} numberOfLines={2}>
        {item.description}
      </Text>
      <Text style={styles.addHint}>Adicionar</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    width: 140,
    marginRight: 10,
    padding: 10,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#1F2937',
    backgroundColor: '#020617',
  },
  containerPressed: {
    opacity: 0.8,
  },
  iconBubble: {
    width: 36,
    height: 36,
    borderRadius: 999,
    backgroundColor: '#0F172A',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 6,
  },
  iconText: {
    color: '#E5E7EB',
    fontWeight: '700',
    fontSize: 12,
  },
  label: {
    color: '#F9FAFB',
    fontWeight: '700',
    fontSize: 14,
    marginBottom: 4,
  },
  description: {
    color: '#9CA3AF',
    fontSize: 11,
    marginBottom: 6,
  },
  addHint: {
    color: '#22C55E',
    fontSize: 11,
    fontWeight: '600',
  },
});