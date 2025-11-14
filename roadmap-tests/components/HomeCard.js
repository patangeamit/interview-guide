import React, { useState, useEffect, useContext } from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { ProgressBar } from 'react-native-paper';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {ThemeContext} from '../ThemeContext'
export default function HomeCard({
  roadmapId,
  title,
  description,
  status,
  skillProgress,
  skillProgressText,
  onPress,
  marked,
}) {
    const {theme} = useContext(ThemeContext)

  const [bookmarked, setBookmarked] = useState(marked);
// console.log({status})
useEffect(() => {
  async function updateBookmarkStatus() {
    try {
      const key = `user:roadmap:${roadmapId}`;
      if (bookmarked === true) {
        await AsyncStorage.setItem(key, 'Bookmarked');
      } else if (bookmarked === false) {
        await AsyncStorage.removeItem(key);
      }
    } catch (error) {
      console.log('Error updating roadmap bookmark:', error);
    }
  }
  updateBookmarkStatus();
}, [bookmarked, roadmapId]);
const styles = createdStyles(theme === "dark");
  return (
    <View style={styles.cardWrapper}>
      {status==="Bookmarked" &&
      <Pressable
        style={styles.bookmarkBtn}
        onPress={() => setBookmarked(!bookmarked)}
      >
        <Ionicons
          name={bookmarked ? 'bookmark' : 'bookmark-outline'}
          size={22}
          color={bookmarked ? '#0077cc' : '#888'}
        />
        
      </Pressable>} 
      <Pressable
        style={({ pressed }) => [
          styles.card,
          pressed && { transform: [{ scale: 0.98 }] },
        ]}
        // onPress={onPress}
      >
        <Text style={styles.title}>{title}</Text>
        {description ? (
          <Text style={styles.description}>{description}</Text>
        ) : null}

        <View style={styles.statsRow}>
          <Text style={styles.progressText}>
            {(skillProgress * 100).toFixed(0)}% Finished
          </Text>
          <Text style={styles.progressTextDim}>{skillProgressText}</Text>
        </View>

        <ProgressBar
          progress={skillProgress}
          color="#0077cc"
          style={styles.progressBar}
        />

        <View style={styles.footer}>
          <Pressable style={styles.ctaButton} onPress={onPress}>
            <Text style={styles.ctaText}>
              {skillProgress === 0 ? 'Begin' : 'Continue'}
            </Text>
          </Pressable>
        </View>
      </Pressable>
    </View>
  );
}

const createdStyles = (d) => StyleSheet.create({
  cardWrapper: {
    marginBottom: 20,
    overflow: 'visible'
  },
  card: {
    borderRadius: 18,
    backgroundColor: d ? "#222" : '#fff',
    padding: 18,
    shadowColor: d ? "#000" : '#000',
    shadowOpacity: 0.08,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
    elevation: 2,
  },
  bookmarkBtn: {
    position: 'absolute',
    top: 14,
    right: 18,
    zIndex: 2,
    padding: 6,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: d ? "#eee" : '#111',
    marginBottom: 4,
  },
  description: {
    fontSize: 15,
    color: d ? "#999" : '#555',
    marginBottom: 14,
    lineHeight: 20,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  progressText: {
    fontSize: 14,
    color: '#0077cc',
    fontWeight: '600',
  },
  progressTextDim: {
    fontSize: 13,
    color: '#777',
  },
  progressBar: {
    height: 8,
    borderRadius: 5,
    backgroundColor: '#E0E0E0',
  },
  footer: {
    alignItems: 'flex-end',
    marginTop: 14,
  },
  ctaButton: {
    backgroundColor: '#0077cc',
    paddingVertical: 8,
    paddingHorizontal: 18,
    borderRadius: 20,
  },
  ctaText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 14,
  },
});
