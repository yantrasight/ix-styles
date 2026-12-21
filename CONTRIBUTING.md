# Contributing

Anyone can propose a style. Maintainers review every pull request; nothing is published until the reviewing agent has run the validator and merged it.

1. Fork, copy `styles/soft-pastel` to `styles/<your-id>`, edit the files (fields in `AGENTS.md`).
2. `node tools/validate.mjs` and `node tools/test.mjs` must pass.
3. `git commit -s` (sign-off: you wrote it and release it under CC BY 4.0). Put your name in `style.json` `author`.
4. Open a pull request. New styles show as `community`; maintainers may later mark one `verified`.

Why strict: the app fetches and applies styles, so a style may hold only data and a narrow subset of CSS. Security reports: open a private advisory on this repository.
