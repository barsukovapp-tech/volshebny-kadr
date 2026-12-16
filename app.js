// ===== Настройки (заполняются при запуске) =====
const METRIKA_ID = 115136299;

// Заказы принимает Яндекс Форма (встроена в блок #order).
// Прежняя версия со своей формой и Робокассой лежит в папке backup-own-form.

const $ = (s, el = document) => el.querySelector(s);
const goal = name => { try { if (METRIKA_ID && window.ym) ym(METRIKA_ID, "reachGoal", name); } catch (e) {} };

// ----- Метрика -----
if (METRIKA_ID) {
  (function (m, e, t, r, i, k, a) { m[i] = m[i] || function () { (m[i].a = m[i].a || []).push(arguments) }; m[i].l = 1 * new Date(); k = e.createElement(t), a = e.getElementsByTagName(t)[0], k.async = 1, k.src = r, a.parentNode.insertBefore(k, a) })(window, document, "script", "https://mc.yandex.ru/metrika/tag.js", "ym");
  ym(METRIKA_ID, "init", { clickmap: true, trackLinks: true, accurateTrackBounce: true, webvisor: false });
}

// ----- Плашка cookies -----
const cookie = $("#cookie");
if (!localStorage.getItem("cookie_ok")) cookie.hidden = false;
$("#cookieOk").onclick = () => { localStorage.setItem("cookie_ok", "1"); cookie.hidden = true; };

// ----- Видео в карточках играют, только когда видны -----
const io = new IntersectionObserver(es => es.forEach(e => {
  const v = e.target;
  if (e.isIntersecting) { v.preload = "auto"; v.play().catch(() => {}); } else v.pause();
}), { threshold: 0.4 });
document.querySelectorAll(".card video").forEach(v => io.observe(v));

// ----- Кнопки «Заказать» ведут к форме -----
document.querySelectorAll("[data-service]").forEach(b => b.addEventListener("click", () => {
  goal("choose_" + b.dataset.service);
  $("#order").scrollIntoView({ behavior: "smooth" });
}));

// ----- Отправка Яндекс Формы (сообщение из iframe) -----
window.addEventListener("message", e => {
  if (e.origin !== "https://forms.yandex.ru") return;
  // форма шлёт {"message":"sent"} только после успешной отправки
  let d = e.data;
  try { if (typeof d === "string") d = JSON.parse(d); } catch (err) { return; }
  if (d && d.message === "sent") goal("lead");
});

// ----- Кнопка звука у видео с речью -----
document.querySelectorAll(".sound").forEach(b => b.addEventListener("click", () => {
  const v = b.parentElement.querySelector("video");
  v.muted = !v.muted;
  if (!v.muted) {
    // в начале ролика тишина, поэтому сразу переходим к речи (data-speech, секунды)
    v.currentTime = Number(b.dataset.speech) || 0;
    v.play().catch(() => {});
  }
  b.setAttribute("aria-pressed", String(!v.muted));
  b.textContent = v.muted ? "🔊 Включить звук" : "🔇 Выключить звук";
}));
