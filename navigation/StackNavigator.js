import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import NewsListScreen from '../screens/NewsListScreen';
import NewsDetailScreen from '../screens/NewsDetailScreen';

const Stack = createNativeStackNavigator();

const StackNavigator = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen 
        name="NewsList" 
        component={NewsListScreen}
        options={{ 
          title: 'Новости',
          headerStyle: { backgroundColor: '#f2d9ee' },
          headerTintColor: '#14204eff',
          headerTitleStyle: { fontWeight: 'bold' },
        }}
      />
      <Stack.Screen 
        name="NewsDetail" 
        component={NewsDetailScreen}
        options={({ route }) => ({ 
          title: route.params?.title,
          headerStyle: { backgroundColor: '#f2d9ee' },
          headerTintColor: '#14204eff',
          headerTitleStyle: { fontWeight: 'bold' },
        })}
      />
    </Stack.Navigator>
  );
};

export default StackNavigator;


