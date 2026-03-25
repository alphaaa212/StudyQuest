import { state, updateUserData } from "../state.js";
import { showScreen } from "../ui.js";
import { saveData } from "../utils/storage.js";
import { updateHomeDisplay } from "./home.js";

export function finishStudy(
  isSuccess,
  currentMode,
  timerSeconds,
  defeatedEnemies = [],
) {
  const { userData } = state;
  let expGained = 0;
  let timePlayed = 0;

  if (currentMode === "free") {
    expGained = timerSeconds;
    timePlayed = timerSeconds;
  } else if (currentMode === "quick") {
    if (isSuccess) {
      expGained = 300;
      timePlayed = 300;
    } else {
      expGained = 0;
      timePlayed = 300 - timerSeconds;
    }
  }

  // 倒した敵に応じたボーナスEXPを追加
  const battleExp = defeatedEnemies.reduce(
    (sum, enemy) => sum + enemy.hp / 2,
    0,
  );
  expGained += Math.floor(battleExp);

  userData.totalTime += timePlayed;
  userData.exp += expGained;

  showScreen("result");
  document.getElementById("result-time").textContent = Math.floor(
    timePlayed / 60,
  );
  document.getElementById("result-exp").textContent = expGained;

  let nextLevelExp = userData.level * 10;
  const levelUpMsg = document.getElementById("level-up-message");
  levelUpMsg.classList.add("hidden");

  while (userData.exp >= nextLevelExp) {
    userData.level++;
    userData.exp -= nextLevelExp;
    levelUpMsg.classList.remove("hidden");
    nextLevelExp = userData.level * 10;
  }

  generateLog(timePlayed, isSuccess, currentMode, defeatedEnemies);
  saveData();
}

function generateLog(timePassed, isSuccess, currentMode, defeatedEnemies) {
  const logBox = document.getElementById("result-log");
  logBox.innerHTML = "";
  let finalLogHTML = `<p>【冒険の記録】</p>`;

  if (!isSuccess && currentMode === "quick") {
    document.getElementById("result-title").textContent = "無念の撤退...";
    finalLogHTML += `<p>強敵の気配に恐れをなし、逃げ出してしまった...</p>`;
    finalLogHTML += `<p>経験値や戦利品は得られなかった。</p>`;
  } else {
    document.getElementById("result-title").textContent = "冒険の結果";
    finalLogHTML += `<p>あなたが集中している間に...</p>`;

    if (defeatedEnemies.length > 0) {
      finalLogHTML += `<p>立ちはだかる魔物たちを撃破した！</p>`;
      defeatedEnemies.forEach((enemy) => {
        finalLogHTML += `<p>・${enemy.name}を倒し、${enemy.reward}を手に入れた！</p>`;
      });
    } else {
      finalLogHTML += `<p>魔物は倒せなかったが、少しは成長することができた。</p>`;
    }

    const events = [
      "冒険の記録を丁寧にノートにまとめた！",
      "薬草を見つけた！体力が回復した。",
      "集中力が研ぎ澄まされている...！",
    ];

    const randomIndex = Math.floor(Math.random() * events.length);
    finalLogHTML += `<p>・${events[randomIndex]}</p>`;
  }

  logBox.innerHTML = finalLogHTML;
}

export function initResultScreen() {
  const btnBackHome = document.getElementById("btn-back-home");
  btnBackHome.addEventListener("click", () => {
    updateHomeDisplay();
    showScreen("home");
  });
}
