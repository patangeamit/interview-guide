import React, { useState, useEffect , useContext} from 'react';
import {
  ScrollView,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Linking,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

import { ThemeContext } from '../ThemeContext';

export default function SkillDetailScreen({ route }) {
  let { skill } = route.params; // skill may be partial
  const [fullSkill, setFullSkill] = useState(skill);
  const [status, setStatus] = useState('Pending');
  const statuses = ['Done', 'In Progress', 'Skipped'];

  const { theme, toggleTheme } = useContext(ThemeContext);

  // Load full skill if object is incomplete
  useEffect(() => {
    async function loadFullSkill() {
      try {
        const isComplete = skill && skill.title && skill.description;
        if (!isComplete) {
          const stored = await AsyncStorage.getItem(`skill:${fullSkill.id}`);
          if (stored) setFullSkill(JSON.parse(stored));
        }
      } catch (err) {
        console.log('Error loading full skill from storage', err);
      }
    }
    loadFullSkill();
  }, [fullSkill.id]);

  // Load status from AsyncStorage
  useEffect(() => {
    async function loadStatus() {
      try {
        const saved = await AsyncStorage.getItem(`user:skill:${fullSkill.id}`);
        if (saved) setStatus(saved);
      } catch (err) {
        console.log('Error loading skill status', err);
      }
    }
    loadStatus();
  }, [fullSkill.id]);

  const updateStatus = async (newStatus) => {
    setStatus(newStatus);
    try {
      await AsyncStorage.setItem(`user:skill:${fullSkill.id}`, newStatus);
    } catch (err) {
      console.log('Error saving skill status', err);
    }
  };
  const styles = createdStyles(theme==='dark');
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>{fullSkill.title || fullSkill.id}</Text>
      <Text style={styles.description}>{fullSkill.description}</Text>

      <Text style={styles.status}>Status: {status}</Text>

      <View style={styles.toggleContainer}>
        {statuses.map((s) => (
          <TouchableOpacity
            key={s}
            style={[
              styles.toggleButton,
              status === s && styles.toggleButtonActive,
            ]}
            onPress={() => updateStatus(s)}>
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

      <Text style={styles.essay}>{fullSkill.essay}</Text>
      {fullSkill.links?.length > 0 && (
        <View style={{ marginTop: 20 }}>
          <Text style={styles.subHeader}>Links:</Text>
          {fullSkill.links.map((link, i) => (
            <Text
              key={i}
              style={styles.link}
              onPress={() => Linking.openURL(link)}>
              {link}
            </Text>
          ))}
        </View>
      )}

      {fullSkill.relatedSkills?.length > 0 && (
        <Text style={styles.related}>
          Related Skills: {fullSkill.relatedSkills.join(', ')}
        </Text>
      )}

      {fullSkill.relatedRoadmaps?.length > 0 && (
        <Text style={styles.related}>
          Related Roadmaps: {fullSkill.relatedRoadmaps.join(', ')}
        </Text>
      )}
    </ScrollView>
  );
}

const createdStyles = (d) =>
  StyleSheet.create({
    container: { flex: 1, padding: 20, backgroundColor: d ? "#111":'#fff' },
    title: { fontSize: 24, fontWeight: '700', marginBottom: 10, color: d? "#fff":"#000" },
    description: { fontSize: 16, marginBottom: 10, color: d? "#ddd":'#444' },
    essay: { fontSize: 14, marginBottom: 15, color:d ? "#ccc": '#666' },
    status: { fontSize: 16, marginBottom: 10, color: '#0077cc' },
    related: { fontSize: 16, color: d ? '#eee':'#555', marginTop: 10 },
    subHeader: { fontWeight: '600', fontSize: 16, marginBottom: 5, color:   d? "#fff":"#000"},
    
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
    link: {
      color: '#2b72ff',
      textDecorationLine: 'underline',
      marginBottom: 4,
    },
  });
