import React, { useState, useEffect } from 'react';
import Navigation from './Navigation';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Roadmaps } from './data/RoadmapsData'; // adjust path as needed
import { InterviewSkills } from './data/InterviewSkillsData';
import { InterviewDomains} from './data/InterviewDomainsData';
import { Skills } from './data/SkillsData';
import { Questions } from './data/QuestionsData';
import { ThemeProvider } from './ThemeContext';

const RECENT_KEY = 'recent:searches';
const ROADMAP_INIT = 'roadmap:init';
const SKILL_INIT = 'skill:init';
const INTERVIEW_SKILL_INIT = 'interviewSkill:init';
const INTERVIEW_DOMAIN_INIT = 'interviewDomain:init';
const QUESTION_INIT = 'question:init';
const INTERVIEW_SKILL_BOOKMARKED = 'interviewSkill:bookmarked';
const INTERVIEW_SKILL_STATUSES = 'interviewSkill:statuses';
const INTERVIEW_DOMAIN_RECENT_QUESTION_INDEX = 'interview:recentQuestionIndex';

export const loadData = async () => {
  try {
    // Load Roadmaps
    const roadmapCheck = await AsyncStorage.getItem(ROADMAP_INIT);
    if (!roadmapCheck) {
      console.log('Seeding Roadmaps...');
      for (const roadmap of Roadmaps) {
        await AsyncStorage.setItem(
          `roadmap:${roadmap.id}`,
          JSON.stringify(roadmap)
        );
      }
      await AsyncStorage.setItem(ROADMAP_INIT, 'true');
      console.log(`✅ ${Roadmaps.length} Roadmaps saved`);
    } else {
      console.log('Roadmaps already exist, skipping...');
    }

    // Load Skills
    const skillCheck = await AsyncStorage.getItem(SKILL_INIT);
    if (!skillCheck) {
      console.log('Seeding Skills...');
      for (const skill of Skills) {
        await AsyncStorage.setItem(`skill:${skill.id}`, JSON.stringify(skill));
      }
      await AsyncStorage.setItem(SKILL_INIT, 'true');
      console.log(`✅ ${Skills.length} Skills saved`);
    } else {
      console.log('Skills already exist, skipping...');
    }

    // Load Interview Skills
    const interviewSkillCheck = await AsyncStorage.getItem(
      INTERVIEW_SKILL_INIT
    );
    if (!interviewSkillCheck) {
      console.log('Seeding Interview Skills...');
      for (const interviewSkill of InterviewSkills) {
        await AsyncStorage.setItem(
          `interviewSkill:${interviewSkill.id}`,
          JSON.stringify(interviewSkill)
        );
      }
      await AsyncStorage.setItem(INTERVIEW_SKILL_INIT, 'true');
      console.log(`✅ ${InterviewSkills.length} Interview Skills saved`);
    } else {
      console.log('Interview skills already exist, skipping...');
    }

    // Load Interview Domains
    const interviewDomainCheck = await AsyncStorage.getItem(
      INTERVIEW_DOMAIN_INIT
    );
    if (!interviewDomainCheck) {
      console.log('Seeding Interview Domains...');
      for (const interviewDomain of InterviewDomains) {
        await AsyncStorage.setItem(
          `interviewDomain:${interviewDomain.id}`,
          JSON.stringify(interviewDomain)
        );
      }
      await AsyncStorage.setItem(INTERVIEW_DOMAIN_INIT, 'true');
      console.log(`${InterviewDomains.length} Interview Domains saved`);
    } else {
      console.log('Interview Domains already exist, skipping...');
    }

    // Load Questions
    const questionCheck = await AsyncStorage.getItem(QUESTION_INIT);
    if (!questionCheck) {
      console.log('Seeding Questions...');
      for (const question of Questions) {
        await AsyncStorage.setItem(
          `question:${question.id}`,
          JSON.stringify(question)
        );
      }
      await AsyncStorage.setItem(QUESTION_INIT, 'true');
      console.log(`✅ ${Questions.length} Questions saved`);
    } else {
      console.log('Questions already exist, skipping...');
    }

    console.log('Initialization complete.');
  } catch (error) {
    console.error('Error initializing AsyncStorage data:', error);
  }
};

export async function clearInitKeys() {
  try {
    const allKeys = await AsyncStorage.getAllKeys();
    const keysToRemove = allKeys.filter(
      (key) =>
        key.includes(ROADMAP_INIT) ||
        key.includes(SKILL_INIT) ||
        key.includes(INTERVIEW_SKILL_INIT) ||
        key.includes(QUESTION_INIT) ||
        key.includes(INTERVIEW_DOMAIN_INIT) ||

         
        key.includes(INTERVIEW_SKILL_BOOKMARKED) ||
        key.includes(INTERVIEW_SKILL_STATUSES) ||
        key.includes(INTERVIEW_DOMAIN_RECENT_QUESTION_INDEX)
    );
    if (keysToRemove.length > 0) { 
      await AsyncStorage.multiRemove(keysToRemove);
      console.log('Cleared init keys:', keysToRemove);
    } else {
      console.log('No init keys found.');
    }
  } catch (err) {
    console.error('Error clearing init keys:', err);
  }
}


export async function saveRecentSearches(recent) {
  try {
    await AsyncStorage.setItem(RECENT_KEY, JSON.stringify(recent));
  } catch (err) {
    console.log('Error saving recent searches:', err);
  }
}

export async function loadRecentSearches() {
  try {
    const stored = await AsyncStorage.getItem(RECENT_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch (err) {
    console.log('Error loading recent searches:', err);
    return [];
  }
}

export async function clearRecent(){
  await AsyncStorage.removeItem('recent:searches');
}