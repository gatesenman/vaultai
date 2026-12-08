# VaultAI

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · **Français** · [Deutsch](README.de.md) · [Português](README.pt.md) · [Русский](README.ru.md)

Un gestionnaire de mots de passe conçu pour les assistants IA : gardez les identifiants dans un coffre local et accordez un accès limité avec des jetons plutôt que de coller des secrets dans la discussion.

VaultAI conserve les identifiants dans un coffre local protégé par un mot de passe maître et peut remettre à des assistants tels que Claude ou Cursor une interface limitée, bornée par jeton. La version **1.9.0** est indiquée dans le README existant. Ce dépôt ne contient pas d'installeurs. Le mot de passe maître ne peut pas être récupéré — gardez-le en sécurité.

## Captures d'écran

![Liste des mots de passe](docs/screenshots/01-passwords.png)

*Liste des mots de passe*

![Paramètres de remplissage automatique](docs/screenshots/02-settings-autofill.png)

*Paramètres de remplissage automatique*

![Création rapide](docs/screenshots/03-quick-create.png)

*Création rapide*

![Importer](docs/screenshots/04-import.png)

*Importer*

## Fonctionnalités

- Coffre local à mot de passe maître. Le mot de passe maître ne peut pas être récupéré.
- Configuration de connexion pour Claude Desktop / Cursor (JSON), Claude Code (`claude mcp add`) ou des variables d'environnement de la CLI, avec un accès limité par jeton.
- Stockage direct facultatif dans SQLite / PostgreSQL / MySQL (champs chiffrés avec AES-256-GCM par défaut).
- Remplissage automatique, TOTP, création rapide et import CSV / XML en clair de Password Depot.
- La vue d'accueil montre la portée de chaque assistant, les comptes autoriser/refuser et un bouton pour désactiver tout accès IA.

## Prérequis

TypeScript. Un service local écoute sur http://127.0.0.1:3847 par défaut. Une fenêtre Electron est facultative.

## Installation

Les sources sont à la racine du dépôt. Ce dépôt ne contient pas d'installeurs.

```bash
npm install
npm run build
npm start            # http://127.0.0.1:3847
```

Pour une fenêtre de bureau, utilisez le script Electron documenté dans `package.json` / `BUILD.md`. Les clés d'API et le mot de passe maître restent sur cette machine.

## Documentation

- [Stockage en base](docs/DB-STORAGE.md)
- [Importer](docs/IMPORT.md)
- [Compilation](BUILD.md)
- [Remplissage automatique](AUTOFILL.md)
- [TOTP](TOTP.md)

## Contribution

Les issues et les pull requests sont les bienvenues. Voir [CONTRIBUTING.md](CONTRIBUTING.md). Si [SECURITY.md](SECURITY.md) existe, signalez les problèmes de sécurité en privé selon ce document, et respectez [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) lorsque vous participez.

## Licence

Ce dépôt n'inclut pas de fichier LICENSE ; la licence n'est donc pas spécifiée.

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

