# VaultAI

[English](README.md) · **简体中文** · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Русский](README.ru.md)

给 AI 用的密码管家：本地保险库保存凭据，按令牌把有限访问交给助手，而不是把全部密码贴进对话。

VaultAI 把凭据保存在本地主密码保险库中，并可按令牌把有限访问交给 Claude、Cursor 等助手。现有说明中的版本为 **1.9.0**。本仓库不包含安装包。主密码无法找回，请务必自行保管。

## 界面截图

![密码列表](docs/screenshots/01-passwords.png)

*密码列表*

![自动填充设置](docs/screenshots/02-settings-autofill.png)

*自动填充设置*

![快速新建](docs/screenshots/03-quick-create.png)

*快速新建*

![导入](docs/screenshots/04-import.png)

*导入*

## 功能特性

- 本地主密码保险库；主密码无法找回。
- 可把连接配置提供给 Claude Desktop / Cursor（JSON）、Claude Code（`claude mcp add`）或命令行环境变量，并用令牌控制访问。
- 可把密码直接存到 SQLite / PostgreSQL / MySQL（默认 AES-256-GCM 加密字段）。
- 自动填充、TOTP、快速新建，以及导入 Password Depot 明文 CSV / XML。
- 首页显示各 AI 的访问范围、成功 / 拒绝请求，以及一键停用所有 AI。

## 运行环境

TypeScript。本地服务默认监听 http://127.0.0.1:3847。可选 Electron 窗口。

## 安装

源码在仓库根目录。本仓库不包含安装包。

```bash
npm install
npm run build
npm start            # http://127.0.0.1:3847
```

如需桌面窗口，请按该目录 `package.json` / `BUILD.md` 中的 Electron 脚本。API Key 和主密码只留在本机。

## 相关文档

- [数据库存储](docs/DB-STORAGE.md)
- [导入](docs/IMPORT.md)
- [构建](BUILD.md)
- [自动填充](AUTOFILL.md)
- [TOTP](TOTP.md)

## 贡献

欢迎通过 Issue 和 Pull Request 参与，详见 [CONTRIBUTING.md](CONTRIBUTING.md)。安全问题请按 [SECURITY.md](SECURITY.md) 私下报告。参与时请遵守 [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md)。

## 安全

请通过 [GitHub Security Advisories](https://github.com/gatesenman/vaultai/security/advisories/new) 私下报告安全漏洞，不要在公开 Issue 中报告。详见 [SECURITY.md](SECURITY.md)。

## 许可证

本项目使用 MIT 许可证。详见 [LICENSE](LICENSE) 文件。
