import React, { useLayoutEffect, useContext } from 'react';
import { View, Text , StyleSheet} from 'react-native';
import {ThemeContext} from '../ThemeContext';

export default function AboutScreen({ navigation }) {
const {theme} = useContext(ThemeContext);
  useLayoutEffect(() => {
    navigation.setOptions({ title: 'About This App' });
  }, [navigation]);
  const styles = createStyles(theme=='dark');
  return (
    <View style={styles.container}>
      <Text style={styles.header}>About Page</Text>
      <Text style={styles.label}>About Page</Text>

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
      textAlign: 'left',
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
