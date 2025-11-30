// src\components\PreviewElement.jsx
import React from 'react';
import {Alert, Image, Pressable, StyleSheet, Text, TextInput, View} from 'react-native';

export function PreviewElement({ element, dispatch }) {
  const { type, props } = element || {};

  if (!element) return null;

  const handleButtonPress = () => {
    if (props.actionType === 'increment') {
      dispatch({ type: 'INCREMENT_COUNTER' });
    } else {
      Alert.alert(
        'Botão do seu app',
        props.text || 'Você clicou no botão.'
      );
    }
  };

  let content = null;

  switch (type) {
    case 'text':
      content = (
        <Text
          style={[
            styles.text,
            {
              fontSize: props.fontSize || 18,
              color: props.color || '#E5E7EB',
              textAlign: props.align || 'center',
            },
          ]}
        >
          {props.text || 'Texto padrão'}
        </Text>
      );
      break;

    case 'button':
      content = (
        <Pressable
          style={({ pressed }) => [
            styles.button,
            { backgroundColor: props.color || '#2563EB' },
            pressed && styles.buttonPressed,
          ]}
          onPress={handleButtonPress}
        >
          <Text style={styles.buttonText}>
            {props.text || 'Clique aqui'}
          </Text>
        </Pressable>
      );
      break;

    case 'image':
      content = (
        <View style={styles.imageWrapper}>
          <Image
            source={{ uri: props.uri || 'https://placekitten.com/200/200' }}
            style={{
              width: props.width || 220,
              height: props.height || 140,
              borderRadius: props.borderRadius || 12,
            }}
            resizeMode="cover"
          />
        </View>
      );
      break;

    case 'input':
      content = (
        <View style={styles.inputWrapper}>
          <TextInput
            style={[
              styles.input,
              { width: props.width || '80%' },
            ]}
            placeholder={props.placeholder || 'Digite algo...'}
            placeholderTextColor="#6B7280"
            editable={false}
          />
        </View>
      );
      break;

    case 'card':
      content = (
        <View
          style={[
            styles.card,
            { backgroundColor: props.backgroundColor || '#111827' },
          ]}
        >
          <Text style={styles.cardTitle}>
            {props.title || 'Título do card'}
          </Text>
          <Text style={styles.cardBody}>
            {props.body ||
              'Este é um texto de exemplo dentro do card.'}
          </Text>
        </View>
      );
      break;

    default:
      content = (
        <Text style={styles.unknown}>
          Tipo não suportado: {String(type)}
        </Text>
      );
  }

  return <View style={styles.wrapper}>{content}</View>;
}

const styles = StyleSheet.create({
  wrapper: {
    width: '100%',
    marginVertical: 6,
    alignItems: 'center',
  },
  text: {
    paddingHorizontal: 8,
  },
  button: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 999,
  },
  buttonPressed: {
    opacity: 0.8,
  },
  buttonText: {
    color: '#F9FAFB',
    fontWeight: '700',
    fontSize: 14,
  },
  imageWrapper: {
    borderRadius: 14,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#1F2937',
  },
  inputWrapper: {
    alignItems: 'center',
  },
  input: {
    borderWidth: 1,
    borderColor: '#4B5563',
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 8,
    color: '#E5E7EB',
    backgroundColor: '#020617',
  },
  card: {
    width: '90%',
    borderRadius: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: '#1F2937',
  },
  cardTitle: {
    color: '#F9FAFB',
    fontWeight: '700',
    marginBottom: 4,
  },
  cardBody: {
    color: '#E5E7EB',
    fontSize: 12,
  },
  unknown: {
    color: '#F97316',
    fontSize: 12,
  },
});