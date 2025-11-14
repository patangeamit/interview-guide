import React, { useState, useContext, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Alert,
  Pressable,
  TouchableOpacity,
} from 'react-native';
import { loadData, clearInitKeys } from '../DataLoader';
import { ThemeContext } from '../ThemeContext';
import Ionicons from '@expo/vector-icons/Ionicons';

export default function SettingsScreen({ navigation }) {
  useEffect(() => {
    navigation.setOptions({
      headerShown: true,
      title: 'SETTINGS!',
      headerRight: () => (
        <TouchableOpacity onPress={() => alert('Settings')}>
          <Ionicons
            name="settings-outline"
            size={24}
            style={{ marginRight: 16 }}
            color={'#fff'}
          />
        </TouchableOpacity>
      ),
    });
  }, []);

  const { theme, toggleTheme } = useContext(ThemeContext);
  const [refreshing, setRefreshing] = useState(false);
  const [status, setStatus] = useState(theme === 'dark' ? 'Dark' : 'Light');

  const handleReloadData = async () => {
    setRefreshing(true);
    await clearInitKeys();
    await loadData();
    setRefreshing(false);
    setTimeout(() => {
      Alert.alert('Data reloaded', 'Your data has been refreshed.');
    }, 300);
  };

  const styles = createStyles(theme === 'dark');
  const handleThemeChange = async (selected) => {
    console.log(selected, theme, selected != theme);
    if (selected == 'System') return;
    if (selected.toLowerCase() != theme) {
      toggleTheme();
      // await AsyncStorage.setItem('user:theme', selected);
      setStatus(selected);
    }
  };
  const statuses = ['Dark', 'Light', 'System'];
  return (
    <View style={styles.container}>
      <Text style={styles.label}>Theme</Text>

      <View style={styles.toggleContainer}>
        {statuses.map((s) => (
          <TouchableOpacity
            key={s}
            style={[
              styles.toggleButton,
              status === s && styles.toggleButtonActive,
            ]}
            onPress={() => handleThemeChange(s)}>
            <Text
              style={[
                styles.toggleText,
                status === s && styles.toggleTextActive,
              ]}>
              {s}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.section}>
        <Text style={styles.label}>Data</Text>
        <Pressable
          onPress={handleReloadData}
          style={[styles.reloadButton, refreshing && { opacity: 0.6 }]}
          disabled={refreshing}>
          <Text style={styles.reloadButtonText}>
            {refreshing ? 'Reloading...' : 'Reload Data'}
          </Text>
        </Pressable>
      </View>
    </View>
  );
}

const createStyles = (d) =>
  StyleSheet.create({
    container: {
      flex: 1,
      padding: 20,
      backgroundColor: d ? '#111' : '#fff',
    },
    header: {
      fontSize: 28,
      fontWeight: '700',
      color: d ? '#fff' : '#111',
      marginBottom: 30,
      textAlign: 'center',
    },
    section: {
      marginBottom: 30,
    },
    label: {
      fontSize: 18,
      fontWeight: '600',
      color: d ? '#ccc' : '#333',
      marginBottom: 10,
    },
    themeSelector: {
      flexDirection: 'row',
      justifyContent: 'space-around',
    },
    themeButton: {
      paddingVertical: 10,
      paddingHorizontal: 20,
      borderRadius: 20,
      backgroundColor: d ? '#333' : '#eee',
    },
    themeButtonActive: {
      backgroundColor: '#007AFF',
    },
    themeButtonText: {
      fontSize: 16,
      color: d ? '#ccc' : '#333',
    },
    themeButtonTextActive: {
      color: '#fff',
      fontWeight: '600',
    },
    reloadButton: {
      backgroundColor: '#0077cc',
      paddingVertical: 12,
      borderRadius: 10,
      alignItems: 'center',
    },
    reloadButtonText: {
      color: '#fff',
      fontSize: 16,
      fontWeight: '600',
    },
    toggleContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginVertical: 10,
    },
    toggleButton: {
      flex: 1,
      paddingVertical: 10,
      marginHorizontal: 5,
      borderRadius: 8,
      backgroundColor: d ? '#333' : '#eee',
      alignItems: 'center',
      marginBottom: 10,
    },
    toggleButtonActive: { backgroundColor: '#0077cc' },
    toggleText: { color: d ? '#ccc' : '#333', fontWeight: '500' },
    toggleTextActive: { color: '#fff' },
  });
