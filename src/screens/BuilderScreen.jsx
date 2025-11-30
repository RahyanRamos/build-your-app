// src\screens\BuilderScreen.jsx
import React, { useMemo, useReducer, useState } from 'react';
import {SafeAreaView, StyleSheet, Text, View, ScrollView, FlatList, Pressable, TextInput} from 'react-native';
import { componentLibrary } from '../data/componentLibrary';
import { PreviewElement } from '../components/PreviewElement';
import { PaletteItem } from '../components/PaletteItem';

const initialState = {
  components: [],
  nextId: 1,
  counter: 0,
};

function builderReducer(state, action) {
  switch (action.type) {
    case 'ADD_COMPONENT': {
      return {
        ...state,
        components: [...state.components, action.payload.element],
        nextId: state.nextId + 1,
      };
    }
    case 'UPDATE_COMPONENT': {
      const { id, updates } = action.payload;
      const updated = state.components.map((el) =>
        el.id === id
          ? { ...el, props: { ...el.props, ...updates } }
          : el
      );
      return { ...state, components: updated };
    }
    case 'REMOVE_COMPONENT': {
      const { id } = action.payload;
      return {
        ...state,
        components: state.components.filter((el) => el.id !== id),
      };
    }
    case 'RESET': {
      return initialState;
    }
    case 'INCREMENT_COUNTER': {
      return { ...state, counter: state.counter + 1 };
    }
    default:
      return state;
  }
}

function renderComponentCode(element, usesCounter) {
  const { type, props } = element;
  const indent = '      ';

  switch (type) {
    case 'text':
      return (
        `${indent}<Text style={{ fontSize: ${props.fontSize || 18}, ` +
        `color: '${props.color || '#111827'}', textAlign: '${props.align || 'center'}' }}>` +
        `${props.text || 'Texto padrão'}</Text>`
      );
    case 'button': {
      let onPressCode = "alert('Você clicou no botão')";
      if (props.actionType === 'increment' && usesCounter) {
        onPressCode = 'setCount(count + 1)';
      }
      return (
        `${indent}<Button ` +
        `title="${props.text || 'Clique aqui'}" ` +
        `onPress={() => ${onPressCode}} />`
      );
    }
    case 'image':
      return (
        `${indent}<Image ` +
        `source={{ uri: '${props.uri || 'https://placekitten.com/200/200'}' }} ` +
        `style={{ width: ${props.width || 220}, height: ${props.height || 140}, borderRadius: ${props.borderRadius || 12} }} />`
      );
    case 'input':
      return (
        `${indent}<TextInput ` +
        `placeholder="${props.placeholder || 'Digite algo...'}" ` +
        `style={{ width: '${props.width || '80%'}', borderWidth: 1, borderColor: '#4B5563', borderRadius: 8, padding: 8 }} />`
      );
    case 'card':
      return (
        `${indent}<View style={{ width: '90%', padding: 12, borderRadius: 12, backgroundColor: '${props.backgroundColor || '#111827'}' }}>` +
        `\n${indent}  <Text style={{ fontWeight: 'bold', color: '#F9FAFB' }}>` +
        `${props.title || 'Título do card'}</Text>` +
        `\n${indent}  <Text style={{ color: '#E5E7EB', fontSize: 12 }}>` +
        `${props.body || 'Texto do card'}</Text>` +
        `\n${indent}</View>`
      );
    default:
      return `${indent}{/* Tipo não suportado: ${String(type)} */}`;
  }
}

function generateCode(components) {
  const usesCounter = components.some(
    (el) => el.type === 'button' && el.props.actionType === 'increment'
  );

  const lines = [];
  lines.push("import React, { useState } from 'react';");
  lines.push("import { View, Text, Button, TextInput, Image, Alert } from 'react-native';");
  lines.push('');
  lines.push('export default function MyFirstAppScreen() {');
  if (usesCounter) {
    lines.push('  const [count, setCount] = useState(0);');
    lines.push('');
  }
  lines.push('  return (');
  lines.push("    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', padding: 16 }}>");
  lines.push('');

  if (usesCounter) {
    lines.push("      {/* Contador controlado pelos botões de incremento */}");
    lines.push("      <Text style={{ marginBottom: 12 }}>Contador: {count}</Text>");
    lines.push('');
  }

  if (components.length === 0) {
    lines.push("      {/* Adicione componentes no construtor para gerar o código aqui */}");
  } else {
    components.forEach((el) => {
      lines.push(renderComponentCode(el, usesCounter));
      lines.push('');
    });
  }

  lines.push('    </View>');
  lines.push('  );');
  lines.push('}');
  return lines.join('\n');
}

export function BuilderScreen() {
  const [state, dispatch] = useReducer(builderReducer, initialState);
  const [selectedId, setSelectedId] = useState(null);

  const { components, counter } = state;

  const selectedElement = components.find((el) => el.id === selectedId) || null;

  const generatedCode = useMemo(
    () => generateCode(components),
    [components]
  );

  const handleAddComponent = (type) => {
    const def = componentLibrary.find((item) => item.type === type);
    if (!def) return;

    const newElement = {
      id: state.nextId,
      type: def.type,
      props: { ...def.defaultProps },
    };

    dispatch({ type: 'ADD_COMPONENT', payload: { element: newElement } });
    setSelectedId(newElement.id);
  };

  const handleUpdateSelected = (updates) => {
    if (!selectedElement) return;
    dispatch({
      type: 'UPDATE_COMPONENT',
      payload: { id: selectedElement.id, updates },
    });
  };

  const handleRemoveSelected = () => {
    if (!selectedElement) return;
    dispatch({
      type: 'REMOVE_COMPONENT',
      payload: { id: selectedElement.id },
    });
    setSelectedId(null);
  };

  const handleReset = () => {
    dispatch({ type: 'RESET' });
    setSelectedId(null);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
      >
        <Text style={styles.title}>Construa seu primeiro app</Text>
        <Text style={styles.subtitle}>
          Adicione componentes na tela de preview, selecione um item para
          editar suas propriedades e veja o código JSX sendo gerado abaixo.
        </Text>

        <View style={styles.previewCard}>
          <Text style={styles.previewLabel}>Preview do app</Text>
          <View style={styles.phoneFrame}>
            {components.length === 0 ? (
              <View style={styles.emptyPreview}>
                <Text style={styles.emptyPreviewText}>
                  Nenhum componente ainda.
                </Text>
                <Text style={styles.emptyPreviewTextSecondary}>
                  Use a paleta abaixo para adicionar Texto, Botão, Imagem,
                  Input ou Card.
                </Text>
              </View>
            ) : (
              components.map((el) => (
                <PreviewElement
                  key={el.id}
                  element={el}
                  dispatch={dispatch}
                />
              ))
            )}
          </View>
          <Text style={styles.counterText}>
            Contador global (para botões de incremento):{' '}
            <Text style={styles.counterValue}>{counter}</Text>
          </Text>
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeaderRow}>
            <Text style={styles.sectionTitle}>Componentes adicionados</Text>
            <Pressable onPress={handleReset}>
              <Text style={styles.resetText}>Limpar tudo</Text>
            </Pressable>
          </View>

          {components.length === 0 ? (
            <Text style={styles.sectionHint}>
              Ainda não há componentes. Adicione algo na paleta mais abaixo.
            </Text>
          ) : (
            <View style={styles.addedList}>
              {components.map((el, index) => (
                <Pressable
                  key={el.id}
                  style={({ pressed }) => [
                    styles.addedItem,
                    selectedId === el.id && styles.addedItemSelected,
                    pressed && styles.addedItemPressed,
                  ]}
                  onPress={() => setSelectedId(el.id)}
                >
                  <Text style={styles.addedItemIndex}>
                    {index + 1}.
                  </Text>
                  <Text style={styles.addedItemLabel}>
                    {el.type.toUpperCase()}
                  </Text>
                  <Text
                    style={styles.addedItemSummary}
                    numberOfLines={1}
                  >
                    {el.type === 'text' && el.props.text}
                    {el.type === 'button' && el.props.text}
                    {el.type === 'input' && el.props.placeholder}
                    {el.type === 'card' && el.props.title}
                    {el.type === 'image' && 'Imagem'}
                  </Text>
                </Pressable>
              ))}
            </View>
          )}
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeaderRow}>
            <Text style={styles.sectionTitle}>
              Propriedades do componente
            </Text>
            {selectedElement && (
              <Pressable onPress={handleRemoveSelected}>
                <Text style={styles.resetText}>
                  Remover componente
                </Text>
              </Pressable>
            )}
          </View>

          {!selectedElement ? (
            <Text style={styles.sectionHint}>
              Selecione um componente na lista acima para editar.
            </Text>
          ) : (
            <>
              <Text style={styles.selectedType}>
                Editando: {selectedElement.type.toUpperCase()}
              </Text>

              {selectedElement.type === 'text' && (
                <>
                  <Text style={styles.fieldLabel}>Texto</Text>
                  <TextInput
                    style={styles.inputField}
                    value={selectedElement.props.text}
                    onChangeText={(value) =>
                      handleUpdateSelected({ text: value })
                    }
                    placeholder="Digite o texto"
                    placeholderTextColor="#6B7280"
                  />

                  <Text style={styles.fieldLabel}>Tamanho da fonte</Text>
                  <View style={styles.inlineOptionsRow}>
                    {[16, 20, 24].map((size) => {
                      const active =
                        selectedElement.props.fontSize === size;
                      return (
                        <Pressable
                          key={size}
                          style={[
                            styles.chip,
                            active && styles.chipActive,
                          ]}
                          onPress={() =>
                            handleUpdateSelected({ fontSize: size })
                          }
                        >
                          <Text
                            style={[
                              styles.chipText,
                              active && styles.chipTextActive,
                            ]}
                          >
                            {size}
                          </Text>
                        </Pressable>
                      );
                    })}
                  </View>
                </>
              )}

              {selectedElement.type === 'button' && (
                <>
                  <Text style={styles.fieldLabel}>Texto do botão</Text>
                  <TextInput
                    style={styles.inputField}
                    value={selectedElement.props.text}
                    onChangeText={(value) =>
                      handleUpdateSelected({ text: value })
                    }
                    placeholder="Texto do botão"
                    placeholderTextColor="#6B7280"
                  />

                  <Text style={styles.fieldLabel}>Ação do botão</Text>
                  <View style={styles.inlineOptionsRow}>
                    {['alert', 'increment'].map((action) => {
                      const active =
                        selectedElement.props.actionType === action;
                      const label =
                        action === 'alert'
                          ? 'Mostrar alerta'
                          : 'Incrementar contador';
                      return (
                        <Pressable
                          key={action}
                          style={[
                            styles.chip,
                            active && styles.chipActive,
                          ]}
                          onPress={() =>
                            handleUpdateSelected({
                              actionType: action,
                            })
                          }
                        >
                          <Text
                            style={[
                              styles.chipText,
                              active && styles.chipTextActive,
                            ]}
                          >
                            {label}
                          </Text>
                        </Pressable>
                      );
                    })}
                  </View>
                </>
              )}

              {selectedElement.type === 'input' && (
                <>
                  <Text style={styles.fieldLabel}>Placeholder</Text>
                  <TextInput
                    style={styles.inputField}
                    value={selectedElement.props.placeholder}
                    onChangeText={(value) =>
                      handleUpdateSelected({ placeholder: value })
                    }
                    placeholder="Digite o placeholder"
                    placeholderTextColor="#6B7280"
                  />
                </>
              )}

              {selectedElement.type === 'image' && (
                <>
                  <Text style={styles.fieldLabel}>URL da imagem</Text>
                  <TextInput
                    style={styles.inputField}
                    value={selectedElement.props.uri}
                    onChangeText={(value) =>
                      handleUpdateSelected({ uri: value })
                    }
                    placeholder="https://..."
                    placeholderTextColor="#6B7280"
                  />
                </>
              )}

              {selectedElement.type === 'card' && (
                <>
                  <Text style={styles.fieldLabel}>Título</Text>
                  <TextInput
                    style={styles.inputField}
                    value={selectedElement.props.title}
                    onChangeText={(value) =>
                      handleUpdateSelected({ title: value })
                    }
                    placeholder="Título do card"
                    placeholderTextColor="#6B7280"
                  />

                  <Text style={styles.fieldLabel}>Texto</Text>
                  <TextInput
                    style={[styles.inputField, { height: 80 }]}
                    multiline
                    value={selectedElement.props.body}
                    onChangeText={(value) =>
                      handleUpdateSelected({ body: value })
                    }
                    placeholder="Texto do card"
                    placeholderTextColor="#6B7280"
                  />
                </>
              )}
            </>
          )}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Código JSX gerado</Text>
          <Text style={styles.sectionHint}>
            Este é um exemplo de como poderia ficar um componente de tela
            usando os elementos que você adicionou.
          </Text>
          <ScrollView
            style={styles.codeBox}
            contentContainerStyle={{ padding: 10 }}
            horizontal={false}
          >
            <Text style={styles.codeText}>{generatedCode}</Text>
          </ScrollView>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Paleta de componentes</Text>
          <Text style={styles.sectionHint}>
            Toque em um item para adicioná-lo ao preview.
          </Text>

          <FlatList
            data={componentLibrary}
            keyExtractor={(item) => item.type}
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.paletteList}
            renderItem={({ item }) => (
              <PaletteItem item={item} onAdd={handleAddComponent} />
            )}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#020617',
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    paddingBottom: 32,
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    color: '#F9FAFB',
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 12,
    color: '#9CA3AF',
    marginBottom: 14,
  },
  previewCard: {
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#1F2937',
    padding: 12,
    marginBottom: 16,
    backgroundColor: '#020617',
  },
  previewLabel: {
    fontSize: 12,
    color: '#9CA3AF',
    marginBottom: 6,
  },
  phoneFrame: {
    backgroundColor: '#020617',
    borderRadius: 18,
    padding: 12,
    borderWidth: 1,
    borderColor: '#1F2937',
    minHeight: 180,
    justifyContent: 'center',
  },
  emptyPreview: {
    alignItems: 'center',
    paddingVertical: 20,
  },
  emptyPreviewText: {
    color: '#E5E7EB',
    fontSize: 13,
    marginBottom: 4,
  },
  emptyPreviewTextSecondary: {
    color: '#9CA3AF',
    fontSize: 11,
    textAlign: 'center',
    paddingHorizontal: 10,
  },
  counterText: {
    fontSize: 11,
    color: '#9CA3AF',
    marginTop: 8,
  },
  counterValue: {
    color: '#22C55E',
    fontWeight: '700',
  },
  section: {
    marginTop: 14,
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#F9FAFB',
  },
  sectionHint: {
    fontSize: 11,
    color: '#9CA3AF',
    marginBottom: 8,
  },
  resetText: {
    fontSize: 11,
    color: '#F97316',
  },
  addedList: {
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#1F2937',
    backgroundColor: '#020617',
  },
  addedItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#111827',
  },
  addedItemSelected: {
    backgroundColor: '#111827',
  },
  addedItemPressed: {
    opacity: 0.8,
  },
  addedItemIndex: {
    color: '#6B7280',
    fontSize: 11,
    width: 18,
  },
  addedItemLabel: {
    color: '#E5E7EB',
    fontSize: 12,
    fontWeight: '700',
    marginRight: 6,
  },
  addedItemSummary: {
    color: '#9CA3AF',
    fontSize: 11,
    flex: 1,
  },
  selectedType: {
    fontSize: 12,
    color: '#E5E7EB',
    marginBottom: 6,
  },
  fieldLabel: {
    fontSize: 11,
    color: '#9CA3AF',
    marginTop: 4,
    marginBottom: 2,
  },
  inputField: {
    borderWidth: 1,
    borderColor: '#4B5563',
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 8,
    color: '#E5E7EB',
    backgroundColor: '#020617',
    fontSize: 12,
  },
  inlineOptionsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 4,
    gap: 6,
  },
  chip: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#4B5563',
  },
  chipActive: {
    backgroundColor: '#22C55E',
    borderColor: '#22C55E',
  },
  chipText: {
    fontSize: 11,
    color: '#E5E7EB',
  },
  chipTextActive: {
    color: '#022C22',
    fontWeight: '700',
  },
  codeBox: {
    maxHeight: 280,
    borderRadius: 10,
    backgroundColor: '#020617',
    borderWidth: 1,
    borderColor: '#1F2937',
  },
  codeText: {
    fontSize: 11,
    color: '#E5E7EB',
    fontFamily: 'monospace',
  },
  paletteList: {
    marginTop: 6,
  },
});