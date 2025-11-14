import React, { useState } from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import SubSkill from './SubSkill';

const SkillCard = ({ skill, index, open, setOpen, nav }) => {
  const isOpen = open === index;

  return (
    <View>
      <View style={{ flexDirection: 'row' }}>
        {/* Main skill card */}
        <Pressable
          style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
          onPress={() => nav.navigate('SkillDetail', { skill })}
        >
          <View style={styles.headerRow}>
            <Text style={styles.header}>{skill.title}</Text>
          </View>

          <Text  numberOfLines={0}  style={styles.description}>
            {skill.description || 'No description available'}
          </Text>
        </Pressable>

        {/* Expand/Collapse icon */}
        {skill.subSkills?.length > 0 && (
          <Ionicons
            name={isOpen ? 'caret-up-outline' : 'caret-down-outline'}
            size={24}
            color="#111111"
            onPress={() => setOpen(isOpen ? null : index)}
            style={styles.icon}
          />
        )}
      </View>

      {/* Sub-skills */}
      {isOpen && skill.subSkills?.length > 0 && (
        <View style={styles.subSkillsWrapper}>
          {skill.subSkills.map((subSkillId) => (
            <SubSkill key={subSkillId} label={subSkillId} nav={nav} />
          ))}
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fad83e',
    minWidth: '40%',
    maxWidth: "100%", 
    borderColor: '#000',
    borderWidth: 2,
    borderRadius: 6,
    padding: 12,
    marginBottom: 8,
    shadowColor: '#000',
    shadowOpacity: 0.3,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 4,
    elevation: 2,
    flexDirection: 'row', flexWrap: 'wrap', alignItems: 'flex-start' 
  },
  cardPressed: {
    backgroundColor: '#ffe56e',
    elevation: 5,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 10,
  }, 
  header: {
    color: '#333333', 
    fontSize: 18,
    fontWeight: '500',
  },
  description: {
  color: '#555',
  fontSize: 14,
  marginTop: 4,
  flexShrink: 1,      // allows the text to shrink in a row layout
  flexWrap: 'wrap',   // makes sure long text wraps to next line
},

  icon: {
    marginTop: 20,
    marginBottom: 20,
    marginLeft: 8,
  },
  subSkillsWrapper: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 0,
    marginBottom: 15,
    justifyContent: 'flex-start',
  },
});

export default SkillCard;
