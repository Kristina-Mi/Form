import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, StatusBar, Image } from 'react-native';

const ProfileScreen = () => {
  return (
    <View style={styles.container}>
      <StatusBar style="auto" />
    <View style={styles.card}>
      <Image
        style={styles.avatar}
        source={require('../assets/images/Group 8737.png')}
      />
      <View style={styles.textContainer}>
        <Text style={styles.name}>Михайлова Кристина</Text>
        <Text style={styles.title}>Любимые категории:</Text>
      </View>
      <View style={styles.skillsContainer}>
        <Text style={styles.skill}>Спорт</Text>
        <Text style={styles.skill}>Искусство</Text>
        <Text style={styles.skill}>Культура</Text>
        <Text style={styles.skill}>Наука</Text>
        <Text style={styles.skill}>Технологии</Text>
      </View>
      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>Редактировать профиль</Text>
      </TouchableOpacity>
    </View>
    </View>
  );
};

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
  },

  card: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },

  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: 16,
  },

  textContainer: { 
    alignItems: 'center',
    marginBottom: 16, 
  },

  name: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 4,
    color: '#14204eff',
    textAlign: 'center',
  },

  title: {
    fontSize: 16, 
    color: '#636363', 
    marginTop: 8,
  },

  bio: {
    fontSize: 14, 
    color: '#888', 
    textAlign: 'center',
  },

  skillsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
  },
  
  skill: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    backgroundColor: '#f2d9ee',
    borderRadius: 16,
    marginRight: 8,
    marginBottom: 8,
    fontSize: 14,
    color: '#14204eff',
  },

  button: {
    backgroundColor: '#14204eff',
    paddingVertical: 12,
    paddingHorizontal: 48,
    borderRadius: 30,
    marginTop: 20,
  },

  buttonText: {
    color: 'white',
    fontWeight: '600',
    fontSize: 16,
    textAlign: 'center',
  },
});

export default ProfileScreen;