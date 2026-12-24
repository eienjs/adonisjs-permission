# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/)
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.1](https://github.com/eienjs/adonisjs-permission/compare/1.0.0...1.0.1)

### Commits

- chore: :construction: update dependencies and refactor mixin type casts and lint rules [`9be601f`](https://github.com/eienjs/adonisjs-permission/commit/9be601f26f5d000698ab9ce07819177d38a2ecaa)
- test(configure): :white_check_mark: add integration tests for configure hook and stubs [`31e7504`](https://github.com/eienjs/adonisjs-permission/commit/31e75041e5046c6cb1bca11c4edf07cf3e935ce2)
- docs: :memo: format markdown tables and clean up documentation files [`099528b`](https://github.com/eienjs/adonisjs-permission/commit/099528b0d5534ab04b401a955fc2dc20a46f21d6)
- fix(mixins): :bug: include teamForeignKey in pivotColumns only when teams is enabled [`4249cf0`](https://github.com/eienjs/adonisjs-permission/commit/4249cf010b41379c35467ac2204e0dc96b7585c5)
- fix(configure): :bug: parse string boolean flags passed to configure hook [`48592f5`](https://github.com/eienjs/adonisjs-permission/commit/48592f5f400a8f031f53cb464094863230991236)
- docs: :memo: add changelog for version 1.0.0 [`92c7c97`](https://github.com/eienjs/adonisjs-permission/commit/92c7c979c5039fdd91f8416ec16974315b446055)
- fix(stubs): :bug: use tempura {{#else}} syntax in migration stubs [`b3aa99b`](https://github.com/eienjs/adonisjs-permission/commit/b3aa99b35e9a75bf5e6bb97b4841c4ecf818d7e4)
- docs: :memo: clarify flag usage with ace add and configure [`b5904ec`](https://github.com/eienjs/adonisjs-permission/commit/b5904ecb82a3e63261ea732bb7dd5e923e7875d4)
- chore: :construction: skip pre-publish checks in package configuration [`8e58c9f`](https://github.com/eienjs/adonisjs-permission/commit/8e58c9f3fa82b9264c8183891d5b78de3c27dd3f)

## 1.0.0 - 2026-11-02

### Commits

- chore: :recycle: update for latest work with adonisjsv7 [`09ff035`](https://github.com/eienjs/adonisjs-permission/commit/09ff0353283584889c1c6210472284ca0b52bfc1)
- feat: :bulb: generate base for package permission [`8f176d5`](https://github.com/eienjs/adonisjs-permission/commit/8f176d5155766874f70e14bb7c70b847ff00722d)
- chore: :arrow_up: update dependencies and build configuration [`2f3a248`](https://github.com/eienjs/adonisjs-permission/commit/2f3a248468217987bdf5a96e629754c1646ebcd6)
- refactor: :recycle: mixins as classes for use on composable [`cb25176`](https://github.com/eienjs/adonisjs-permission/commit/cb2517640dad38bb36146c400fe9cea494988106)
- docs: :memo: add documentation structure and update README examples [`a722b84`](https://github.com/eienjs/adonisjs-permission/commit/a722b843843773713341faca7de4014ed0fe05a0)
- refactor: :recycle: improve primary key handling and model resolution across mixins [`4ae7c5d`](https://github.com/eienjs/adonisjs-permission/commit/4ae7c5da9b38cc4634ac63d4f58cdc119d498238)
- refactor: :recycle: reorganize types into internal and main modules [`2a32f77`](https://github.com/eienjs/adonisjs-permission/commit/2a32f77d6519eca1f93227ee5876af3c7e37801c)
- refactor: :recycle: add morph type support to pivot tables and mixins [`35f27a1`](https://github.com/eienjs/adonisjs-permission/commit/35f27a1cb8ba62b763bdd22588f76ec118d7642d)
- refactor: :recycle: extract middleware and model utilities and clean up mixin logic [`02d7e75`](https://github.com/eienjs/adonisjs-permission/commit/02d7e7569ddeb2cbb607dcade663727c037ce4fc)
- docs: :memo: add quick start, usage, and examples to README [`9b15496`](https://github.com/eienjs/adonisjs-permission/commit/9b154968a75c2e3e0f4953a2f08eed4467b806e5)
- chore: :tada: initial commit [`ff4ee60`](https://github.com/eienjs/adonisjs-permission/commit/ff4ee60f178511a4970fcb8b0d36d46c5f8283c5)
- refactor: :recycle: reorganize internal and public types across modules [`b7bf40c`](https://github.com/eienjs/adonisjs-permission/commit/b7bf40cfef80b3b35ecaf8eee5b1eae994ab66ba)
- refactor: :recycle: use mixins between for no duplicated code [`8eed83b`](https://github.com/eienjs/adonisjs-permission/commit/8eed83b10d23039197597a21a972378d52688d85)
- chore: :construction: update latest changes on pkg boilerplate [`9197da2`](https://github.com/eienjs/adonisjs-permission/commit/9197da216b4be33e9f83ffd8f150027a6246b8b5)
- refactor: :recycle: update stubs and configure paths for flexible id types and caching support [`28eb135`](https://github.com/eienjs/adonisjs-permission/commit/28eb135cda4f3d374dad753864544808f388bfb9)
- chore: :construction: add exceptions [`6ac6fc8`](https://github.com/eienjs/adonisjs-permission/commit/6ac6fc855a3d8bb314b9d8125339f89baa697ce2)
- chore: :construction: update target of package [`2fc9853`](https://github.com/eienjs/adonisjs-permission/commit/2fc98532c6045676e376bdbac1d533152cf9f443)
- refactor: :recycle: update package exports and build configuration for tsdown [`90023bb`](https://github.com/eienjs/adonisjs-permission/commit/90023bbde1a482f94f16ddfb4247bf77d6786dca)
- ci: :green_heart: add GitHub Actions workflows for build and documentation notification [`0857ddb`](https://github.com/eienjs/adonisjs-permission/commit/0857ddb060ce12eec382b17ff5009fa759530e55)
- chore(release): :tada: v1.0.0 [`e2db39d`](https://github.com/eienjs/adonisjs-permission/commit/e2db39dd13bbfb4bd74351c67d82403e7a0314b9)
