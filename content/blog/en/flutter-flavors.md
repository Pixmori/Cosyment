---
title: "A Repeatable Flutter Flavor Setup for Multi-Environment Apps"
description: "Organize development, staging, and production builds with Flutter flavors, environment configuration, app identifiers, and a safer CI release workflow."
date: "2026-12-05"
category: "Flutter Engineering"
tags: ["Flutter", "Dart", "CI/CD", "Android"]
readingTime: "7 min read"
featured: false
---
When an app has separate development, staging, and production environments, manually changing URLs and app names before every release is fragile. A repeatable flavor setup makes the target environment explicit and reduces accidental production changes.

The exact configuration differs between Android and iOS, but the same principles apply: **separate identity, separate configuration, and repeatable commands**.

## 1. Define environments before adding build scripts

Start with a small environment matrix.

| Environment | Application identity | API target | Purpose |
| --- | --- | --- | --- |
| Development | A distinct package or bundle ID | Development API | Daily development |
| Staging | A distinct package or bundle ID | Staging API | QA and acceptance |
| Production | Store package or bundle ID | Production API | Store release |

Use real identifiers and endpoints from your own project. The important point is that a staging build should be distinguishable from production on a device and in backend logs.

## 2. Configure Android product flavors

In the Android app module's Gradle configuration, define a flavor dimension and the environments you need.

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

This is an illustrative Kotlin DSL example. Keep signing configuration and identifiers aligned with the requirements of your existing Android project.

## 3. Pass environment configuration explicitly

A small Dart environment configuration can read values passed at build time.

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

Build commands can then make the intended environment clear:

```bash
flutter build appbundle \
  --flavor production \
  --dart-define=APP_ENV=production \
  --dart-define=API_BASE_URL=https://api.example.com
```

Treat these values as configuration, not secrets. Anything compiled into a mobile application can be extracted. Private API keys, signing credentials, and server secrets belong in secure infrastructure.

## 4. Make the environment visible

A development or staging app should be recognizable without opening its settings.

Consider:

- A distinct application label and launcher icon.
- A visible environment badge in non-production builds.
- Separate package identifiers so builds can coexist.
- Clear environment information in diagnostic logs.

Avoid relying only on the API hostname to identify a build. A visible label helps testers report the correct app and environment.

## 5. Keep CI commands deterministic

A release pipeline should receive the target environment as an explicit input. It should not infer production from a developer's local machine state.

A simple workflow looks like this:

1. Check out the intended commit or release tag.
2. Install the pinned Flutter SDK version.
3. Restore dependencies with the lockfile.
4. Run formatting, analysis, and tests.
5. Build the selected flavor with explicit configuration.
6. Sign and publish only through protected release credentials.

For example, the build step can use the same command locally and in CI:

```bash
flutter build appbundle \
  --release \
  --flavor production \
  --dart-define=APP_ENV=production \
  --dart-define=API_BASE_URL=https://api.example.com
```

Keep signing files and passwords in the CI platform's encrypted secrets. Restrict production publishing to protected branches, tags, or manually approved release workflows.

## 6. Add a release checklist

Before publishing, verify the artifact rather than trusting the build command alone.

- Confirm the application ID and version.
- Confirm the API environment embedded in the build.
- Install the artifact on a clean device.
- Exercise login, payment, push notifications, and deep links where relevant.
- Confirm signing and store track selection.
- Keep the commit SHA and artifact name in the release record.

A good flavor setup is not just three build variants. It is a release process in which the target environment is visible, explicit, and verifiable from local development through store delivery.
