import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { enableScreens } from 'react-native-screens';

import CounterScreen from './src/screens/CounterScreen';
import UsersFetchScreen from './src/screens/UsersFetchScreen';
import UsersAxiosCrudScreen from './src/screens/UsersAxiosCrudScreen';
import NotesSQLiteScreen from './src/screens/NotesSQLiteScreen';

enableScreens();

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <StatusBar style="auto" />
      <Tab.Navigator screenOptions={{ headerTitleAlign: 'center' }}>
        <Tab.Screen
          name="Counter"
          component={CounterScreen}
          options={{ title: 'Counter (Hooks)' }}
        />
        <Tab.Screen
          name="Fetch"
          component={UsersFetchScreen}
          options={{ title: 'Users (fetch)' }}
        />
        <Tab.Screen
          name="Axios"
          component={UsersAxiosCrudScreen}
          options={{ title: 'Users (axios)' }}
        />
        <Tab.Screen
          name="SQLite"
          component={NotesSQLiteScreen}
          options={{ title: 'Notes (SQLite)' }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
