import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import StackNavigator from './StackNavigator';
import CategoriesScreen from '../screens/CategoriesScreen';
import ProfileScreen from '../screens/ProfileScreen';

const Tab = createBottomTabNavigator();

const TabNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;

          if (route.name === 'Новости') {
            iconName = focused ? 'newspaper' : 'newspaper-outline';
          } else if (route.name === 'Категории') {
            iconName = focused ? 'list' : 'list-outline';
          } else if (route.name === 'Профиль') {
            iconName = focused ? 'person' : 'person-outline';
          }

          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: '#14204eff',
        tabBarInactiveTintColor: 'gray',
        headerStyle: { backgroundColor: '#f2d9ee' },
        headerTintColor: '#14204eff',
        headerTitleStyle: { fontWeight: 'bold' },
      })}
    >
      <Tab.Screen 
        name="Новости" 
        component={StackNavigator}
        options={{ headerShown: false }}
      />
      <Tab.Screen 
        name="Категории" 
        component={CategoriesScreen}
        options={{ title: 'Категории новостей' }}
      />
      <Tab.Screen 
        name="Профиль" 
        component={ProfileScreen}
        options={{ title: 'Мой профиль' }}
      />
    </Tab.Navigator>
  );
};

export default TabNavigator;