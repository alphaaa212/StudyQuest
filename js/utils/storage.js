import { state, setUserData, defaultData } from '../state.js';

export function getSaveKey(username) {
  return `rpgData_${username}`;
}

export function loadUserData(username) {
  const saveKey = getSaveKey(username);
  const data = JSON.parse(localStorage.getItem(saveKey)) || { ...defaultData };
  setUserData(data);
  return data;
}

export function saveData() {
  const saveKey = getSaveKey(state.currentUser);
  localStorage.setItem(saveKey, JSON.stringify(state.userData));
}
