// アプリケーション全体の状態管理
export const defaultData = {
  totalTime: 0,
  level: 1,
  exp: 0,
  streak: 0,
  lastDate: null,
  condition: "ふつう",
};

export const state = {
  currentUser: "",
  userData: { ...defaultData }
};

export function setCurrentUser(username) {
  state.currentUser = username;
}

export function setUserData(data) {
  Object.assign(state.userData, data);
}

export function updateUserData(updates) {
  Object.assign(state.userData, updates);
}

export function resetUserData() {
  Object.assign(state.userData, defaultData);
}
