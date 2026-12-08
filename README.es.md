# VaultAI

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · **Español** · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Русский](README.ru.md)

Un gestor de contraseñas pensado para asistentes de IA: guarde las credenciales en una caja fuerte local y conceda un acceso limitado con tokens en lugar de pegar secretos en el chat.

VaultAI guarda las credenciales en una caja local con contraseña maestra y puede entregar a asistentes como Claude o Cursor una interfaz limitada y acotada por token. La versión **1.9.0** se indica en el README existente. Este repositorio no incluye instaladores. La contraseña maestra no se puede recuperar: consérvela con cuidado.

## Capturas de pantalla

![Lista de contraseñas](docs/screenshots/01-passwords.png)

*Lista de contraseñas*

![Ajustes de autocompletar](docs/screenshots/02-settings-autofill.png)

*Ajustes de autocompletar*

![Creación rápida](docs/screenshots/03-quick-create.png)

*Creación rápida*

![Importar](docs/screenshots/04-import.png)

*Importar*

## Funciones

- Caja fuerte local con contraseña maestra. La contraseña maestra no se puede recuperar.
- Configuración de conexión para Claude Desktop / Cursor (JSON), Claude Code (`claude mcp add`) o variables de entorno de la CLI, con acceso limitado por token.
- Almacenamiento directo opcional en SQLite / PostgreSQL / MySQL (campos cifrados con AES-256-GCM por defecto).
- Autocompletar, TOTP, creación rápida e importación de CSV / XML en claro de Password Depot.
- La vista de inicio muestra el alcance de cada asistente, recuentos de permitir/denegar y un botón para desactivar todo el acceso de IA.

## Requisitos

TypeScript. Un servicio local escucha en http://127.0.0.1:3847 por defecto. Una ventana Electron es opcional.

## Instalación

El código está en la raíz del repositorio. Este repositorio no incluye instaladores.

```bash
npm install
npm run build
npm start            # http://127.0.0.1:3847
```

Para una ventana de escritorio, use el script Electron documentado en `package.json` / `BUILD.md`. Las claves de API y la contraseña maestra permanecen en esta máquina.

## Documentación

- [Almacenamiento en base de datos](docs/DB-STORAGE.md)
- [Importar](docs/IMPORT.md)
- [Compilación](BUILD.md)
- [Autocompletar](AUTOFILL.md)
- [TOTP](TOTP.md)

## Contribuir

Se aceptan incidencias y solicitudes de incorporación. Consulte [CONTRIBUTING.md](CONTRIBUTING.md). Si existe [SECURITY.md](SECURITY.md), informe los problemas de seguridad en privado según ese documento, y siga [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) al participar.

## Licencia

Este repositorio no incluye un archivo LICENSE, por lo que la licencia no está especificada.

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

