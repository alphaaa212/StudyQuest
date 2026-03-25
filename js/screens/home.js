import { state } from '../state.js';
import { showScreen } from '../ui.js';
import { startStudy } from './timer.js';

export function updateHomeDisplay() {
  const { userData } = state;
  const totalMinutes = Math.floor(userData.totalTime / 60);
  const nextLevelExp = userData.level * 10;
  const expNeeded = nextLevelExp - userData.exp;

  document.getElementById("home-level").textContent = userData.level;
  document.getElementById("home-next-exp").textContent = expNeeded;
  document.getElementById("home-total-time").textContent = totalMinutes;
  document.getElementById("home-streak").textContent = userData.streak;
  document.getElementById("home-condition").textContent = userData.condition;
}

export function initHomeScreen() {
  const btnStartFree = document.getElementById("btn-start-free");
  const btnStartQuick = document.getElementById("btn-start-quick");

  btnStartFree.addEventListener("click", () => startStudy("free"));
  btnStartQuick.addEventListener("click", () => startStudy("quick"));
}
