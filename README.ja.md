# VaultAI

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · **日本語** · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Русский](README.ru.md)

AI アシスタント向けに作られたパスワードマネージャ。資格情報をローカル保管庫に置き、チャットへ秘密を貼る代わりに、トークンで限られたアクセスを与えます。

VaultAI は資格情報をローカルのマスターパスワード金庫に保ち、Claude や Cursor などのアシスタントに、トークンで範囲を限った限られたインタフェースを渡せます。既存の README では版 **1.9.0** と述べられています。本リポジトリにインストーラーは含まれません。マスターパスワードは復元できません。大切に保管してください。

## スクリーンショット

![パスワード一覧](docs/screenshots/01-passwords.png)

*パスワード一覧*

![自動入力の設定](docs/screenshots/02-settings-autofill.png)

*自動入力の設定*

![クイック作成](docs/screenshots/03-quick-create.png)

*クイック作成*

![インポート](docs/screenshots/04-import.png)

*インポート*

## 機能

- ローカルのマスターパスワード保管庫。マスターパスワードは復元できません。
- Claude Desktop / Cursor（JSON）、Claude Code（`claude mcp add`）、または CLI 環境変数向けの接続設定。トークンで範囲を限ったアクセス。
- SQLite / PostgreSQL / MySQL への任意の直接保存（欄は既定で AES-256-GCM で暗号化）。
- 自動入力、TOTP、クイック作成、Password Depot の平文 CSV / XML のインポート。
- ホーム画面は各アシスタントの範囲、許可 / 拒否の件数、すべての AI アクセスを無効にするボタンを示します。

## 動作環境

TypeScript。ローカルサービスは既定で http://127.0.0.1:3847 を待ち受けます。Electron ウィンドウは任意です。

## インストール

ソースはリポジトリのルートにあります。本リポジトリにインストーラーは含まれません。

```bash
npm install
npm run build
npm start            # http://127.0.0.1:3847
```

デスクトップウィンドウには、`package.json` / `BUILD.md` に書かれた Electron スクリプトを使います。API キーとマスターパスワードはこのマシンに残ります。

## 関連ドキュメント

- [データベース保存](docs/DB-STORAGE.md)
- [インポート](docs/IMPORT.md)
- [ビルド](BUILD.md)
- [自動入力](AUTOFILL.md)
- [TOTP](TOTP.md)

## 貢献

Issue とプルリクエストを歓迎します。詳細は [CONTRIBUTING.md](CONTRIBUTING.md) を参照してください。 [SECURITY.md](SECURITY.md) がある場合は、その手順に従ってセキュリティ問題を非公開で報告し、参加時は [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) を守ってください。

## ライセンス

このリポジトリには LICENSE ファイルがなく、ライセンスは未指定です。
