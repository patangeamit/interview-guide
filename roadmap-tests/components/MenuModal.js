import React, { useState, useEffect, useContext } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  SectionList,
  TouchableOpacity, 
  KeyboardAvoidingView,
  Platform,
  useColorScheme,
  Appearance,

} from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { SearchIndex } from '../data/SearchIndexData';
import { Modal } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { ThemeContext } from '../ThemeContext';
export function MenuModal({ navigation }) {
    const [menuVisible, setMenuVisible] = useState(false);
  const {theme } = useContext(ThemeContext);
  const styles = getStyles(theme === 'dark');
  return (<View>
        <TouchableOpacity onPress={() => setMenuVisible(true)}>
          <Ionicons name="chevron-down-outline" size={26} style={styles.icon}  />
        </TouchableOpacity>
    <Modal
      transparent
      visible={menuVisible}
      animationType="fade"
      onRequestClose={() => setMenuVisible(false)}>
      <TouchableOpacity
        style={styles.modalOverlay}
        activeOpacity={1}
        onPressOut={() => setMenuVisible(false)}>
        <View style={styles.menuContainer}>
          <TouchableOpacity
            style={styles.menuItem}
            onPress={() => {
              setMenuVisible(false);
              navigation.navigate('SettingsScreen');
            }}>
            <Text style={styles.menuText}>Settings</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.menuItem}
            onPress={() => {
              setMenuVisible(false);
              navigation.navigate('AboutScreen')
              // Placeholder for more options
            }}>
            <Text style={styles.menuText}>About</Text>
          </TouchableOpacity>
        </View>
      </TouchableOpacity>
    </Modal>
    </View>
  )
}

const getStyles = (d) => StyleSheet.create({
  wrapper: { flex: 1, backgroundColor: d ? "#111" : '#f5f6fa' },
  container: { flex: 1, marginTop: 20, backgroundColor: d ? "#111" : '#f5f6fa'},
  title: {
      fontSize: 26,
      fontWeight: '700',
      color: d ? '#eee' : '#222',
  },
  searchBox: {
    marginHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: d ? '#222' :  '#fff',
    paddingHorizontal: 16,
    height: 50,
    borderRadius: 12,
    borderColor: "#fff", 
    shadowColor: d ? "#000" : '#222',
    shadowOpacity: 0.05,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 2,
    marginBottom: 16,
  },
  searchBoxFocused: {
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 3,
  },
  icon: { opacity: 0.6, color: d? '#fff' : '' , marginRight: 16},
  input: {
    flex: 1,
    fontSize: 18,
    color: d ? '#ddd' : '#111', 
  }, 
  clearBtn: { padding: 6 },
  list: {  paddingHorizontal: 8 },
  item: {
    paddingVertical: 16,
    paddingHorizontal: 16,
    backgroundColor: d ? '#222' : '#fff',
    borderRadius: 10,
    marginVertical: 6,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    shadowColor: d ? '#000':'#000',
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
  itemIcon:{
    color:  d? "#fff" : "#000", 
  }, 
  sectionHeader: {
    fontSize: 18,
    fontWeight: '600',
    color: d ? '#ccc' : '#555', 
    marginTop: 24,
    marginBottom: 8,
    marginHorizontal: 16,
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
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-start',
    alignItems: 'flex-end',
    paddingTop: 60,
    paddingRight: 15,
  },
  menuContainer: {
    backgroundColor:d ? '#222': '#fff', 
    borderRadius: 10,
    width: 160,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 6,
    overflow: 'hidden'
  },
  menuItem: { 
    paddingVertical: 14,
    paddingHorizontal: 18,
    borderBottomWidth: 1,
    borderColor: d?'#333':  '#eee',
  },
  menuText: {
    fontSize: 16,
    color: d ? '#eee' : '#333',
  },
});
