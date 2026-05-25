# Pot-App LM Studio Translate Plugin

[中文说明](README.zh-CN.md)

This is a Pot-App translate plugin backed by LM Studio.

The implementation uses LM Studio's native local REST API:

- Default server: `http://localhost:1234`
- Default endpoint: `/api/v1/chat`
- Model name: required, because LM Studio model names depend on the locally
  loaded model.
- Server URL: optional. Leave it blank to use `http://localhost:1234`.
- Custom translate prompt: optional. Leave it blank to use the built-in translate
  prompt. Use `$from` and `$to` to reference the source and target languages.

## Configuration

The Pot-App settings are ordered from required to advanced:

1. `Model Name`: the loaded LM Studio model.
2. `Server URL`: the LM Studio server address. Empty values use
   `http://localhost:1234`.
3. `Custom Translate Prompt`: override the built-in prompt. Use `$from` to
   reference the source language and `$to` to reference the target language.

## Files

- `info.json`: Pot-App plugin metadata and user configuration fields.
- `main.js`: Translate entry point using LM Studio's native chat API.
- `lm-studio.svg`: Plugin icon.

## Packaging

Zip `main.js`, `info.json`, and `lm-studio.svg`, then rename the archive to:

```text
plugin.com.pot-app.lm_studio_translate.potext
```
