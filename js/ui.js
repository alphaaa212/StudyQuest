// 画面要素の取得
export const screens = {
  login: document.getElementById("login-screen"),
  home: document.getElementById("home-screen"),
  timer: document.getElementById("timer-screen"),
  result: document.getElementById("result-screen"),
};

// 画面を切り替える関数
export function showScreen(screenName) {
  Object.values(screens).forEach((screen) => screen.classList.remove("active"));
  if (screens[screenName]) {
    screens[screenName].classList.add("active");
  } else {
    console.error(`Screen "${screenName}" not found.`);
  }
}
