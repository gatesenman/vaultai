# VaultAI

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · **Русский**

Менеджер паролей, созданный для ИИ-помощников: храните учётные данные в локальном хранилище и давайте ограниченный доступ токенами, вместо того чтобы вставлять секреты в чат.

VaultAI хранит учётные данные в локальном хранилище с мастер-паролем и может передать помощникам вроде Claude или Cursor ограниченный, токенно ограниченный интерфейс. Версия **1.9.0** указана в существующем README. В этом репозитории установщиков нет. Мастер-пароль восстановить нельзя — храните его надёжно.

## Снимки экрана

![Список паролей](docs/screenshots/01-passwords.png)

*Список паролей*

![Настройки автозаполнения](docs/screenshots/02-settings-autofill.png)

*Настройки автозаполнения*

![Быстрое создание](docs/screenshots/03-quick-create.png)

*Быстрое создание*

![Импорт](docs/screenshots/04-import.png)

*Импорт*

## Возможности

- Локальное хранилище с мастер-паролем. Мастер-пароль восстановить нельзя.
- Конфигурация подключения для Claude Desktop / Cursor (JSON), Claude Code (`claude mcp add`) или переменных окружения CLI, с доступом, ограниченным токеном.
- Необязательное прямое хранение в SQLite / PostgreSQL / MySQL (поля по умолчанию шифруются AES-256-GCM).
- Автозаполнение, TOTP, быстрое создание и импорт открытого CSV / XML из Password Depot.
- Домашний вид показывает область каждого помощника, счётчики разрешения/запрета и кнопку отключения всего доступа ИИ.

## Требования

TypeScript. Локальная служба по умолчанию слушает http://127.0.0.1:3847. Окно Electron необязательно.

## Установка

Исходный код в корне репозитория. В этом репозитории установщиков нет.

```bash
npm install
npm run build
npm start            # http://127.0.0.1:3847
```

Для окна рабочего стола используйте скрипт Electron, описанный в `package.json` / `BUILD.md`. Ключи API и мастер-пароль остаются на этой машине.

## Документация

- [Хранение в базе данных](docs/DB-STORAGE.md)
- [Импорт](docs/IMPORT.md)
- [Сборка](BUILD.md)
- [Автозаполнение](AUTOFILL.md)
- [TOTP](TOTP.md)

## Участие

Приветствуются обращения и запросы на слияние. См. [CONTRIBUTING.md](CONTRIBUTING.md). Если есть [SECURITY.md](SECURITY.md), сообщайте о проблемах безопасности конфиденциально по описанной там процедуре и соблюдайте [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md).

## Лицензия

В этом репозитории нет файла LICENSE, поэтому лицензия не указана.

## 版本检查与更新

- **当前版本**：见本仓库 `package.json` / `VERSION` / 应用关于对话框中的版本号。
- **检查最新版**：打开 [GitHub Releases](https://github.com/gatesenman/vaultai/releases/latest)，或在桌面应用中使用 **帮助 → 检查更新…**（若提供）。
- **在线更新**：桌面安装版可从关于/帮助入口下载最新 Release 安装包并打开安装；库与 CLI 请使用对应包管理器或 `git pull` 后按文档重新安装。
- **命令行检查（可选）**：

```bash
curl -s https://api.github.com/repos/gatesenman/vaultai/releases/latest | python3 -c "import sys,json; d=json.load(sys.stdin); print(d.get('tag_name'), d.get('html_url'))"
```

## 版权说明

Copyright © 2026 gaosichun540（ken · https://x.com/gaosichun540）

