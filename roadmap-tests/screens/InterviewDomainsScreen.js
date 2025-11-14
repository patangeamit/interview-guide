import React, { useState, useCallback, useContext, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useFocusEffect } from '@react-navigation/native';
import HomeCardInterview from '../components/InterviewDomainCard'; // adjust path as needed
import { ThemeContext } from '../ThemeContext';
import Ionicons from '@expo/vector-icons/Ionicons';
import { MenuModal } from '../components/MenuModal';
export default function InterviewHomeScreen({ navigation }) {
  const { theme } = useContext(ThemeContext);

  useEffect(() => {
    navigation.setOptions({
      headerShown: true,
      title: 'Interview Guide',
      headerRight: () => <MenuModal navigation={navigation} />,
      headerStyle: {
        // height: 120, // 👈 Increase header height
        backgroundColor: theme === 'dark' ? '#111' : '#fff',
      },
      headerTitleStyle: {
        fontSize: 28, // 👈 Large title font
        color: theme === 'dark' ? '#ddd' : '#333',
      },
      headerTitleAlign: 'left', // Optional: center the title
    });
  }, [theme, navigation]);

  const [interviewDomains, setInterviewDomains] = useState([]);

  const loadInterviewDomains = useCallback(async () => {
    try {
      // 1️ Get all domain keys
      const allKeys = await AsyncStorage.getAllKeys();
      const interviewDomainKeys = allKeys.filter((key) =>
        key.startsWith('interviewDomain:')
      );
      const interviewDomainPairs = await AsyncStorage.multiGet(
        interviewDomainKeys
      );

      // 2️ Parse roadmap data
      const parsedInterviewDomains = interviewDomainPairs
        .map(([key, value]) => {
          try {
            return JSON.parse(value);
          } catch (err) {
            console.warn(`Error parsing ${key}`, err);
            return null;
          }
        })
        .filter((item) => item && item !== true); // skip invalid entries
      setInterviewDomains(parsedInterviewDomains);
    } catch (err) {
      console.error('Error loading roadmaps and skills:', err);
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      loadInterviewDomains();
    }, [loadInterviewDomains])
  );

  const styles = createdStyles(theme === 'dark');

  return (
    <ScrollView
      style={styles.container}
      showsVerticalScrollIndicator={false}
      showsHorizontalScrollIndicator={false}>
      <Text style={styles.label}>Bookmarks</Text>
      <Text style={styles.label}>Domains</Text>

      <FlatList
        data={interviewDomains}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        renderItem={({ item, index }) => (
          <HomeCardInterview
          roadmap={item}
            roadmapId={item.id}
            title={item.title}
            description={item.description}
            skillProgressText={'5/10 Completed'}
            skillProgress={0.5}
            onPress={() =>
              navigation.navigate('InterviewScreen', {
                interviewDomainTitle: item.title,
                interviewDomain: item,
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
  );
}

const createdStyles = (d) =>
  StyleSheet.create({
    container: {
      flex: 1,
      // marginTop: 20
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
    emptyText: {
      textAlign: 'center',
      color: '#555',
      marginTop: 40,
      fontSize: 16,
    },
    label: {
      fontSize: 18,
      fontWeight: '600',
      color: d ? '#ccc' : '#333',
      margin: 10,
    },
  });
