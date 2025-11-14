// statusHandler.js

const statusStore = {
  questionStatus: {},
  skillStatus: {},
  domainStatus: {},
};

function setQuestionStatus(id, status) {
  statusStore.questionStatus[id] = status;
}

function getQuestionStatus(id) {
  return statusStore.questionStatus[id] || null;
}

function setSkillStatus(id, status) {
  statusStore.skillStatus[id] = status;
}

function getSkillStatus(id) {
  return statusStore.skillStatus[id] || null;
}

function setDomainStatus(domainId, status) {
  const key = `interviewDomain:status:${domainId}`;
  try{
    await AsyncStorage.
  }
}

async function getDomainStatus(domainId) {
  const key = `interviewDomain:status:${domainId}`;
  try {
    const data = await AsyncStorage.getItem(key);
    return data || null;
  } catch (error) {
    console.error('Error fetching domain status:', error);
    return null;
  }
}
const StatusHandler = {
  setQuestionStatus,
  getQuestionStatus,
  setSkillStatus,
  getSkillStatus,
  setDomainStatus,
  getDomainStatus,
};

export default StatusHandler;
