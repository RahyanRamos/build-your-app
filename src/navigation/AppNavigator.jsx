// src\navigation\AppNavigator.jsx
import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { HomeScreen } from '../screens/HomeScreen';
import { BuilderScreen } from '../screens/BuilderScreen';
import { ComponentsScreen } from '../screens/ComponentsScreen';

const Stack = createNativeStackNavigator();

export function AppNavigator() {
  return (
    <Stack.Navigator
      initialRouteName="Home"
      screenOptions={{
        headerStyle: { backgroundColor: '#020617' },
        headerTintColor: '#E5E7EB',
        headerTitleStyle: { fontWeight: '700' },
        contentStyle: { backgroundColor: '#020617' },
      }}
    >
      <Stack.Screen
        name="Home"
        component={HomeScreen}
        options={{ title: 'Build Your First App' }}
      />
      <Stack.Screen
        name="Builder"
        component={BuilderScreen}
        options={{ title: 'Construtor' }}
      />
      <Stack.Screen
        name="Components"
        component={ComponentsScreen}
        options={{ title: 'Componentes' }}
      />
    </Stack.Navigator>
  );
}