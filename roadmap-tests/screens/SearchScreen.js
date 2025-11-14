import React, { useState, useEffect, useContext, useRef } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  SectionList,
  TouchableOpacity,
  Button,
} from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { SearchIndex } from '../data/SearchIndexData.js';
import { ThemeContext } from '../ThemeContext';
import { MenuModal } from '../components/MenuModal';
import {
  loadRecentSearches,
  saveRecentSearches,
  clearRecent,
} from '../DataLoader';
export default function SearchScreen({ navigation }) {
  const { theme } = useContext(ThemeContext);
  const [query, setQuery] = useState('');
  const [sections, setSections] = useState([]);
  const [recent, setRecent] = useState([]);
  const [fillerSections, setFillerSections] = useState([]);
  const [focused, setFocused] = useState(false);

  const queryRef = useRef(query);
  const focusedRef = useRef(focused);
  const inputRef = useRef(null);

  useEffect(() => {
    queryRef.current = query;
  }, [query]);

  useEffect(() => {
    focusedRef.current = focused;
  }, [focused]);

  useEffect(() => {
    (async () => {
      const stored = await loadRecentSearches();
      setRecent(stored);
    })();
  }, []);

  useEffect(() => {
    navigation.setOptions({
      headerShown: true,
      title: 'Search',
      headerRight: () => <MenuModal navigation={navigation} />,
      headerStyle: {
        // height: 120, // 👈 Increase header height
        backgroundColor: theme === 'dark' ? '#111' : '#fff',
      },
      headerTitleStyle: {
        fontSize: 28, // 👈 Large title font
        color: theme === 'dark' ? '#ddd' : '#333',
      },
      headerTitleAlign: 'left',
    });
  }, [theme, navigation]);
  useEffect(() => {
    const unsubscribe = navigation.getParent()?.addListener('tabPress', () => {
      if (queryRef.current != '') {
        setQuery('');
        setFocused(false);
        setSections([]);
      } 
     });

    return unsubscribe;
  }, [navigation]);

  useEffect(() => {
    const fillerSections = [];
    if (recent.length)
      fillerSections.push({
        title: 'Recent Searches:',
        data: recent,
      });
    fillerSections.push({
      title: 'Popular:',
      data: [
        { id: 'react', title: 'React', type: 'skill' },
        { id: 'kubernetes', title: 'Kubernetes', type: 'skill' },
        { id: 'aws-basics', title: 'AWS Basics', type: 'skill' },
        { id: 'what-is-react', title: 'What is React?', type: 'question' },
        { id: 'docker', title: 'Docker', type: 'skill' },
      ],
    });
    setFillerSections(fillerSections);
  }, [recent]);

  useEffect(() => {
    const t = setTimeout(() => {
      const q = query.trim().toLowerCase();
      if (!q) {
        setSections([]);
        return;
      }

      const skills = Object.keys(SearchIndex)
        .filter((key) => SearchIndex[key].type === 'skill')
        .filter((key) => key.toLowerCase().includes(q));

      const roadmaps = Object.keys(SearchIndex)
        .filter((key) => SearchIndex[key].type === 'roadmap')
        .filter((key) => key.toLowerCase().includes(q));

      const questions = Object.keys(SearchIndex)
        .filter((key) => SearchIndex[key].type === 'question')
        .filter((key) => key.toLowerCase().includes(q));

      const newSections = [];
      if (skills.length) newSections.push({ title: 'Skills', data: skills });
      if (roadmaps.length)
        newSections.push({ title: 'Roadmaps', data: roadmaps });
      if (questions.length)
        newSections.push({ title: 'Questions', data: questions });
      setSections(newSections);
    }, 100);

    return () => clearTimeout(t);
  }, [query]);

  const clear = () => setQuery('');

  const renderItem = ({ item }) => {
    const { id, type } = SearchIndex[item];
    return (
      <TouchableOpacity
        style={styles.item}
        onPress={() => {
          if (type === 'skill')
            navigation.navigate('SkillDetail', { skill: { id } });
          else if (type === 'roadmap')
            navigation.navigate('RoadmapScreen', {
              roadmap: { id },
              roadmapTitle: item,
            });
          else if (type === 'question')
            navigation.navigate('QuestionScreen', { question: { id } });
          setTimeout(() => {
            setRecent((prev) => {
              const exists = prev.find((r) => r.id === id);
              if (exists) return prev;
              const updated = [{ id, title: item, type }, ...prev.slice(0, 4)];
              saveRecentSearches(updated); // fire and forget
              return updated;
            });
            setQuery('');
            setFocused(false);
            setSections([]);
          }, 100);
        }}>
        <Text style={styles.itemText}>{item}</Text>
        <Ionicons name="chevron-forward" size={18} style={styles.itemIcon} />
      </TouchableOpacity>
    );
  };

  const renderFillerItem = ({ item }) => {
    return (
      <TouchableOpacity
        style={styles.item}
        onPress={() => {
          const type = item.type;
          const id = item.id;
          if (type === 'skill')
            navigation.navigate('SkillDetail', { skill: { id } });
          else if (type === 'roadmap')
            navigation.navigate('RoadmapScreen', {
              roadmap: { id },
              roadmapTitle: item,
            });
          else if (type === 'question')
            navigation.navigate('QuestionScreen', { question: { id } });
        }}>
        <Text style={styles.itemText}>{item.title}</Text>
        <Ionicons name="search" size={18} style={styles.itemIcon} />
      </TouchableOpacity>
    );
  };
  const renderSectionHeader = ({ section: { title } }) => (
    <View style={styles.sectionHeaderContainer}>
      <Text style={styles.sectionHeader}>{title}</Text>
      {title === 'Recent Searches:' && (
        <TouchableOpacity
          onPress={async () => {
            await clearRecent();
            setRecent([]);
          }}
          style={styles.clearButton}>
          <Text style={styles.clearButtonText}>Clear</Text>
        </TouchableOpacity>
      )}
    </View>
  );

  const showPlaceholder = !query && !focused;
  const styles = getStyles(theme === 'dark');
  return (
    <View style={styles.wrapper}>
      <View style={styles.container}>
        <View style={[styles.searchBox, focused && styles.searchBoxFocused]}>
          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder={
              showPlaceholder ? 'Questions, Roadmaps, Skills...' : ''
            }
            placeholderTextColor={'#888'}
            style={styles.input}
            // autoFocus = {true}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            returnKeyType="search"
          />
          {query ? (
            <TouchableOpacity onPress={clear} style={styles.clearBtn}>
              <Ionicons name="close-circle" size={18} style={styles.icon} />
            </TouchableOpacity>
          ) : (
            <Ionicons name="search" size={20} style={styles.icon} />
          )}
        </View>
        {query === '' ? (
          <SectionList
            sections={fillerSections}
            keyExtractor={(item, index) => item.id + index}
            renderItem={renderFillerItem}
            renderSectionHeader={renderSectionHeader}
            contentContainerStyle={styles.list}
            keyboardShouldPersistTaps="handled"
            
        showsVerticalScrollIndicator={false}
        showsHorizontalScrollIndicator={false}  
          />
        ) : (
          <SectionList
            sections={sections}
            keyExtractor={(item) => item}
            renderItem={renderItem}
            renderSectionHeader={renderSectionHeader}
            contentContainerStyle={styles.list}
            keyboardShouldPersistTaps="handled"
            ListEmptyComponent={
              query !== '' && (
                <Text style={styles.emptyText}>No results found.</Text>
              )
            }
          />
        )}
      </View>
    </View>
  );
}

const getStyles = (d) =>
  StyleSheet.create({
    wrapper: { flex: 1, backgroundColor: d ? '#111' : '#f5f6fa' },
    container: {
      flex: 1,
      backgroundColor: d ? '#111' : '#f5f6fa',
      // padding: 15,
    },
    title: {
      fontSize: 26,
      fontWeight: '700',
      color: d ? '#eee' : '#222',
    },
    searchBox: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: d ? '#222' : '#fff',
      paddingHorizontal: 16,
      height: 50,
      borderRadius: 12,
      borderColor: '#fff',
      shadowColor: d ? '#000' : '#222',
      shadowOpacity: 0.05,
      shadowRadius: 10,
      shadowOffset: { width: 0, height: 4 },
      elevation: 2,
      // marginBottom: 20,
      margin: 16,
    },
    searchBoxFocused: {
      shadowOpacity: 0.1,
      shadowRadius: 12,
      elevation: 3,
    },
    icon: { opacity: 0.6, color: d ? '#fff' : '' },
    input: {
      flex: 1,
      fontSize: 18,
      fontWeight: '500',
      color: d ? '#ddd' : '#111',
      borderWidth: 0,
      outlineWidth: 0,
      outlineStyle: 'none',
    },
    clearBtn: { padding: 6 },
    list: { marginHorizontal: 16 },
    item: {
      paddingVertical: 16,
      paddingHorizontal: 16,
      backgroundColor: d ? '#181818' : '#fff',
      borderRadius: 5,
      marginVertical: 3,
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      shadowColor: d ? '#000' : '#000',
      shadowOpacity: 0.03,
      shadowRadius: 6,
      shadowOffset: { width: 0, height: 3 },
      elevation: 2,
    },
    itemText: {
      fontWeight: '500',
      fontSize: 16,
      flexShrink: 1,
      color: d ? '#ddd' : '#333',
    },
    itemIcon: {
      opacity: 0.6,
      color: d ? '#fff' : '#000',
    },
    sectionHeader: {
      fontSize: 18,
      fontWeight: '600',
      color: d ? '#ccc' : '#555',
      marginTop: 4,
      marginBottom: 8,
      // marginHorizontal: 16,
    },
    emptyText: {
      textAlign: 'center',
      color: '#555',
      marginTop: 40,
      fontSize: 16,
    },
    header: {
      marginBottom: 20,

      paddingHorizontal: 15,
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      // marginRight: 18,
      // marginBottom: 12,
    },
    modalOverlay: {
      flex: 1,
      backgroundColor: 'rgba(0,0,0,0.1)',
      justifyContent: 'flex-start',
      alignItems: 'flex-end',
      paddingTop: 60,
      paddingRight: 15,
    },
    menuContainer: {
      backgroundColor: d ? '#222' : '#fff',
      borderRadius: 10,
      width: 160,
      shadowColor: '#000',
      shadowOpacity: 0.1,
      shadowRadius: 10,
      elevation: 6,
      overflow: 'hidden',
    },
    menuItem: {
      paddingVertical: 14,
      paddingHorizontal: 18,
      borderBottomWidth: 1,
      borderColor: d ? '#333' : '#eee',
    },
    menuText: {
      fontSize: 16,
      color: d ? '#eee' : '#333',
    },
    sectionHeaderContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginTop: 8,
      marginBottom: 8,
    },
    sectionHeader: {
      fontSize: 18,
      fontWeight: '600',
      color: d ? '#ccc' : '#555',
    },
    clearButton: {
      paddingVertical: 4,
      paddingHorizontal: 10,
      backgroundColor: d ? '#181818' : '#e9e9e9',
      borderRadius: 8,
    },
    clearButtonText: {
      fontSize: 13,
      color: d ? '#ddd' : '#333',
      fontWeight: '500',
    },
  });
