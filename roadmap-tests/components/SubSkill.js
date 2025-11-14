import React from 'react';
import { Text, TouchableOpacity, StyleSheet , View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
const SubSkill = ({ label, nav }) => {
  return (
    <TouchableOpacity style={styles.container} onPress={()=>nav.navigate('SkillDetail', { skill: label })}>
      <Text style={styles.text}>{label}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fcb160',
    borderColor: '#000',
    borderWidth: 2,
    borderRadius: 6,
    padding: 10,
    marginRight: 6,
    marginBottom: 6,
    shadowColor: '#000',
    shadowOpacity: 0.3,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 4,
    elevation: 2,
  },
  text: {
    fontSize: 14,
    color: '#333',
    fontWeight: '500'
  },
});

export default SubSkill;
