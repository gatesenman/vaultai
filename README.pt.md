# VaultAI

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · **Português** · [Русский](README.ru.md)

Um gestor de palavras-passe feito para assistentes de IA: guarde as credenciais num cofre local e conceda um acesso limitado com tokens em vez de colar segredos na conversação.

O VaultAI guarda as credenciais num cofre local com palavra-passe mestra e pode entregar a assistentes como o Claude ou o Cursor uma interface limitada e delimitada por token. A versão **1.9.0** é indicada no README existente. Este repositório não inclui instaladores. A palavra-passe mestra não pode ser recuperada — guarde-a em segurança.

## Capturas de ecrã

![Lista de palavras-passe](docs/screenshots/01-passwords.png)

*Lista de palavras-passe*

![Definições de preenchimento automático](docs/screenshots/02-settings-autofill.png)

*Definições de preenchimento automático*

![Criação rápida](docs/screenshots/03-quick-create.png)

*Criação rápida*

![Importar](docs/screenshots/04-import.png)

*Importar*

## Funcionalidades

- Cofre local com palavra-passe mestra. A palavra-passe mestra não pode ser recuperada.
- Configuração de ligação para Claude Desktop / Cursor (JSON), Claude Code (`claude mcp add`) ou variáveis de ambiente da CLI, com acesso limitado por token.
- Armazenamento direto opcional em SQLite / PostgreSQL / MySQL (campos encriptados com AES-256-GCM por predefinição).
- Preenchimento automático, TOTP, criação rápida e importação de CSV / XML em texto simples do Password Depot.
- A vista inicial mostra o âmbito de cada assistente, contagens de permitir/negar e um botão para desativar todo o acesso de IA.

## Requisitos

TypeScript. Um serviço local escuta em http://127.0.0.1:3847 por predefinição. Uma janela Electron é opcional.

## Instalação

O código está na raiz do repositório. Este repositório não inclui instaladores.

```bash
npm install
npm run build
npm start            # http://127.0.0.1:3847
```

Para uma janela de ambiente de trabalho, use o script Electron documentado em `package.json` / `BUILD.md`. As chaves de API e a palavra-passe mestra permanecem nesta máquina.

## Documentação

- [Armazenamento em base de dados](docs/DB-STORAGE.md)
- [Importar](docs/IMPORT.md)
- [Compilação](BUILD.md)
- [Preenchimento automático](AUTOFILL.md)
- [TOTP](TOTP.md)

## Contribuir

Issues e pull requests são bem-vindos. Consulte [CONTRIBUTING.md](CONTRIBUTING.md). Se existir [SECURITY.md](SECURITY.md), reporte problemas de segurança em privado conforme esse ficheiro, e siga [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) ao participar.

## Licença

Este repositório não inclui um ficheiro LICENSE, pelo que a licença não está especificada.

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

