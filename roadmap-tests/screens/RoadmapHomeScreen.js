import React, { useState, useCallback, useContext, useEffect , } from 'react';
import { View, Text, StyleSheet, FlatList, ScrollView, TouchableOpacity } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useFocusEffect } from '@react-navigation/native';
import HomeCard from '../components/HomeCard'; // adjust path as needed
import { ThemeContext } from '../ThemeContext';
import Ionicons from '@expo/vector-icons/Ionicons';
import {MenuModal} from '../components/MenuModal'
 
export default function RoadmapHomeScreen({ navigation }) {
  const { theme } = useContext(ThemeContext);

  useEffect(() => {
    navigation.setOptions({
      headerShown: true,
      title: 'Roadmaps',
      headerRight: () => (
                   <MenuModal navigation={navigation} />

      ),
      headerStyle: {  
        // height: 120, // 👈 Increase header height
        backgroundColor: theme==='dark'?'#111': '#fff', 
      },
      headerTitleStyle: {
        fontSize: 28, // 👈 Large title font
        color: theme==='dark' ? "#ddd" :'#333', 
      },
      headerTitleAlign: 'left', // Optional: center the title
    });
  }, [theme]);
  const [startedRoadmaps, setStartedRoadmaps] = useState([]);

  const loadRoadmapsAndSkills = useCallback(async () => {
    try {
      // 1️⃣ Get all roadmap keys
      const allKeys = await AsyncStorage.getAllKeys();
      const roadmapKeys = allKeys.filter((key) => key.startsWith('roadmap:'));
      const roadmapPairs = await AsyncStorage.multiGet(roadmapKeys);

      // 2️⃣ Parse roadmap data
      const parsedRoadmaps = roadmapPairs
        .map(([key, value]) => {
          try {
            return JSON.parse(value);
          } catch (err) {
            console.warn(`Error parsing ${key}`, err);
            return null;
          }
        })
        .filter((item) => item && item !== true); // skip invalid entries

      // 3️⃣ Fetch user roadmap statuses
      const userRoadmapKeys = parsedRoadmaps.map((r) => `user:roadmap:${r.id}`);
      const userRoadmapPairs = await AsyncStorage.multiGet(userRoadmapKeys);

      // 4️⃣ Attach statuses and bookmarks
      const roadmapsWithStatus = parsedRoadmaps.map((roadmap) => {
        const statusEntry = userRoadmapPairs.find(([key]) =>
          key.endsWith(roadmap.id)
        );
        const statusValue = statusEntry ? statusEntry[1] : 'Not Started';
        const isBookmarked = statusValue === 'Bookmarked';
        return { ...roadmap, status: statusValue, marked: isBookmarked };
      });

      // 5️⃣ Compute progress for each roadmap
      const roadmapsWithProgress = await Promise.all(
        roadmapsWithStatus.map(async (roadmap) => {
          const skillIds =
            roadmap.contents
              ?.filter((content) => content.type === 'skill')
              .map((content) => content.skillId) || [];

          if (skillIds.length === 0) {
            return { ...roadmap, skillProgress: 0, skillProgressText: null };
          }

          const skillKeys = skillIds.map((id) => `user:skill:${id}`);
          const skillValues = await AsyncStorage.multiGet(skillKeys);
          const completedSkills = skillValues.filter(
            ([, value]) => value === 'Done'
          ).length;
          const totalSkills = skillIds.length;

          const progressFraction = totalSkills
            ? completedSkills / totalSkills
            : 0;
          const progressText = `${completedSkills}/${totalSkills} completed`;

          return {
            ...roadmap,
            skillProgress: progressFraction,
            skillProgressText: progressText,
          };
        })
      );

      // 6️⃣ Separate bookmarked and unbookmarked
      const bookmarkedRoadmaps = roadmapsWithProgress.filter(
        (roadmap) => roadmap.marked === true
      );
      const unbookmarkedRoadmaps = roadmapsWithProgress.filter(
        (roadmap) => roadmap.marked === false
      );

      // 7️⃣ Combine (bookmarked first)
      const sortedRoadmaps = [...bookmarkedRoadmaps, ...unbookmarkedRoadmaps];
      setStartedRoadmaps(sortedRoadmaps);
    } catch (err) {
      console.error('Error loading roadmaps and skills:', err);
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      loadRoadmapsAndSkills();
    }, [loadRoadmapsAndSkills])
  );

  const styles = createdStyles(theme === 'dark');

  return (
    <View style={styles.wrapper}>
      <ScrollView
        style={styles.container}
        showsVerticalScrollIndicator={false}
        showsHorizontalScrollIndicator={false}>
        {/* Bookmarked Section */}
        {startedRoadmaps.filter((r) => r.marked === true).length != 0 && (
          <View>
            // <Text style={styles.heading}>Your Roadmaps</Text>
            <FlatList
              data={startedRoadmaps.filter((r) => r.marked === true)}
              keyExtractor={(item) => item.id}
              contentContainerStyle={styles.list}
              renderItem={({ item, index }) => (
                <HomeCard
                  roadmapId={item.id}
                  title={item.title}
                  description={item.description}
                  status={item.status}
                  progress={item.progress}
                  skillProgressText={item.skillProgressText}
                  skillProgress={item.skillProgress}
                  marked={item.marked}
                  onPress={() =>
                    navigation.navigate('RoadmapDetail', {
                      roadmapTitle: item.title,
                      roadmap: item,
                    })
                  }
                  colorIndex={index % 3}
                />
              )}
            />
          </View>
        )}
        {/* Unbookmarked Section */}
        <FlatList
          data={startedRoadmaps.filter((r) => r.marked === false)}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.list}
          renderItem={({ item, index }) => (
            <HomeCard
              roadmapId={item.id}
              title={item.title}
              description={item.description}
              status={item.status}
              progress={item.progress}
              skillProgressText={item.skillProgressText}
              skillProgress={item.skillProgress}
              marked={item.marked}
              onPress={() =>
                navigation.navigate('RoadmapDetail', {
                  roadmapTitle: item.title,
                  roadmap: item,
                })
              }
              colorIndex={index % 3}
            />
          )}
          ListEmptyComponent={
            <Text style={styles.emptyText}>
              All roadmaps are bookmarked. Nice.
            </Text>
          }
        />
      </ScrollView>
    </View>
  );
}

const createdStyles = (d) =>
  StyleSheet.create({
    wrapper: { flex: 1, backgroundColor: d ? '#111' : '#f5f6fa' },
    container: {
      flex: 1,
      padding: 15,
      backgroundColor: d ? '#111' : '#f5f6fa',
    },
    heading: {
      fontSize: 26,
      fontWeight: '700',
      marginBottom: 20,
      color: d ? '#eee' : '#222',
    },
    list: {
      paddingBottom: 20,
      margin: 5,
      overflow: 'visible',
    },
  });
