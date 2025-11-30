// src\data\componentLibrary.js

export const componentLibrary = [
  {
    type: 'text',
    label: 'Texto',
    icon: 'T',
    description: 'Exibe um texto simples na tela.',
    defaultProps: {
      text: 'Olá, Mundo!',
      fontSize: 20,
      color: '#E5E7EB',
      align: 'center',
    },
  },
  {
    type: 'button',
    label: 'Botão',
    icon: 'BTN',
    description: 'Um botão que pode disparar um alerta ou aumentar um contador.',
    defaultProps: {
      text: 'Clique aqui',
      actionType: 'alert',
      color: '#2563EB',
    },
  },
  {
    type: 'image',
    label: 'Imagem',
    icon: 'IMG',
    description: 'Exibe uma imagem com largura/altura definidas.',
    defaultProps: {
      uri: 'https://placekitten.com/300/200',
      width: 220,
      height: 140,
      borderRadius: 12,
    },
  },
  {
    type: 'input',
    label: 'Input',
    icon: 'INP',
    description: 'Campo de texto (somente visual no preview).',
    defaultProps: {
      placeholder: 'Digite algo...',
      width: '80%',
    },
  },
  {
    type: 'card',
    label: 'Card',
    icon: 'CARD',
    description: 'Um pequeno container com título e texto.',
    defaultProps: {
      title: 'Título do card',
      body: 'Este é um texto de exemplo dentro do card.',
      backgroundColor: '#111827',
    },
  },
];