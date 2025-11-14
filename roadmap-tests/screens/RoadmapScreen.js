import React, { useState, useEffect, useLayoutEffect, useContext } from 'react';
import { View, FlatList, Text, StyleSheet, Linking, ActivityIndicator } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import SkillCard from '../components/SkillCard';
import {ThemeContext} from '../ThemeContext';

export default function RoadmapScreen({ route, navigation }) {
  const [open, setOpen] = useState(null);
  const [contents, setContents] = useState([]);
  const [skillsMap, setSkillsMap] = useState({});
  const [roadmap, setRoadmap] = useState(null);
  const [loading, setLoading] = useState(true);
  const {theme} = useContext(ThemeContext)
  const styles = createdStyles(theme === 'dark')
  // 🧠 Load Roadmap and Skills
  useEffect(() => {
    async function loadRoadmap() {
      let fullRoadmap = route?.params?.roadmap || null;

      // If missing data, fetch from AsyncStorage
      if (!fullRoadmap || !fullRoadmap.id || !fullRoadmap.contents) {
        if (!fullRoadmap?.id) {
          console.log('No roadmap ID provided');
          setLoading(false);
          return;
        }
        try {
          const saved = await AsyncStorage.getItem(`roadmap:${fullRoadmap.id}`);
          if (saved) {
            fullRoadmap = JSON.parse(saved);
          } else {
            console.log('Roadmap not found in AsyncStorage');
            setLoading(false);
            return;
          }
        } catch (err) {
          console.log('Error loading roadmap from AsyncStorage:', err);
          setLoading(false);
          return;
        }
      }

      setRoadmap(fullRoadmap);
      const roadmapContents = fullRoadmap.contents || [];
      setContents(roadmapContents);

      // Load skills
      const skillIds = roadmapContents.filter((c) => c.type === 'skill').map((c) => c.skillId);
      if (skillIds.length === 0) {
        setLoading(false);
        return;
      }

      try {
        const keys = skillIds.map((id) => `skill:${id}`);
        const result = await AsyncStorage.multiGet(keys);
        const map = {};
        result.forEach(([key, value]) => {
          if (value) {
            const skillId = key.replace('skill:', '');
            map[skillId] = JSON.parse(value);
          }
        });
        setSkillsMap(map);
      } catch (err) {
        console.log('Error loading skills from AsyncStorage:', err);
      }

      setLoading(false);
    }

    loadRoadmap();
  }, [route?.params]);

  // 🧭 Update Header Title Dynamically
  useLayoutEffect(() => {
    if (roadmap?.title) {
      navigation.setOptions({ title: roadmap.title });
    }
  }, [navigation, roadmap?.title]);

  // 🧱 Render Each Item
  const renderItem = ({ item, index }) => {
    const isLast = index === contents.length - 1;

    if (item.type === 'skill') {
      const skill = skillsMap[item.skillId];
      if (!skill) return null;

      return (
        <View style={styles.row}>
          {!isLast && <View style={styles.verticalLine} />}
          <View style={styles.dot} />
          <View style={styles.hLine} />
          <View style={styles.cardContainer}>
            <SkillCard
              skill={skill}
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
          {!isLast && <View style={styles.verticalLine} />}
          <View style={styles.dot} />
          <View style={styles.hLine} />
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
      <View style={[styles.timelineContainer, { justifyContent: 'center', alignItems: 'center' }]}>
        <ActivityIndicator size="large" color="#2b72ff" />
      </View>
    );
  }

  // 📜 Render Main Screen
  return (
    <View style={styles.timelineContainer}>
      <FlatList
        contentContainerStyle={styles.listContent}
        data={contents}
        keyExtractor={(item, index) => item.skillId || item.title || index.toString()}
        renderItem={renderItem}
        
    showsVerticalScrollIndicator={false} // 👈 hides scrollbar on native

        ListEmptyComponent={
          <Text style={styles.emptyText}>No roadmap content found.</Text>
        }
      />
    </View>
  );
}

const createdStyles = (d) => StyleSheet.create({
  timelineContainer: { flex: 1, backgroundColor: d? "#111" : '#fff' },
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
  cardContainer: { flex: 1, paddingHorizontal: 10, marginLeft: 30 },
  infoCard: {
    backgroundColor: '#f9f9f9',
    borderRadius: 12,
    padding: 15,
    elevation: 2,
  },
  infoTitle: { fontWeight: '600', fontSize: 16, marginBottom: 5 },
  infoDesc: { color: '#555', marginBottom: 10 },
  link: { color: '#2b72ff', textDecorationLine: 'underline', marginBottom: 4 },
  emptyText: {
    textAlign: 'center',
    color: '#555',
    marginTop: 40,
    fontSize: 16,
  },
});
