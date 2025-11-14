import React, { useState, useEffect, useContext } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';


export const STATUS_DONE = 'Done';
export const STATUS_IN_PROGRESS = 'In progress';
export async function getBookmarked(skillId, nQuestions) {
  const key = `interviewSkill:bookmarked:${skillId}`;
  const data = await AsyncStorage.getItem(key);
  if (data) return JSON.parse(data);

  const arr = Array(nQuestions).fill(false);
  await AsyncStorage.setItem(key, JSON.stringify(arr));
  return arr;
}

export async function saveBookmarked(skillId, arr) {
  const key = `interviewSkill:bookmarked:${skillId}`;
  await AsyncStorage.setItem(key, JSON.stringify(arr));
}

export async function getQuestions(skillId, limit = 20) {
  const stored = [];
  for (let i = 1; i <= limit; i++) {
    const key = `question:${skillId}:${String(i).padStart(2, '0')}`;
    const curr = await AsyncStorage.getItem(key);
    if (!curr) break;
    stored.push(JSON.parse(curr));
  }
  return stored;
}

export async function getQuestionsAmount(skillId, max = 100) {
  let amount = 0;
  for (let i = 1; i < max; i++) {
    const key = `question:${skillId}:${String(i).padStart(2, '0')}`;
    const curr = await AsyncStorage.getItem(key);
    amount++
    if (!curr) break;
  }
  return amount;
}

export async function getStatuses(skillId, nQuestions) {
  const key = `interviewSkill:statuses:${skillId}`;
  const data = await AsyncStorage.getItem(key);

  if (data) return JSON.parse(data);
  const arr = Array(nQuestions).fill(STATUS_IN_PROGRESS);
  await AsyncStorage.setItem(key, JSON.stringify(arr));
  return arr;
}

export async function saveStatuses(skillId, arr) {
  const key = `interviewSkill:statuses:${skillId}`;
  await AsyncStorage.setItem(key, JSON.stringify(arr));
}

export async function getRecentQuestionIndex(skillId){
  const key = `interview:recentQuestionIndex:${skillId}`;
  const data = await AsyncStorage.getItem(key);

  if(data) return JSON.parse(data); 
  AsyncStorage.setItem(key, parseInt(0));
  return 0;
}

export async function saveRecentQuestionIndex(skillId, index){
  const key = `interview:recentQuestionIndex:${skillId}`;
  await AsyncStorage.setItem(key, index)
}

export async function saveInterviewSkillStatus(skillId, status){
  const key = `interviewSkill:skillStatus:${skillId}`;
  if (status) await AsyncStorage.setItem(key, status);
}

export async function getInterviewSkillStatus(skillId){
  const key = `interviewSkill:skillStatus:${skillId}`;
  const data = await AsyncStorage.getItem(key);
  if (data) return data
}

export default Storage = {
  getInterviewSkillStatus: getInterviewSkillStatus,
}