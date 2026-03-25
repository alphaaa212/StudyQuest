import { showScreen } from "../ui.js";
import { formatTime } from "../utils/format.js";
import { finishStudy } from "./result.js";
import { state } from "../state.js";

let timerInterval = null;
let battleInterval = null;
let currentMode = "";
let timerSeconds = 0;
let battleCount = 0;
let currentEnemy = null;
let currentEnemyHp = 0;
let defeatedEnemies = [];

const IMAGE_PATH = "images/";

const enemies = [
  {
    name: "ゴースト",
    sprite: IMAGE_PATH + "character_monster_ghost_white.png",
    hp: 30,
    reward: "透き通った布",
  },
  {
    name: "ミミック",
    sprite: IMAGE_PATH + "character_monster_mimic_purple.png",
    hp: 50,
    reward: "古い金貨",
  },
  {
    name: "魔女",
    sprite: IMAGE_PATH + "character_monster_majo_02_green.png",
    hp: 40,
    reward: "妖精の粉",
  },
  {
    name: "モンスター（トレント）",
    sprite: IMAGE_PATH + "character_monster_treant_02_green.png",
    hp: 60,
    reward: "丈夫な枝",
  },
  {
    name: "ドラゴン",
    sprite: IMAGE_PATH + "character_monster_dragon_03_red.png",
    hp: 100,
    reward: "竜の鱗",
  },
];

function updateEnemyHpBar() {
  const hpPercent = (currentEnemyHp / currentEnemy.hp) * 100;
  document.getElementById("enemy-hp-fill").style.width = `${hpPercent}%`;
}

function spawnEnemy() {
  currentEnemy = enemies[Math.floor(Math.random() * enemies.length)];
  currentEnemyHp = currentEnemy.hp;
  document.getElementById("enemy-name").textContent = currentEnemy.name;
  document.querySelector("#battle-enemy .char-sprite").src = currentEnemy.sprite;
  
  updateEnemyHpBar();
  updateBattleMessage(`${currentEnemy.name}が現れた！ HP: ${currentEnemyHp}`);
}

function updateBattleMessage(msg) {
  document.getElementById("battle-message").textContent = msg;
}

function performAttack() {
  const isHeroTurn = battleCount % 2 === 0;
  const isMagic = Math.floor(battleCount / 2) % 2 === 1;
  const heroEl = document.getElementById("battle-hero");
  const enemyEl = document.getElementById("battle-enemy");
  const enemyName = currentEnemy.name;
  const username = state.currentUser || "あなた";

  if (isHeroTurn) {
    const damage = isMagic ? 15 : 10;
    const actionName = isMagic ? "魔法を唱えた！" : "攻撃！";
    currentEnemyHp -= damage;
    if (currentEnemyHp < 0) currentEnemyHp = 0;

    heroEl.classList.add("animate-attack-hero");
    updateBattleMessage(`${username}の${actionName} ${enemyName}に${damage}ダメージ！ (残りHP: ${currentEnemyHp})`);
    
    setTimeout(() => {
      heroEl.classList.remove("animate-attack-hero");
      enemyEl.classList.add("animate-damage");
      updateEnemyHpBar();
      setTimeout(() => {
        enemyEl.classList.remove("animate-damage");
        if (currentEnemyHp <= 0) {
          updateBattleMessage(`${enemyName}を倒した！`);
          defeatedEnemies.push({ ...currentEnemy });
          setTimeout(spawnEnemy, 1000);
        }
      }, 300);
    }, 300);
  } else {
    enemyEl.classList.add("animate-attack-enemy");
    updateBattleMessage(`${enemyName}の攻撃！ ${username}は身をかわした！`);
    setTimeout(() => {
      enemyEl.classList.remove("animate-attack-enemy");
      heroEl.classList.add("animate-damage");
      setTimeout(() => heroEl.classList.remove("animate-damage"), 300);
    }, 300);
  }
  battleCount++;
}

export function startStudy(mode) {
  currentMode = mode;
  battleCount = 0;
  defeatedEnemies = [];
  
  const username = state.currentUser || "あなた";
  document.getElementById("hero-name").textContent = username;

  if (mode === "free") {
    timerSeconds = 0;
    document.getElementById("timer-title").textContent = "冒険中...（フリー）";
  } else if (mode === "quick") {
    timerSeconds = 5 * 60;
    document.getElementById("timer-title").textContent =
      "強敵に挑む！（5分間）";
  }

  document.getElementById("timer-display").textContent =
    formatTime(timerSeconds);
  showScreen("timer");
  spawnEnemy();

  // 5秒ごとにバトルアクションを発生させる
  battleInterval = setInterval(() => {
    performAttack();
  }, 5000);

  timerInterval = setInterval(() => {
    if (mode === "free") {
      timerSeconds++;
    } else if (mode === "quick") {
      timerSeconds--;
      if (timerSeconds <= 0) {
        stopIntervals();
        finishStudy(true, currentMode, timerSeconds, defeatedEnemies);
      }
    }
    document.getElementById("timer-display").textContent =
      formatTime(timerSeconds);
  }, 1000);
}

function stopIntervals() {
  clearInterval(timerInterval);
  clearInterval(battleInterval);
}

export function handleEndClick() {
  stopIntervals();

  if (currentMode === "quick" && timerSeconds > 0) {
    finishStudy(false, currentMode, timerSeconds, defeatedEnemies);
  } else {
    finishStudy(true, currentMode, timerSeconds, defeatedEnemies);
  }
}

export function initTimerScreen() {
  const btnEndStudy = document.getElementById("btn-end-study");
  btnEndStudy.addEventListener("click", handleEndClick);
}
