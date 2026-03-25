import { setCurrentUser } from '../state.js';
import { loadUserData } from '../utils/storage.js';
import { showScreen } from '../ui.js';
import { updateHomeDisplay } from './home.js';

export function initLoginScreen() {
  const btnLogin = document.getElementById("btn-login");
  const usernameInput = document.getElementById("username");

  btnLogin.addEventListener("click", () => {
    const username = usernameInput.value.trim();
    if (username === "") {
      alert("名前を入力してください！");
      return;
    }

    setCurrentUser(username);
    loadUserData(username);

    // ホーム画面の表示を更新して移動
    document.getElementById("display-username").textContent = username;
    updateHomeDisplay();
    showScreen("home");
  });
}
