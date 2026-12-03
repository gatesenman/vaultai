# VaultAI

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · **Deutsch** · [Português](README.pt.md) · [Русский](README.ru.md)

Ein für KI-Assistenten gebauter Passwortmanager: Bewahren Sie Zugangsdaten in einem lokalen Tresor auf und gewähren Sie mit Token eingeschränkten Zugriff, statt Geheimnisse in den Chat zu fügen.

VaultAI bewahrt Anmeldedaten in einem lokalen Tresor mit Masterkennwort auf und kann Assistenten wie Claude oder Cursor eine begrenzte, tokenbeschränkte Schnittstelle übergeben. Version **1.9.0** wird im vorhandenen README genannt. Dieses Repository enthält keine Installer. Das Masterkennwort kann nicht wiederhergestellt werden — bewahren Sie es sicher auf.

## Screenshots

![Passwortliste](docs/screenshots/01-passwords.png)

*Passwortliste*

![Autofill-Einstellungen](docs/screenshots/02-settings-autofill.png)

*Autofill-Einstellungen*

![Schnell anlegen](docs/screenshots/03-quick-create.png)

*Schnell anlegen*

![Importieren](docs/screenshots/04-import.png)

*Importieren*

## Funktionen

- Lokaler Tresor mit Master-Passwort. Das Master-Passwort lässt sich nicht wiederherstellen.
- Verbindungskonfiguration für Claude Desktop / Cursor (JSON), Claude Code (`claude mcp add`) oder CLI-Umgebungsvariablen, mit tokenbegrenztem Zugriff.
- Optionale direkte Speicherung in SQLite / PostgreSQL / MySQL (Felder standardmäßig mit AES-256-GCM verschlüsselt).
- Autofill, TOTP, Schnellerstellung und Import von Password-Depot-Klartext-CSV/XML.
- Die Startansicht zeigt den Umfang jedes Assistenten, Erlauben-/Verweigern-Zählungen und eine Schaltfläche, um allen KI-Zugriff zu deaktivieren.

## Voraussetzungen

TypeScript. Ein lokaler Dienst lauscht standardmäßig auf http://127.0.0.1:3847. Ein Electron-Fenster ist optional.

## Installation

Der Quellcode liegt im Wurzelverzeichnis des Repositories. Dieses Repository enthält keine Installer.

```bash
npm install
npm run build
npm start            # http://127.0.0.1:3847
```

Für ein Desktop-Fenster verwenden Sie das in `package.json` / `BUILD.md` dokumentierte Electron-Skript. API-Schlüssel und das Masterkennwort bleiben auf diesem Rechner.

## Dokumentation

- [Datenbankspeicherung](docs/DB-STORAGE.md)
- [Importieren](docs/IMPORT.md)
- [Build](BUILD.md)
- [Autofill](AUTOFILL.md)
- [TOTP](TOTP.md)

## Mitwirken

Issues und Pull Requests sind willkommen. Siehe [CONTRIBUTING.md](CONTRIBUTING.md). Falls [SECURITY.md](SECURITY.md) vorhanden ist, melden Sie Sicherheitsprobleme vertraulich gemäß dieser Datei, und halten Sie sich beim Mitwirken an [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md).

## Lizenz

Dieses Repository enthält keine LICENSE-Datei; die Lizenz ist daher nicht angegeben.
