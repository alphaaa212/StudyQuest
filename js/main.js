import { initLoginScreen } from './screens/login.js';
import { initHomeScreen } from './screens/home.js';
import { initTimerScreen } from './screens/timer.js';
import { initResultScreen } from './screens/result.js';

// DOMが読み込まれたら初期化を開始
document.addEventListener("DOMContentLoaded", () => {
  initLoginScreen();
  initHomeScreen();
  initTimerScreen();
  initResultScreen();
});
