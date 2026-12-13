# S|K — Sunnat Kasimov

Иллюстрированное портфолио с бесконечным коридором, восемью разделами и вступлением S|K.

Готовая статическая версия лежит в корне репозитория. Откройте её через локальный HTTP-сервер.

```sh
python -m http.server 8080
```

Чтобы собрать сайт из исходников:

```sh
npm ci
npm run typecheck
npm run build
python -m http.server 8080 --directory dist
```

Исходники React и TypeScript находятся в `source/src`, иллюстрации — в `source/assets`. Для настройки canonical URL и sitemap перед размещением используйте `configure-seo.mjs` и инструкции в `DEPLOY.txt`.
