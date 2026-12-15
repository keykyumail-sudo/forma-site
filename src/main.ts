import QRCode from "qrcode";
import "./styles.css";
import {
  FORMA_CONFIG,
  SYLLABUS_TRACKS,
  isConfiguredHttpsUrl,
} from "./config";
import { icon } from "./icons";

type Platform = "windows" | "android";

function detectPlatform(): Platform {
  const ua = navigator.userAgent || "";
  return /Android/i.test(ua) ? "android" : "windows";
}

function ruLessons(n: number): string {
  const mod100 = n % 100;
  const mod10 = n % 10;
  if (mod100 >= 11 && mod100 <= 14) return `${n} уроков`;
  if (mod10 === 1) return `${n} урок`;
  if (mod10 >= 2 && mod10 <= 4) return `${n} урока`;
  return `${n} уроков`;
}

function el<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  className?: string,
  text?: string,
): HTMLElementTagNameMap[K] {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function getInitialDark(): boolean {
  try {
    const saved = localStorage.getItem("forma-site-theme");
    if (saved === "dark") return true;
    if (saved === "light") return false;
  } catch {}
  return false;
}

function applyTheme(dark: boolean): void {
  document.documentElement.classList.toggle("dark", dark);
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute("content", dark ? "#000000" : "#f2f2f7");
  try {
    localStorage.setItem("forma-site-theme", dark ? "dark" : "light");
  } catch {}
}

async function copyText(value: string, btn: HTMLButtonElement): Promise<void> {
  try {
    await navigator.clipboard.writeText(value);
  } catch {
    const area = document.createElement("textarea");
    area.value = value;
    area.setAttribute("readonly", "");
    area.className = "sr-only";
    document.body.appendChild(area);
    area.select();
    document.execCommand("copy");
    document.body.removeChild(area);
  }
  btn.classList.add("copied");
  btn.replaceChildren(icon("check"), document.createTextNode("Скопировано"));
  window.setTimeout(() => {
    btn.classList.remove("copied");
    btn.replaceChildren(icon("copy"), document.createTextNode("Копировать"));
  }, 1800);
}

async function renderQrInto(container: HTMLElement, url: string): Promise<void> {
  const svgMarkup = await QRCode.toString(url, {
    type: "svg",
    margin: 0,
    color: { dark: "#18181b", light: "#ffffff" },
    errorCorrectionLevel: "M",
  });
  const doc = new DOMParser().parseFromString(svgMarkup, "image/svg+xml");
  const svg = doc.documentElement;
  if (svg && svg.nodeName.toLowerCase() === "svg") {
    svg.setAttribute("role", "img");
    svg.setAttribute("aria-label", `QR-код для открытия ${url} на телефоне`);
    container.replaceChildren(document.importNode(svg, true));
  }
}

function createActionControl(
  label: string,
  url: string,
  kind: "primary" | "soft",
  iconName: "download" | "external",
  onMissing: () => void,
): HTMLAnchorElement | HTMLButtonElement {
  const cls = kind === "primary" ? "btn-primary" : "btn-soft";
  if (isConfiguredHttpsUrl(url)) {
    const link = el("a", cls);
    link.href = url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.append(icon(iconName), document.createTextNode(label));
    return link;
  }
  const btn = el("button", cls);
  btn.type = "button";
  btn.append(icon(iconName), document.createTextNode(label));
  btn.addEventListener("click", onMissing);
  return btn;
}

function buildApp(): void {
  const root = document.getElementById("app");
  if (!root) return;

  let dark = getInitialDark();
  let selectedOs: Platform = detectPlatform();
  applyTheme(dark);

  // Header
  const header = el("header", "site-header");
  const headerInner = el("div", "header-inner");

  const brand = el("a", "brand");
  brand.href = "#top";
  const logoImg = el("img");
  logoImg.src = "./logo.svg";
  logoImg.alt = "";
  logoImg.width = 28;
  logoImg.height = 28;
  brand.append(logoImg, document.createTextNode("Forma"));

  const nav = el("nav", "nav-links");
  nav.setAttribute("aria-label", "Навигация");
  const navItems: [string, string, string?][] = [
    ["#about", "О программе", "nav-about"],
    ["#download", "Скачать"],
    ["#web", "Веб-доступ"],
  ];
  for (const [href, title, cls] of navItems) {
    const a = el("a", cls, title);
    a.href = href;
    nav.appendChild(a);
  }

  const themeBtn = el("button", "theme-toggle");
  themeBtn.type = "button";
  const phoneShot = el("img");
  phoneShot.alt = `Интерфейс Forma ${FORMA_CONFIG.version} на экране телефона`;

  function syncThemeUi(): void {
    themeBtn.setAttribute(
      "aria-label",
      dark ? "Включить светлую тему" : "Включить тёмную тему",
    );
    themeBtn.setAttribute("aria-pressed", String(dark));
    themeBtn.title = dark ? "Светлая тема" : "Тёмная тема";
    themeBtn.replaceChildren(icon(dark ? "sun" : "moon"));
    phoneShot.src = dark ? "./media/phone-dark.png" : "./media/phone-light.png";
  }
  syncThemeUi();
  themeBtn.addEventListener("click", () => {
    dark = !dark;
    applyTheme(dark);
    syncThemeUi();
  });

  nav.appendChild(themeBtn);
  headerInner.append(brand, nav);
  header.appendChild(headerInner);

  const main = el("main");
  main.id = "top";

  // 1. Hero
  const hero = el("section", "hero");
  const heroWrap = el("div", "wrap");
  const heroHead = el("div", "hero-head");

  const h1 = el("h1", undefined, "Учебная мастерская по ИИ-агентам и коду");
  const lead = el(
    "p",
    "hero-lead",
    `Forma ${FORMA_CONFIG.version} — ${ruLessons(FORMA_CONFIG.lessonsCount)} на русском по ИИ-агентам, генерации видео в Академии Flow и коду со встроенным техническим английским. Работает локально на Windows и Android без интернета или в облачной веб-версии с шифрованием профиля.`,
  );

  const heroActions = el("div", "hero-actions");
  const heroCtaSlot = el("div");
  const webJump = el("a", "btn-ghost");
  webJump.href = "#web";
  webJump.append(
    document.createTextNode("Открыть веб-версию"),
    icon("arrowRight"),
  );
  heroActions.append(heroCtaSlot, webJump);

  const heroMeta = el("div", "hero-meta");
  const heroMetaText = el("span", "num");
  const osSwitch = el("button", "os-switch");
  osSwitch.type = "button";
  heroMeta.append(heroMetaText, osSwitch);

  function renderHeroCta(): void {
    const isWin = selectedOs === "windows";
    const dl = isWin
      ? FORMA_CONFIG.downloads.windows
      : FORMA_CONFIG.downloads.android;
    const label = isWin ? "Скачать для Windows" : "Скачать APK для Android";

    const btn = el("a", "btn-primary");
    if (isConfiguredHttpsUrl(dl.url)) {
      btn.href = dl.url;
      btn.target = "_blank";
      btn.rel = "noopener noreferrer";
    } else {
      btn.href = "#download";
    }
    btn.append(icon("download"), document.createTextNode(label));
    heroCtaSlot.replaceChildren(btn);

    heroMetaText.textContent = `Версия ${FORMA_CONFIG.version} · ${dl.fileName} · ${dl.sizeLabel}`;
    osSwitch.textContent = isWin
      ? "Нужна версия для Android?"
      : "Нужна версия для Windows?";
  }
  renderHeroCta();
  osSwitch.addEventListener("click", () => {
    selectedOs = selectedOs === "windows" ? "android" : "windows";
    renderHeroCta();
  });

  heroHead.append(h1, lead, heroActions, heroMeta);

  // Real UI showcase
  const stage = el("div", "stage");
  const desktopFrame = el("div", "stage-desktop");
  const desktopShot = el("img");
  desktopShot.src = "./media/desktop-light.png";
  desktopShot.alt =
    `Главный экран Forma ${FORMA_CONFIG.version} на компьютере: персональный маршрут, карта навыков и слово из урока`;
  desktopFrame.appendChild(desktopShot);

  const phoneFrame = el("div", "stage-phone");
  phoneFrame.appendChild(phoneShot);
  stage.append(desktopFrame, phoneFrame);

  const stageCaption = el(
    "p",
    "stage-caption",
    `Настоящие экраны Forma ${FORMA_CONFIG.version} на ПК и телефоне — маршрут, 8 направлений для вайбкодеров, экранное время и OLED-тёмная тема.`,
  );

  heroWrap.append(heroHead, stage, stageCaption);
  hero.appendChild(heroWrap);

  // 2. About
  const about = el("section", "section");
  about.id = "about";
  const aboutWrap = el("div", "wrap about-grid");

  const aboutCopy = el("div", "about-copy");
    aboutCopy.append(
    el("h2", undefined, "Что внутри программы"),
    el(
      "p",
      undefined,
      `Программа выстроена от простого действия к самостоятельным проектам: ${ruLessons(FORMA_CONFIG.lessonsCount)} и ${FORMA_CONFIG.stepsCount} интерактивных шагов без воды и навязчивой геймификации. Сначала пробуешь решить задачу сам, затем проверяешь разбор и закрепляешь английский термин из документации.`,
    ),
  );

  const facts = el("ul", "about-facts");
  const factRows: [string, string][] = [
    [
      "Английский встроен в каждый урок",
      "Слово дня, реальная фраза из документации, озвучка системным голосом и обратное вспоминание на последнем шаге.",
    ],
    [
      "Заметки и импорт LocalNotes ZIP",
      "Личные конспекты хранятся внутри профиля, поддерживают корзину и импорт архивов LocalNotes с тегами и датами.",
    ],
    [
      "Шифрование и автономность",
      "Профиль, 2FA TOTP и ключ новостей шифруются AES-256-GCM. Локальные версии работают полностью офлайн без телеметрии.",
    ],
  ];
  for (const [title, desc] of factRows) {
    const li = el("li");
    li.append(el("strong", undefined, title), el("span", undefined, desc));
    facts.appendChild(li);
  }
  aboutCopy.appendChild(facts);

  const syllabus = el("div", "syllabus");
  syllabus.setAttribute("aria-label", "Направления учебной программы");
  for (const track of SYLLABUS_TRACKS) {
    const row = el("div", "syllabus-row");
    row.append(
      el("span", "syllabus-name", track.name),
      el("span", "syllabus-count", ruLessons(track.count)),
      el("span", "syllabus-desc", track.summary),
    );
    syllabus.appendChild(row);
  }

  aboutWrap.append(aboutCopy, syllabus);
  about.appendChild(aboutWrap);

  // 3. Downloads
  const downloadSec = el("section", "section");
  downloadSec.id = "download";
  const dlWrap = el("div", "wrap");

  const dlHead = el("div", "section-head");
  dlHead.append(
    el("h2", undefined, "Скачать локальную версию"),
    el(
      "p",
      undefined,
      "Файлы собираются локально и раздаются через отдельный релизный репозиторий GitHub Releases. Перед запуском можно сверить контрольную сумму SHA-256.",
    ),
  );

  const dlHintSlot = el("div");
  function showReleaseHint(fileName: string): void {
    const box = el("div", "config-hint");
    box.setAttribute("role", "status");
    box.append(
      document.createTextNode(
        `Ссылка на ${fileName} ещё не подключена. После публикации релиза v${FORMA_CONFIG.version} на отдельном аккаунте GitHub впиши прямую HTTPS-ссылку в `,
      ),
      el("code", undefined, "src/config.ts"),
      document.createTextNode(" и пересобери витрину."),
    );
    dlHintSlot.replaceChildren(box);
  }

  const dlGrid = el("div", "split-two");

  // Windows panel
  const win = FORMA_CONFIG.downloads.windows;
  const winPanel = el("article", "surface-panel");
  const winTop = el("div", "panel-top");
  const winTitleWrap = el("div");
  const winTitle = el("div", "panel-title");
  winTitle.append(icon("monitor"), el("h3", undefined, "Windows"));
  winTitleWrap.append(winTitle, el("p", "panel-meta", win.requirements));
  winTop.append(winTitleWrap, el("span", "size-tag", win.sizeLabel));

  const winActions = el("div", "panel-actions");
  winActions.append(
    createActionControl(
      `Скачать ${win.fileName}`,
      win.url,
      "soft",
      "download",
      () => showReleaseHint(win.fileName),
    ),
    el("span", "inline-note num", `v${FORMA_CONFIG.version} · ${FORMA_CONFIG.releaseDate}`),
  );

  const winSteps = el("ol", "steps-list");
  for (const [leadStep, rest] of [
    ["Распакуй архив целиком", " в отдельную папку с правом записи."],
    ["Открой Forma.cmd", " для отдельного окна или Веб.cmd для вкладки браузера."],
    ["Сохрани код восстановления", " после создания локального аккаунта."],
  ]) {
    const li = el("li");
    li.append(el("strong", undefined, leadStep), document.createTextNode(rest));
    winSteps.appendChild(li);
  }

  const winVerify = el("div", "verify-block");
  const winVerifyHead = el("div", "verify-head");
  const winCopy = el("button", "copy-btn");
  winCopy.type = "button";
  winCopy.setAttribute("aria-label", "Копировать SHA-256 для Windows");
  winCopy.append(icon("copy"), document.createTextNode("Копировать"));
  winCopy.addEventListener("click", () => void copyText(win.sha256, winCopy));
  winVerifyHead.append(el("span", undefined, "Проверка целостности SHA-256"), winCopy);
  winVerify.append(
    winVerifyHead,
    el("p", "code-line", win.sha256),
    el("p", "code-cmd", win.verifyCmd),
  );

  winPanel.append(winTop, winActions, winSteps, winVerify);

  // Android panel
  const apk = FORMA_CONFIG.downloads.android;
  const apkPanel = el("article", "surface-panel");
  const apkTop = el("div", "panel-top");
  const apkTitleWrap = el("div");
  const apkTitle = el("div", "panel-title");
  apkTitle.append(icon("smartphone"), el("h3", undefined, "Android"));
  apkTitleWrap.append(apkTitle, el("p", "panel-meta", apk.requirements));
  apkTop.append(apkTitleWrap, el("span", "size-tag", apk.sizeLabel));

  const apkActions = el("div", "panel-actions");
  apkActions.append(
    createActionControl(
      `Скачать ${apk.fileName}`,
      apk.url,
      "soft",
      "download",
      () => showReleaseHint(apk.fileName),
    ),
    el("span", "inline-note num", `v${FORMA_CONFIG.version} · автономный APK`),
  );

  const apkSteps = el("ol", "steps-list");
  for (const [leadStep, rest] of [
    ["Установи Forma.apk", " — подпись сохранена, старую версию удалять не нужно."],
    ["Учись полностью офлайн", ` со всеми ${FORMA_CONFIG.lessonsCount} уроками, Академией Flow и заметками на устройстве.`],
    ["Нужно облако на телефоне?", " Открой веб-версию ниже — APK синхронизируется только с ПК по локальной сети."],
  ]) {
    const li = el("li");
    li.append(el("strong", undefined, leadStep), document.createTextNode(rest));
    apkSteps.appendChild(li);
  }

  const apkVerify = el("div", "verify-block");
  const apkVerifyHead = el("div", "verify-head");
  const apkCopy = el("button", "copy-btn");
  apkCopy.type = "button";
  apkCopy.setAttribute("aria-label", "Копировать SHA-256 для Android");
  apkCopy.append(icon("copy"), document.createTextNode("Копировать"));
  apkCopy.addEventListener("click", () => void copyText(apk.sha256, apkCopy));
  apkVerifyHead.append(el("span", undefined, "Проверка целостности SHA-256"), apkCopy);
  apkVerify.append(
    apkVerifyHead,
    el("p", "code-line", apk.sha256),
    el("p", "code-cmd", apk.verifyCmd),
  );

  apkPanel.append(apkTop, apkActions, apkSteps, apkVerify);
  dlGrid.append(winPanel, apkPanel);
  dlWrap.append(dlHead, dlGrid, dlHintSlot);
  downloadSec.appendChild(dlWrap);

  // 4. Web Access Hub (PC & Phone)
  const webSec = el("section", "section");
  webSec.id = "web";
  const webWrap = el("div", "wrap");

  const webHead = el("div", "section-head");
  webHead.append(
    el("h2", undefined, "Веб-доступ для ПК и телефона"),
    el(
      "p",
      undefined,
      "Облачная Forma работает на отдельном HTTPS-домене (Render + Neon PostgreSQL) независимо от этой витрины. Один адаптивный интерфейс открывается и на компьютере, и в браузере телефона с установкой как PWA.",
    ),
  );

  const webHintSlot = el("div");
  const hasWebUrl = isConfiguredHttpsUrl(FORMA_CONFIG.webAppUrl);
  const qrTargetUrl = hasWebUrl
    ? FORMA_CONFIG.webAppUrl
    : FORMA_CONFIG.exampleWebUrl;

  function showWebHint(): void {
    const box = el("div", "config-hint");
    box.setAttribute("role", "status");
    box.append(
      document.createTextNode(
        "Адрес облачной Forma ещё не задан. После деплоя Forma Cloud на отдельном аккаунте Render впиши его HTTPS-адрес в ",
      ),
      el("code", undefined, "webAppUrl"),
      document.createTextNode(" в файле "),
      el("code", undefined, "src/config.ts"),
      document.createTextNode("."),
    );
    webHintSlot.replaceChildren(box);
  }

  const webGrid = el("div", "split-two");

  // Web — PC
  const webPc = el("article", "surface-panel");
  const webPcTop = el("div", "panel-top");
  const webPcTitle = el("div", "panel-title");
  webPcTitle.append(icon("monitor"), el("h3", undefined, "Веб-версия для ПК"));
  webPcTop.append(webPcTitle, el("span", "size-tag", "Chrome · Edge · Safari"));

  const webPcDesc = el(
    "p",
    undefined,
    "Войди в свой облачный аккаунт с синхронизацией прогресса через Neon PostgreSQL или нажми «Попробовать уроки без входа» — уроки откроются локально в текущей вкладке без записи в базу.",
  );

  const webPcActions = el("div", "panel-actions");
  webPcActions.append(
    createActionControl(
      "Открыть Forma Web",
      FORMA_CONFIG.webAppUrl,
      "soft",
      "external",
      showWebHint,
    ),
    el(
      "span",
      "inline-note",
      hasWebUrl ? "Отдельный защищённый origin" : "Ожидает URL Render Web Service",
    ),
  );

  const webPcSteps = el("ol", "steps-list");
  for (const [leadStep, rest] of [
    ["Вход владельца", " защищён __Host-cookie (Secure, HttpOnly, SameSite=Strict) и 2FA TOTP."],
    ["Режим отдельного окна (PWA):", " в адресной строке Chrome/Edge нажми значок «Установить приложение»."],
    ["Бесплатный Render Free:", " после 15 минут без запросов сервер засыпает и просыпается ~40–60 секунд."],
  ]) {
    const li = el("li");
    li.append(el("strong", undefined, leadStep), document.createTextNode(rest));
    webPcSteps.appendChild(li);
  }

  webPc.append(webPcTop, webPcDesc, webPcActions, webPcSteps);

  // Web — Phone
  const webPhone = el("article", "surface-panel");
  const webPhoneTop = el("div", "panel-top");
  const webPhoneTitle = el("div", "panel-title");
  webPhoneTitle.append(
    icon("smartphone"),
    el("h3", undefined, "Веб-версия для телефона"),
  );
  webPhoneTop.append(webPhoneTitle, el("span", "size-tag", "Android · iOS PWA"));

  const webPhoneDesc = el(
    "p",
    undefined,
    "На телефоне открывается тот же адаптивный облачный интерфейс с плавающей нижней навигацией. Прогресс синхронизируется с ПК без локального кабеля и без домашней сети.",
  );

  const webPhoneActions = el("div", "panel-actions");
  webPhoneActions.append(
    createActionControl(
      "Открыть на телефоне",
      FORMA_CONFIG.webAppUrl,
      "soft",
      "external",
      showWebHint,
    ),
  );

  const qrRow = el("div", "web-qr-row");
  const qrFrame = el("div", "qr-frame");
  const qrCopy = el("div", "qr-copy");
  qrCopy.append(
    el(
      "strong",
      undefined,
      hasWebUrl
        ? "Наведи камеру телефона"
        : "QR-код перехода (шаблон до деплоя)",
    ),
    el("span", "qr-url", qrTargetUrl),
    el(
      "span",
      undefined,
      "QR генерируется локально в браузере без сторонних серверов. На iOS: «Поделиться» → «На экран «Домой»»; на Android: меню Chrome → «Установить приложение».",
    ),
  );
  qrRow.append(qrFrame, qrCopy);
  void renderQrInto(qrFrame, qrTargetUrl);

  webPhone.append(webPhoneTop, webPhoneDesc, webPhoneActions, qrRow);

  webGrid.append(webPc, webPhone);

  const securityStrip = el("div", "security-strip");
  securityStrip.append(
    icon("shield"),
    el(
      "span",
      undefined,
      "Изоляция безопасности: эта витрина — чистая статика без cookies и аналитики (CSP connect-src 'none'). Авторизация, сессии и зашифрованная база Neon работают на отдельном домене, а открытая регистрация в облаке отключена.",
    ),
  );

  webWrap.append(webHead, webGrid, webHintSlot, securityStrip);
  webSec.appendChild(webWrap);

  main.append(hero, about, downloadSec, webSec);

  // Footer
  const footer = el("footer", "site-footer");
  const footerInner = el("div", "footer-inner");
  const copy = el(
    "span",
    "num",
    `Forma ${FORMA_CONFIG.version} · На этой витрине нет cookies, трекеров и сторонних скриптов.`,
  );
  const fLinks = el("div", "footer-links");
  for (const [href, title] of [
    ["#about", "О программе"],
    ["#download", "Скачать и SHA-256"],
    ["#web", "Веб-доступ"],
  ]) {
    const a = el("a", undefined, title);
    a.href = href;
    fLinks.appendChild(a);
  }
  footerInner.append(copy, fLinks);
  footer.appendChild(footerInner);

  root.replaceChildren(header, main, footer);
}

buildApp();
