# forma-site

Минималистичная статическая витрина для **Forma 2.1.2**: описание программы, загрузка локальных сборок для Windows и Android (с контрольными суммами SHA-256) и отдельный раздел веб-доступа для ПК и телефона (с локально генерируемым SVG QR-кодом).

## Настройка ссылок перед публикацией

Открой `src/config.ts` и заполни 3 реальных HTTPS-адреса после создания отдельного аккаунта GitHub + Render:
1. `webAppUrl` — адрес облачной Forma (`https://<service>.onrender.com`).
2. `downloads.windows.url` — прямая ссылка на `Forma-Windows.zip` из GitHub Releases.
3. `downloads.android.url` — прямая ссылка на `Forma.apk` из GitHub Releases.

## Локальный запуск и сборка

```powershell
npm.cmd ci
npm.cmd run dev
npm.cmd run build
npm.cmd run preview
```

## Деплой на Render Static Site

В новом аккаунте Render подключи этот репозиторий с файлом `render.yaml` (`runtime: static`, `staticPublishPath: ./dist`). Все заголовки безопасности (`Strict-Transport-Security`, строгий `Content-Security-Policy` с `connect-src 'none'` и `frame-ancestors 'none'`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: no-referrer`) применяются автоматически.
