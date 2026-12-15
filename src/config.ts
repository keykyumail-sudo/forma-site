/**
 * Единая конфигурация ссылок и проверенных релизных артефактов Forma.
 * После создания отдельного аккаунта GitHub + Render замени ровно 3 URL ниже
 * и пересобери витрину (npm run build).
 */
export const FORMA_CONFIG = {
  version: "2.4.0",
  releaseDate: "15 декабря 2026",
  lessonsCount: 93,
  stepsCount: 297,
  tracksCount: 7,

  /**
   * URL облачной веб-версии Forma (отдельный Render Web Service origin).
   * Оставь пустую строку "", пока не поднят свой Render Web Service —
   * витрина честно покажет статус подготовки без битой ссылки.
   */
  webAppUrl: "https://forma-cloud.onrender.com",

  /**
   * Прямые HTTPS-ссылки на релизные файлы в GitHub Releases отдельного аккаунта.
   * Оставь "" до публикации релиза v2.1.2.
   */
  downloads: {
    windows: {
      fileName: "Forma-Windows.zip",
      sizeLabel: "46,51 МБ",
      requirements: "Windows 10 / 11 (64-bit) · портативный архив + Обновить.cmd",
      url: "https://github.com/keykyumail-sudo/forma-site/releases/latest/download/Forma-Windows.zip",
      sha256:
        "7A096FE4C5D894A8CBA2CD206D0B138402620C4C1DCFABF4EFBABD229898E631",
      verifyCmd:
        "Get-FileHash -Path .\\Forma-Windows.zip -Algorithm SHA256",
    },
    android: {
      fileName: "Forma.apk",
      sizeLabel: "410 КБ",
      requirements: "Android 8.0+ (API 26–35) · versionCode 9 · YouTube, Google Flow и обновление APK",
      url: "https://github.com/keykyumail-sudo/forma-site/releases/latest/download/Forma.apk",
      sha256:
        "5951947DEB6906C86EEF4D8104973907E5184442D8B27D69C7B403E60E21F44D",
      verifyCmd: "sha256sum Forma.apk",
    },
  },

  /**
   * Пример адреса, который отображается в QR-коде до настройки webAppUrl.
   * Помечается как шаблон, чтобы не вводить пользователя в заблуждение.
   */
  exampleWebUrl: "https://forma-cloud.onrender.com",
} as const;

export const SYLLABUS_TRACKS = [
  {
    name: "Агенты",
    count: 17,
    summary: "Постановка задач, контекст, проверка результата и делегирование.",
  },
  {
    name: "Харнессы",
    count: 10,
    summary: "Инструменты агента, права доступа, хуки и предсказуемый цикл.",
  },
  {
    name: "Код",
    count: 24,
    summary: "Чтение реального кода, типы, состояние, события и сетевые запросы.",
  },
  {
    name: "Инструменты",
    count: 10,
    summary: "Терминал, Git, отладка, диффы и проверка на узких экранах.",
  },
  {
    name: "Практика",
    count: 11,
    summary: "Пошаговая сборка, тесты переходов и разбор ошибок на примерах.",
  },
  {
    name: "Диалог",
    count: 11,
    summary: "Рабочий английский для документации, задач и обсуждения правок.",
  },
  {
    name: "Академия Flow",
    count: 10,
    summary: "Генерация ИИ-видео в Google Flow и Veo: кадр, свет, Ingredients, SceneBuilder и звук.",
  },
] as const;

export function isConfiguredHttpsUrl(url: string): boolean {
  if (!url) return false;
  try {
    const parsed = new URL(url);
    return parsed.protocol === "https:";
  } catch {
    return false;
  }
}
