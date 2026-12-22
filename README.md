# ix-styles

Design styles for [ImpressDeck](https://github.com/yantrasight/ImpressDeck) decks. Each style is **data plus CSS only**: colours, type, motion, a short art-direction note, a sample slide and a preview. New styles ship here with no app release; the app and the AI skill fetch a signed index and cache it offline.

- **Use a style:** `AGENTS.md` (written for AI agents, readable by people).
- **Add a style:** copy a folder in `styles/`, run `node tools/validate.mjs`, open a pull request (`git commit -s`). See `CONTRIBUTING.md`.
- **Browse:** `index.json` (generated) lists every style with category and tags; `categories.json` lists the categories and each default style.

```
categories.json          categories, each with a defaultStyle
index.json(.sig)         generated and signed locally by tools/publish.ps1, never edited by hand
styles/<id>/             style.json  tokens.css  art-direction.md  sample.slide.html  preview.svg
tools/                   validate, build-index, verify-index, make-key, test (Node 22, no dependencies)
keys/                    public verification key
```

Licence: CC BY 4.0 (`LICENSE`). Credit "ix-styles by Yantrasight" with a link. Fonts named in styles are OFL and are not included.
