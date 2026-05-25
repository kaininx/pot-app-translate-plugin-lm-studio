# Pot-App LM Studio 翻译插件

[English README](README.md)

这是一个用于 Pot-App 的 LM Studio 翻译插件。

当前项目使用 LM Studio 的原生本地 REST API，把 Pot-App 传入的文本发送给本地模型，并返回模型翻译后的文本。

## 默认配置

- 默认服务地址：`http://localhost:1234`
- 默认接口路径：`/api/v1/chat`
- 模型名称：必填，由用户在 Pot-App 插件配置中填写，因为 LM Studio 的模型名称取决于本地加载的模型
- 服务地址：可选，留空时使用 `http://localhost:1234`
- 自定义翻译 Prompt：可选，留空时使用内置翻译 Prompt，可使用 `$from` 和 `$to` 引用源语言和目标语言

## 配置说明

Pot-App 中的配置项按"必填到高级"的顺序排列：

1. `模型名称`：LM Studio 中已加载的模型。
2. `服务器 IP`：LM Studio 服务地址，留空时使用 `http://localhost:1234`。
3. `服务端口`：LM Studio 服务端口，留空时使用 `1234`。
4. `自定义翻译 Prompt`：自定义翻译提示词，可使用 `$from` 引用源语言，`$to` 引用目标语言。

## 文件说明

- `info.json`：Pot-App 插件元信息、配置项和语言映射。
- `main.js`：翻译入口函数，使用 LM Studio 原生 `/api/v1/chat` 接口。
- `lm-studio.svg`：插件图标。
- `README.md`：英文说明文档。

## 打包方式

将以下文件压缩为 zip：

- `main.js`
- `info.json`
- `lm-studio.svg`

然后把 zip 文件重命名为：

```text
plugin.com.pot-app.lm_studio_translate.potext
```

注意：zip 内应直接包含这些文件，不要额外嵌套一层项目目录。
