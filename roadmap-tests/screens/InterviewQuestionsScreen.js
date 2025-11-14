import React, { useState, useEffect, useContext, useRef, useCallback } from 'react';
import {
  ScrollView,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Linking,
  Dimensions,
} from 'react-native';
import {
  getBookmarked,
  saveBookmarked,
  getQuestions,
  getQuestionsAmount,  
  getStatuses,
  saveStatuses,
  getRecentQuestionIndex,
  saveRecentQuestionIndex,
  STATUS_DONE,
  STATUS_IN_PROGRESS
} from '../API/StorageAPI';
import {refreshProgress} from '../components/InterviewSkillCard';
import { ThemeContext } from '../ThemeContext';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useFocusEffect } from '@react-navigation/native';

const { width, height } = Dimensions.get('window');

export default function InterviewQuestionsScreen({ route, navigation }) {
  let { interviewSkill } = route.params; // skill may be partial
  const [questions, setQuestions] = useState([]);
  const [index, setIndex] = useState(0);
  const [bookmarked, setBookmarked] = useState([false]);
  const [statuses, setStatuses] = useState([]);
  const statusesData = [STATUS_DONE, STATUS_IN_PROGRESS];
  const { theme, toggleTheme } = useContext(ThemeContext);
  
useFocusEffect(
  useCallback(() => {
    return () => {
      // On screen blur or unmount
      console.log("callback called")
      refreshProgress(interviewSkill, 20, false);
    };
  }, [])
);

  useEffect(() => {
    getBookmarked(interviewSkill.id, interviewSkill.n_questions)
      .then(setBookmarked)
      .catch((err) => console.error(err));
    getStatuses(interviewSkill.id, interviewSkill.n_questions)
      .then(setStatuses)
      .catch((err) => console.error(err));
  }, [interviewSkill.id, interviewSkill.n_questions]);

  useEffect(() => {
    navigation.setOptions({
      headerShown: true,
      title: interviewSkill.title,
    });
  }, [navigation, interviewSkill.title]);

  useEffect(() => {
    (async () => {
      const amount = await getQuestionsAmount(interviewSkill.id);
      const stored = await getQuestions(interviewSkill.id, Math.min(amount, 20));
      if (stored.length > 0) {
        setQuestions(stored);  
      }
    })();
  }, [interviewSkill.id]);

  // useEffect(() => {
  //   setIndex(interviewSkill.question_index);
  // }, [interviewSkill.question_index]);

  useEffect(() => {
    getRecentQuestionIndex(interviewSkill.id)
      .then(setIndex)
      .catch((err) => console.error(err));
  }, [interviewSkill.id]);

  const updateStatus = async (s, i) => {
    const curr = [...statuses];
    if (s == STATUS_DONE) curr[i] = STATUS_DONE;
    else curr[i] = STATUS_IN_PROGRESS;
    setStatuses(curr);
    await saveStatuses(interviewSkill.id, curr);
    //TODO: keep this in storage
  };

  const updateBookmark = async (index) => {
    const curr = [...bookmarked];
    curr[index] = !curr[index];
    setBookmarked(curr);
    await saveBookmarked(interviewSkill.id, curr);
  };
  const styles = createdStyles(theme === 'dark');

  const scrollRef = useRef(null);
  const screenWidth = Dimensions.get('window').width;

  const goToNext = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({
        x: (index + 1) * screenWidth,
        animated: true,
      });
    }
  };

  return (
    <ScrollView
      horizontal
      pagingEnabled
      showsHorizontalScrollIndicator={false}
      ref={scrollRef}>
      {questions.map((question, i) => {
        return (
          <View
            key={i}
            style={{
              width: Dimensions.get('window').width,
              justifyContent: 'center',
              alignItems: 'center',
              backgroundColor: '#fff',
            }}>
            <View style={styles.container}>
              <ScrollView
                showsVerticalScrollIndicator={false}
                showsHorizontalScrollIndicator={false}>
                <View
                  style={{
                    justifyContent: 'space-between',
                    flexDirection: 'row',
                  }}>
                  <Text style={styles.status}>Question {i + 1}</Text>
                  <TouchableOpacity
                    onPress={() => {
                      updateBookmark(i);
                    }}>
                    <Ionicons
                      name={bookmarked[i] ? 'bookmark' : 'bookmark-outline'}
                      style={{ margin: 15 }}
                      size={24}
                      color={theme == 'dark' ? '#fff' : '#555'}
                    />
                  </TouchableOpacity>
                </View>
                <Text style={styles.title}>
                  {question.title || question.id}
                </Text>

                <Text style={styles.description}>{question.description}</Text>

                <View style={styles.toggleContainer}>
                  {statusesData.map((s) => (
                    <TouchableOpacity
                      key={s}
                      style={[
                        styles.toggleButton,
                        statuses[i] === s && styles.toggleButtonActive,
                      ]}
                      onPress={() => updateStatus(s, i)}>
                      <Text
                        style={[
                          styles.toggleText,
                          statuses[i] === s && styles.toggleTextActive,
                        ]}>
                        {s}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>

                <Text style={styles.essay}>{question.essay}</Text>
                {question.links?.length > 0 && (
                  <View style={{ marginTop: 20 }}>
                    <Text style={styles.subHeader}>Links:</Text>
                    {question.links.map((link, i) => (
                      <Text
                        key={i}
                        style={styles.link}
                        onPress={() => Linking.openURL(link)}>
                        {link}
                      </Text>
                    ))}
                  </View>
                )}

                {question.relatedSkills?.length > 0 && (
                  <Text style={styles.related}>
                    Related Skills: {question.relatedSkills.join(', ')}
                  </Text>
                )}

                {question.relatedRoadmaps?.length > 0 && (
                  <Text style={styles.related}>
                    Related Roadmaps: {question.relatedRoadmaps.join(', ')}
                  </Text>
                )}
              </ScrollView>
            </View>
          </View>
        );
      })}
    </ScrollView>
  );
}

const createdStyles = (d) =>
  StyleSheet.create({
    container: {
      flex: 1,
      paddingHorizontal: 20,
      backgroundColor: d ? '#111' : '#fff',
    },
    title: {
      fontSize: 24,
      fontWeight: '700',
      marginBottom: 10,
      color: d ? '#fff' : '#000',
    },
    description: { fontSize: 16, marginBottom: 10, color: d ? '#ddd' : '#444' },
    essay: { fontSize: 14, marginBottom: 15, color: d ? '#ccc' : '#666' },
    status: {
      fontSize: 16,
      marginBottom: 6,
      marginTop: 12,
      color: '#0077cc',
      width: '50%',
    },
    related: { fontSize: 16, color: d ? '#eee' : '#555', marginTop: 10 },
    subHeader: {
      fontWeight: '600',
      fontSize: 16,
      marginBottom: 5,
      color: d ? '#fff' : '#000',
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

    saveButton: {
      flex: 1,
      paddingVertical: 10,
      marginHorizontal: 5,
      borderRadius: 8,
      backgroundColor: d ? '#333' : '#eee',
      alignItems: 'center',
      marginBottom: 10,
    },
    saveButtonActive: { backgroundColor: '#0077cc' },
    toggleText: { color: d ? '#ccc' : '#333', fontWeight: '500' },
    toggleTextActive: { color: '#fff' },
    link: {
      color: '#2b72ff',
      textDecorationLine: 'underline',
      marginBottom: 4,
    },
    fabContainer: {
      position: 'absolute',
      bottom: 30,
      left: 0,
      right: 0,
      flexDirection: 'row',
      justifyContent: 'space-between',
      paddingHorizontal: 20,
      zIndex: 1,
    },
    fab: {
      backgroundColor: '#0077cc',
      borderRadius: 40, // 50% of width/height for perfect circle
      width: 60,
      height: 60,
      justifyContent: 'center',
      alignItems: 'center',
      elevation: 5,
      shadowColor: '#000',
      shadowOpacity: 0.3,
      shadowOffset: { width: 0, height: 3 },
      shadowRadius: 4,
    },
    separator: {
      width: 1,
      height: '100%',
      backgroundColor: '#ccc',
      marginHorizontal: 20,
    },
  });
