# VaultAI

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · **한국어** · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Русский](README.ru.md)

AI 도우미를 위해 만든 암호 관리자. 자격 정보를 로컬 금고에 두고, 비밀을 채팅에 붙여 넣는 대신 토큰으로 제한된 접근을 줍니다.

VaultAI는 자격 증명을 로컬 마스터 비밀번호 금고에 두고, Claude나 Cursor 같은 어시스턴트에 토큰으로 범위가 제한된 한정 인터페이스를 건넬 수 있습니다. 기존 README는 버전 **1.9.0**이라고 명시합니다. 이 저장소에는 설치 프로그램이 포함되지 않습니다. 마스터 비밀번호는 복구할 수 없으니 안전하게 보관하세요.

## 스크린샷

![비밀번호 목록](docs/screenshots/01-passwords.png)

*비밀번호 목록*

![자동 입력 설정](docs/screenshots/02-settings-autofill.png)

*자동 입력 설정*

![빠른 만들기](docs/screenshots/03-quick-create.png)

*빠른 만들기*

![가져오기](docs/screenshots/04-import.png)

*가져오기*

## 기능

- 로컬 마스터 암호 금고. 마스터 암호는 복구할 수 없습니다.
- Claude Desktop / Cursor(JSON), Claude Code(`claude mcp add`), 또는 CLI 환경 변수를 위한 연결 구성. 토큰으로 범위가 제한된 접근.
- SQLite / PostgreSQL / MySQL에 선택적 직접 저장(필드는 기본적으로 AES-256-GCM으로 암호화).
- 자동 입력, TOTP, 빠른 만들기, Password Depot 평문 CSV / XML 가져오기.
- 홈 보기는 각 어시스턴트의 범위, 허용 / 거부 수, 모든 AI 접근을 끄는 단추를 보여 줍니다.

## 요구 사항

TypeScript. 로컬 서비스는 기본적으로 http://127.0.0.1:3847에서 수신합니다. Electron 창은 선택입니다.

## 설치

소스는 저장소 루트에 있습니다. 이 저장소에는 설치 프로그램이 포함되지 않습니다.

```bash
npm install
npm run build
npm start            # http://127.0.0.1:3847
```

데스크톱 창은 `package.json` / `BUILD.md`에 문서화된 Electron 스크립트를 쓰세요. API 키와 마스터 비밀번호는 이 머신에 남습니다.

## 관련 문서

- [데이터베이스 저장](docs/DB-STORAGE.md)
- [가져오기](docs/IMPORT.md)
- [빌드](BUILD.md)
- [자동 입력](AUTOFILL.md)
- [TOTP](TOTP.md)

## 기여

이슈와 풀 리퀘스트를 환영합니다. 자세한 내용은 [CONTRIBUTING.md](CONTRIBUTING.md)를 참고하세요. [SECURITY.md](SECURITY.md)가 있으면 그 안내에 따라 보안 문제를 비공개로 보고하고, 참여 시 [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md)를 지켜 주세요.

## 라이선스

이 저장소에는 LICENSE 파일이 없어 라이선스가 지정되지 않았습니다.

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

