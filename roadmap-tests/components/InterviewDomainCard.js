import React, { useState, useEffect, useContext, useCallback } from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { ProgressBar } from 'react-native-paper';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { ThemeContext } from '../ThemeContext';
import { useFocusEffect } from '@react-navigation/native';
import { getInterviewSkillStatus,STATUS_DONE } from '../API/StorageAPI';

export default function HomeCardInterview({
  roadmap,
  roadmapId,
  title,
  description,
  skillProgress,
  skillProgressText,
  onPress,
}) {
  const { theme } = useContext(ThemeContext);
const [progress, setProgress] = useState();
  const styles = createdStyles(theme === 'dark');
  useFocusEffect(
    useCallback(async () => {
      if (roadmap.contents){
        const arr = [];
        for (const skill of roadmap.contents) {
          const data = await getInterviewSkillStatus(skill.interviewSkillId);
          if (data) arr.push(data);
        }
        const pro = arr.filter((ele) => ele == STATUS_DONE);
        setProgress(pro.length/arr.length);
      }
    }, [])
  );

  return (
    <View style={styles.cardWrapper}>
      <View style={styles.card}>
        <Text style={styles.title}>{title}</Text>
        {description ? (
          <Text style={styles.description}>{description}</Text>
        ) : null}

        <View style={styles.progressRow}>
          <View style={{ flex: 1, paddingRight: 10 }}>
            <Text style={styles.progressTextDim}>{skillProgressText}</Text>
            <ProgressBar
              progress={progress}
              color="#0077cc"
              style={styles.progressBar}
            />
          </View>
          <Pressable style={styles.ctaButton} onPress={onPress}>
            <Ionicons
              name="caret-forward-outline"
              size={24}
              style={{ margin: 10 }}
              color={theme === 'dark' ? '#fff' : '#fff'}
            />
          </Pressable>
        </View>
      </View>
    </View>
  );
}

const createdStyles = (d) =>
  StyleSheet.create({
    cardWrapper: {
      marginBottom: 20,
      overflow: 'visible',
    },
    card: {
      borderRadius: 18,
      backgroundColor: d ? '#222' : '#fff',
      padding: 18,
      shadowColor: d ? '#000' : '#000',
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
      color: d ? '#eee' : '#111',
      marginBottom: 4,
    },
    description: {
      fontSize: 15,
      color: d ? '#999' : '#555',
      marginBottom: 14,
      lineHeight: 20,
    },
    progressBar: {
      width: '100%',
      height: 8,
      borderRadius: 5,
      backgroundColor: '#E0E0E0',
      marginTop: 10,
    },
    progressRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    progressTextDim: {
      width: '100%',
      fontWeight: 500,
      fontSize: 13,
      color: '#777',
    },
    ctaButton: {
      backgroundColor: '#0077cc',
      borderRadius: '50%',
      width: 44,
      height: 44,
      justifyContent: 'center',
      alignItems: 'center',
    },
    ctaText: {
      color: '#fff',
      fontWeight: '600',
      fontSize: 14,
    },
  });
