---
title: "Flutter 多环境 Flavors：建立可重复的构建与发布流程"
description: "通过 Flutter flavors、环境配置、应用标识和 CI 流水线，规范 development、staging 与 production 构建。"
date: "2026-12-05"
category: "Flutter 工程实践"
tags: ["Flutter", "Dart", "CI/CD", "Android"]
readingTime: "约 7 分钟"
featured: false
---
当一个 App 同时存在 development、staging 和 production 环境时，每次发布前手动修改 API 地址、应用名称和配置，很容易出错。建立一套可重复的 flavor 配置，可以让目标环境明确，并减少误操作生产环境的风险。

Android 与 iOS 的具体配置不同，但核心原则一致：**应用身份分离、环境配置分离、构建命令可重复**。

## 1. 先定义环境，再编写构建脚本

可以先建立一个简单的环境矩阵。

| 环境 | 应用身份 | API 目标 | 用途 |
| --- | --- | --- | --- |
| Development | 独立包名或 Bundle ID | 开发 API | 日常开发 |
| Staging | 独立包名或 Bundle ID | 测试 API | QA 与验收 |
| Production | 应用商店正式包名 | 生产 API | 正式发布 |

具体标识符和接口地址应以自己的项目配置为准。关键是让测试包在设备上和后端日志中都能与正式包区分开。

## 2. 配置 Android Product Flavors

在 Android App Module 的 Gradle 配置中，定义 flavor dimension 和需要的环境。

```kotlin
android {
    flavorDimensions += "environment"

    productFlavors {
        create("development") {
            dimension = "environment"
            applicationIdSuffix = ".dev"
            versionNameSuffix = "-dev"
        }

        create("staging") {
            dimension = "environment"
            applicationIdSuffix = ".staging"
            versionNameSuffix = "-staging"
        }

        create("production") {
            dimension = "environment"
        }
    }
}
```

这是 Kotlin DSL 示例。签名配置和应用标识仍然需要与你现有 Android 项目的要求保持一致。

## 3. 显式传递环境配置

可以通过 Dart 的环境配置读取构建时传入的参数。

```dart
class AppEnvironment {
  const AppEnvironment._();

  static const name = String.fromEnvironment(
    'APP_ENV',
    defaultValue: 'development',
  );

  static const apiBaseUrl = String.fromEnvironment(
    'API_BASE_URL',
    defaultValue: 'https://dev-api.example.com',
  );

  static bool get isProduction => name == 'production';
}
```

构建命令显式声明目标环境：

```bash
flutter build appbundle \
  --flavor production \
  --dart-define=APP_ENV=production \
  --dart-define=API_BASE_URL=https://api.example.com
```

这些参数属于配置，不是秘密。编译进移动端应用的内容都可能被提取。私有 API Key、签名凭证和服务端密钥应该放在安全的基础设施中。

## 4. 让环境一眼可辨

开发版和测试版应该不打开设置页面也能识别出来。

可以考虑：

- 使用不同的应用名称和启动图标。
- 在非正式版本中展示环境标识。
- 使用独立包名，让多个环境可以同时安装。
- 在诊断日志中记录明确的环境信息。

不要只依赖 API 域名判断当前安装的是什么版本。明显的环境标识也能帮助测试人员准确反馈问题。

## 5. 让 CI 构建命令保持确定性

发布流水线应该把目标环境作为显式输入，而不是根据开发者本地机器的状态推断是否构建正式版。

一个简单的流程是：

1. Checkout 指定的 commit 或 release tag。
2. 安装固定版本的 Flutter SDK。
3. 根据 lockfile 恢复依赖。
4. 执行格式检查、静态分析和测试。
5. 使用明确的 flavor 与环境参数构建。
6. 通过受保护的发布凭证签名并上传。

例如，本地和 CI 可以复用同一条构建命令：

```bash
flutter build appbundle \
  --release \
  --flavor production \
  --dart-define=APP_ENV=production \
  --dart-define=API_BASE_URL=https://api.example.com
```

签名文件和密码应保存在 CI 平台的加密 Secrets 中。正式发布最好限制在受保护分支、标签或需要人工批准的发布流程中。

## 6. 建立发布前检查清单

不要只相信构建命令成功，还应该验证最终产物。

- 检查 applicationId 和版本号。
- 检查构建产物中使用的 API 环境。
- 在干净设备上安装并启动。
- 根据产品情况验证登录、支付、推送和 Deep Link。
- 确认签名和商店发布轨道。
- 在发布记录中保留 commit SHA 和产物名称。

好的 flavor 配置不只是创建三个构建变体，而是建立一套从本地开发到应用商店发布都清晰、明确、可验证的流程。
