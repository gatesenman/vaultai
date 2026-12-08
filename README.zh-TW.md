# VaultAI

[English](README.md) · [简体中文](README.zh-CN.md) · **繁體中文** · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Русский](README.ru.md)

給 AI 用的密碼管家：本地保險庫保存憑據，按令牌把有限訪問交給助手，而不是把全部密碼貼進對話。

VaultAI 把憑據保存在本地主密碼保險庫中，並可按令牌把有限訪問交給 Claude、Cursor 等助手。現有說明中的版本爲 **1.9.0**。本倉庫不包含安裝包。主密碼無法找回，請務必自行保管。

## 介面截圖

![密碼列表](docs/screenshots/01-passwords.png)

*密碼列表*

![自動填充設定](docs/screenshots/02-settings-autofill.png)

*自動填充設定*

![快速新建](docs/screenshots/03-quick-create.png)

*快速新建*

![匯入](docs/screenshots/04-import.png)

*匯入*

## 功能特色

- 本地主密碼保險庫；主密碼無法找回。
- 可把連接配置提供給 Claude Desktop / Cursor（JSON）、Claude Code（`claude mcp add`）或命令行環境變量，並用令牌控制訪問。
- 可把密碼直接存到 SQLite / PostgreSQL / MySQL（預設 AES-256-GCM 加密字段）。
- 自動填充、TOTP、快速新建，以及匯入 Password Depot 明文 CSV / XML。
- 首頁顯示各 AI 的訪問範圍、成功 / 拒絕請求，以及一鍵停用所有 AI。

## 執行環境

TypeScript。本地服務預設監聽 http://127.0.0.1:3847。可選 Electron 窗口。

## 安裝

源碼在倉庫根目錄。本倉庫不包含安裝包。

```bash
npm install
npm run build
npm start            # http://127.0.0.1:3847
```

如需桌面窗口，請按該目錄 `package.json` / `BUILD.md` 中的 Electron 腳本。API Key 和主密碼只留在本機。

## 相關文件

- [資料庫存儲](docs/DB-STORAGE.md)
- [匯入](docs/IMPORT.md)
- [構建](BUILD.md)
- [自動填充](AUTOFILL.md)
- [TOTP](TOTP.md)

## 貢獻

歡迎透過 Issue 和 Pull Request 參與，詳見 [CONTRIBUTING.md](CONTRIBUTING.md)。安全問題請按 [SECURITY.md](SECURITY.md) 私下回報。參與時請遵守 [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md)。

## 安全性

請透過 [GitHub Security Advisories](https://github.com/gatesenman/vaultai/security/advisories/new) 私下回報安全漏洞，不要在公開 Issue 中回報。詳見 [SECURITY.md](SECURITY.md)。

## 授權條款

本專案使用 MIT 授權條款。詳見 [LICENSE](LICENSE) 檔案。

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

