import React, { useState, useEffect, useLayoutEffect, useContext } from 'react';
import {
  View,
  FlatList,
  Text,
  StyleSheet,
  Linking,
  ActivityIndicator,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import InterviewSkillCard from '../components/InterviewSkillCard';
import { ThemeContext } from '../ThemeContext';

export default function InterviewScreen({ route, navigation, interviewDomain }) {
  const [open, setOpen] = useState(null);
  const [contents, setContents] = useState([]);
  const [skillsMap, setSkillsMap] = useState({});
  const [roadmap, setRoadmap] = useState(null);
  const [loading, setLoading] = useState(true);
  const { theme } = useContext(ThemeContext);
  const styles = createdStyles(theme === 'dark');
  useEffect(() => {
    async function loadInterviewSkills() {
      let fullInterviewDomain = route?.params?.interviewDomain || null;
      if (!fullInterviewDomain || !fullInterviewDomain.id || !fullInterviewDomain.contents) {
        if (!fullInterviewDomain?.id) {
          console.log('No interview domain ID provided');
          setLoading(false);
          return;
        }
        try {
          const saved = await AsyncStorage.getItem(`interviewDomain:${fullInterviewDomain.id}`); 
          if (saved) {
            fullInterviewDomain = JSON.parse(saved);
          } else {
            console.log('Interview domain not found in AsyncStorage');
            setLoading(false);
            return;
          }
        } catch (err) {
          console.log('Error loading interview domain from AsyncStorage:', err);
          setLoading(false);
          return;
        }
      }

      setRoadmap(fullInterviewDomain);
      const interviewDomainContents = fullInterviewDomain.contents || [];
      setContents(interviewDomainContents);

      const interviewSkillIds = interviewDomainContents
        .filter((c) => c.type === 'skill')
        .map((c) => c.interviewSkillId);
      if (interviewSkillIds.length === 0) {
        setLoading(false);
        return;
      }

      try {
        const keys = interviewSkillIds.map((id) => `interviewSkill:${id}`);
        const result = await AsyncStorage.multiGet(keys);
        const map = {};
        result.forEach(([key, value]) => {
          if (value) {
            const interviewSkillId = key.replace('interviewSkill:', '');
            map[interviewSkillId] = JSON.parse(value);
          }
        });
        setSkillsMap(map);
      } catch (err) {
        console.log('Error loading skills from AsyncStorage:', err);
      }

      setLoading(false);
    }

    loadInterviewSkills();
  }, [route?.params]);

  // 🧭 Update Header Title Dynamically
  useLayoutEffect(() => {
    if (roadmap?.title) {
      navigation.setOptions({ title: roadmap.title });
    }
  }, [navigation, roadmap?.title]);

  // 🧱 Render Each Item
  const renderItem = ({ item, index }) => {
    if (item.type === 'skill') {
      const interviewSkill = skillsMap[item.interviewSkillId];
      if (!interviewSkill) return null;

      return (
        <View style={styles.row}>
          <View style={styles.cardContainer}>
            <InterviewSkillCard
              interviewDomain={roadmap}
              interviewSkill={interviewSkill} 
              index={index}
              open={open}
              setOpen={setOpen}
              nav={navigation}
            />
          </View>
        </View>
      );
    }

    if (item.type === 'info') {
      return (
        <View style={styles.row}>
          <View style={styles.cardContainer}>
            <View style={styles.infoCard}>
              <Text style={styles.infoTitle}>{item.title}</Text>
              <Text style={styles.infoDesc}>{item.description}</Text>
              {item.links?.map((link, i) => (
                <Text
                  key={i}
                  style={styles.link}
                  onPress={() => Linking.openURL(link)}>
                  {link}
                </Text>
              ))}
            </View>
          </View>
        </View>
      );
    }

    return null;
  };

  // ⏳ Loading State
  if (loading) {
    return (
      <View
        style={[
          styles.timelineContainer,
          { justifyContent: 'center', alignItems: 'center' },
        ]}>
        <ActivityIndicator size="large" color="#2b72ff" />
      </View>
    );
  }

  // 📜 Render Main Screen
  return (
    <View style={styles.timelineContainer}>
      <Text style={styles.label}>Popular QnA</Text>
      <FlatList
        contentContainerStyle={styles.listContent}
        data={contents}
        keyExtractor={(item, index) =>
          item.interviewSkillId || item.title || index.toString()
        }
        renderItem={renderItem}
        showsVerticalScrollIndicator={false} // 👈 hides scrollbar on native
        ListEmptyComponent={
          <Text style={styles.emptyText}>No interview content found.</Text>
        }
      />
    </View>
  );
}

const createdStyles = (d) =>
  StyleSheet.create({
    label: {
      fontSize: 18,
      fontWeight: '600',
      color: d ? '#ccc' : '#333',
      marginBottom: 10,
    },
    timelineContainer: {
      padding: 20,
      flex: 1,
      backgroundColor: d ? '#111' : '#fff',
    },
    listContent: { paddingVertical: 20 },
    row: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      marginBottom: 20,
      position: 'relative',
    },
    verticalLine: {
      position: 'absolute',
      top: 30,
      bottom: -50,
      left: 20,
      width: 4,
      backgroundColor: '#2b72ff',
    },
    dot: {
      width: 15,
      height: 15,
      borderRadius: 10,
      backgroundColor: '#2b72ff',
      position: 'absolute',
      left: 14,
      top: 24,
      zIndex: 1,
    },
    hLine: {
      width: 30,
      height: 4,
      backgroundColor: '#2b72ff',
      position: 'absolute',
      left: 28,
      top: 30,
      zIndex: -1,
    },
    cardContainer: { flex: 1,},
    infoCard: {
      backgroundColor: d?'#f9f9f9': '#111',
      borderRadius: 12,
      elevation: 2,
    },
    infoTitle: { fontWeight: '600', fontSize: 16, marginBottom: 5 },
    infoDesc: { color: d?'#555' : '#111', marginBottom: 10 }, 
    link: {
      color: '#2b72ff',
      textDecorationLine: 'underline',
      marginBottom: 4,
    },
    emptyText: {
      textAlign: 'center',
      color: '#555',
      marginTop: 40,
      fontSize: 16,
    },
  });
