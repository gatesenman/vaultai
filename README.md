# VaultAI

**English** · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Русский](README.ru.md)

A password manager built for AI assistants: keep credentials in a local vault, and grant limited access with tokens instead of pasting secrets into chat.

VaultAI keeps credentials in a local master-password vault and can hand a limited, token-scoped interface to assistants such as Claude or Cursor. Version **1.9.0** is stated in the existing README. This repository does not include installers. The master password cannot be recovered — keep it safe.

## Screenshots

![Password list](docs/screenshots/01-passwords.png)

*Password list*

![Autofill settings](docs/screenshots/02-settings-autofill.png)

*Autofill settings*

![Quick create](docs/screenshots/03-quick-create.png)

*Quick create*

![Import](docs/screenshots/04-import.png)

*Import*

## Features

- Local master-password vault. The master password cannot be recovered.
- Connection config for Claude Desktop / Cursor (JSON), Claude Code (`claude mcp add`), or CLI environment variables, with token-scoped access.
- Optional direct storage in SQLite / PostgreSQL / MySQL (fields encrypted with AES-256-GCM by default).
- Autofill, TOTP, quick create, and import of Password Depot plaintext CSV / XML.
- The home view shows each assistant's scope, allow/deny counts, and a button to disable all AI access.

## Requirements

TypeScript. A local service listens on http://127.0.0.1:3847 by default. An Electron window is optional.

## Installation

Source is at the repository root. This repository does not include installers.

```bash
npm install
npm run build
npm start            # http://127.0.0.1:3847
```

For a desktop window, use the Electron script documented in `package.json` / `BUILD.md`. API keys and the master password stay on this machine.

## Documentation

- [Database storage](docs/DB-STORAGE.md)
- [Import](docs/IMPORT.md)
- [Build](BUILD.md)
- [Autofill](AUTOFILL.md)
- [TOTP](TOTP.md)

## Contributing

Issues and pull requests are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md). Please report security issues privately as described in [SECURITY.md](SECURITY.md), and follow [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) when participating.

## Security

Please report vulnerabilities privately via [GitHub Security Advisories](https://github.com/gatesenman/vaultai/security/advisories/new). Do not open public issues for security reports. See [SECURITY.md](SECURITY.md).

## License

This project is licensed under the MIT license. See the [LICENSE](LICENSE) file for details.
