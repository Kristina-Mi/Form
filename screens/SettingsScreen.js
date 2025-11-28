import React from 'react';
import { View, Text, StyleSheet, ScrollView, Touchable, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';

const SettingsScreen = () => {

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.header}>Настройки</Text>
      <TouchableOpacity>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Уведомления</Text>
          <Ionicons name="chevron-forward-outline" size={24} color={'#14204eff'}/>
        </View>
      </TouchableOpacity>

      <TouchableOpacity>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Внешний вид</Text>
          <Ionicons name="chevron-forward-outline" size={24} color={'#14204eff'}/>
        </View>
      </TouchableOpacity>

      <TouchableOpacity>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Медиа</Text>
          <Ionicons name="chevron-forward-outline" size={24} color={'#14204eff'}/>
        </View>
      </TouchableOpacity>

      <View style={styles.sectionInfo}>
        <Text style={styles.sectionTitle}>О приложении</Text>
        <View style={styles.infoItem}>
          <Text style={styles.infoLabel}>Версия</Text>
          <Text style={styles.infoValue}>1.0.0</Text>
        </View>
        <View style={styles.infoItem}>
          <Text style={styles.infoLabel}>Разработчик</Text>
          <Text style={styles.infoValue}>NewsApp Team</Text>
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginVertical: 20,
    color: '#14204eff',
  },
  section: {
    backgroundColor: 'white',
    marginHorizontal: 16,
    marginBottom: 16,
    borderRadius: 8,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  sectionInfo: {
    backgroundColor: 'white',
    marginHorizontal: 16,
    marginBottom: 16,
    borderRadius: 8,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#14204eff',
  },
  infoItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  infoLabel: {
    fontSize: 16,
    color: '#14204eff ',
  },
  infoValue: {
    fontSize: 16,
    color: '#666',
  },
});

export default SettingsScreen;