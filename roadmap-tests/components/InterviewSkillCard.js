import React, { useState, useContext, useEffect, useCallback } from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { ThemeContext } from '../ThemeContext';
import { ProgressBar } from 'react-native-paper';
import Storage, {
  getStatuses,
  getQuestionsAmount,
  saveInterviewSkillStatus,
  STATUS_DONE,
  STATUS_IN_PROGRESS,
} from '../API/StorageAPI';

  export const refreshProgress = (interviewSkill, amount,setProgress) => {
    console.log("refresh progress called")
    getQuestionsAmount(interviewSkill.id).then((amount) => {
      getStatuses(interviewSkill.id, amount - 1).then((arr) => {
        const pro = arr.filter((x) => x === STATUS_DONE).length / arr.length;
        if(setProgress){

        setProgress(pro);
        }
        saveInterviewSkillStatus(
          interviewSkill.id,
          pro == 1 ? STATUS_DONE : STATUS_IN_PROGRESS
        );
      });   
    });
  };
export default function InterviewSkillCard({
  interviewDomain,
  interviewSkill,
  index,
  open,
  setOpen,
  nav,
}) {
  const [progress, setProgress] = useState(0);
  useFocusEffect(
    useCallback(() => {
      refreshProgress(interviewSkill.id, 20, setProgress);
    }, [interviewSkill.id])
  );
  const isOpen = open === index;
  const { theme } = useContext(ThemeContext);
  const styles = createdStyles(theme === 'dark');
  const d = theme === 'dark';
  return (
    <View style={{ width: '100%' }}>
      <Pressable
        style={({ pressed }) => [
          styles.cardWrapper,
          pressed && styles.cardPressed,
        ]}
        onPress={() =>
          nav.navigate('InterviewQuestionsScreen', {
            interviewSkill,
          })
        }>
        {/* Padding container for title + description */}
        <View style={styles.cardContent}>
          <View style={[styles.headerRow, { justifyContent: 'flex-start' }]}>
            <Text style={styles.header}>{interviewSkill.title}</Text>
          </View>

          <Text numberOfLines={0} style={styles.description}>
            {interviewSkill.description || 'No description available'}
          </Text>
        </View>

        {/* Progress bar INSIDE card wrapper but WITHOUT padding */}
        <View style={styles.progressContainer}>
          <ProgressBar
            progress={progress}
            color="#0077cc"
            style={styles.progressBar}
            // theme={{ colors: { track: d ? '#444' : '#ccc' } }}
          />
        </View>
      </Pressable>
    </View>
  );
}

const createdStyles = (d) =>
  StyleSheet.create({
    // Holds borders, background, shadows
    cardWrapper: {
      backgroundColor: d ? '#222' : '#eee',
      borderColor: d ? '#000' : '#ccc',
      borderWidth: 2,
      borderRadius: 6,
      shadowColor: '#000',
      shadowOpacity: 0.3,
      shadowOffset: { width: 0, height: 3 },
      shadowRadius: 4,
      elevation: 2,
      width: '100%',
      alignSelf: 'stretch',
      overflow: 'hidden', //
    },

    cardPressed: {
      backgroundColor: d ? '#111' : '#ddd',
      elevation: 5,
    },

    // Padding just for the text section
    cardContent: {
      padding: 12,
    },

    headerRow: {
      flexDirection: 'row',
      alignItems: 'center',
      elevation: 10,
    },

    header: {
      color: d ? '#fff' : '#000',
      fontSize: 18,
      fontWeight: '500',
    },

    description: {
      color: d ? '#eee' : '#111',
      fontSize: 14,
      marginTop: 4,
      flexShrink: 1,
      flexWrap: 'wrap',
    },

    // Progress bar stays aligned center with full width inside wrapper
    progressContainer: {
      width: '100%',
      justifyContent: 'center',
      // backgroundColor: d ? '#333' : '#eee',
      overflow: 'hidden',
    },
    progressBar: {
      height: 4,
    },
  });
