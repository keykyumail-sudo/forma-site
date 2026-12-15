/**
 * Единая конфигурация ссылок и проверенных релизных артефактов Forma.
 * После создания отдельного аккаунта GitHub + Render замени ровно 3 URL ниже
 * и пересобери витрину (npm run build).
 */
export const FORMA_CONFIG = {
  version: "2.1.2",
  releaseDate: "15 декабря 2026",
  lessonsCount: 83,
  stepsCount: 267,
  tracksCount: 6,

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
      sizeLabel: "48,55 МБ",
      requirements: "Windows 10 / 11 (64-bit) · портативный архив",
      url: "https://github.com/keykyumail-sudo/forma-site/releases/download/v2.1.2/Forma-Windows.zip",
      sha256:
        "06E29C619B0D30B99A2878A33F4F16805863CD496DD7C99A2DC9C6C603443550",
      verifyCmd:
        "Get-FileHash -Path .\\Forma-Windows.zip -Algorithm SHA256",
    },
    android: {
      fileName: "Forma.apk",
      sizeLabel: "378 КБ",
      requirements: "Android 8.0+ (API 26–35) · versionCode 5 · офлайн",
      url: "https://github.com/keykyumail-sudo/forma-site/releases/download/v2.1.2/Forma.apk",
      sha256:
        "37CF1D1F2A5F4DF47C4D199535D30CAA05026F6EC52C28C91CAE0BDBA10D3B23",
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
