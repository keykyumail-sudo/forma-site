/**
 * Единая конфигурация ссылок и проверенных релизных артефактов Forma.
 * После создания отдельного аккаунта GitHub + Render замени ровно 3 URL ниже
 * и пересобери витрину (npm run build).
 */
export const FORMA_CONFIG = {
  version: "3.0.0",
  releaseDate: "15 декабря 2026",
  lessonsCount: 103,
  stepsCount: 327,
  tracksCount: 8,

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
      sizeLabel: "55,51 МБ",
      requirements: "Windows 10 / 11 (64-bit) · портативный архив + Обновить.cmd + автозахват скриншотов",
      url: "https://github.com/keykyumail-sudo/forma-site/releases/latest/download/Forma-Windows.zip",
      sha256:
        "35E159A9874F54BD3A6AED16B071FD48FFC5BF5489CAA39FBFF41BE39CE7565E",
      verifyCmd:
        "Get-FileHash -Path .\\Forma-Windows.zip -Algorithm SHA256",
    },
    android: {
      fileName: "Forma.apk",
      sizeLabel: "1,03 МБ",
      requirements: "Android 8.0+ (API 26–35) · versionCode 10 · виджет One UI, DOCX/PDF, Flow и Share",
      url: "https://github.com/keykyumail-sudo/forma-site/releases/latest/download/Forma.apk",
      sha256:
        "8EF0447C5C54AC69F009B96E2A3F55FB44A875E5150AAF7C6FD4535C1B4370B4",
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
    name: "Харнессы и MCP",
    count: 10,
    summary: "Инструменты агента, права доступа, Skills, правила и MCP.",
  },
  {
    name: "Архитектура",
    count: 24,
    summary: "Суть под капотом для вайбкодера: UI, данные, API и проверка ИИ.",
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
  {
    name: "Вайбкодинг",
    count: 10,
    summary: "От идеи к продукту: спецификации, AGENTS.md, Skills, Hooks, MCP, API и деплой.",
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
