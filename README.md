# Open-The-File.com file extension dataset

A small, curated dataset of file extensions: name, category, MIME types, other meanings of the same extension, and a one-sentence summary. Every record links to a detailed guide on [Open-The-File.com](https://open-the-file.com).

- **221 extensions** in 17 categories
- JSON, CSV and a tiny Node.js helper, no dependencies
- Version 0.1.0, generated 2026-11-27
- License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), free for commercial use with attribution

It is deliberately not exhaustive. It covers fewer extensions than big databases but flags ambiguous ones (`.abc`, `.acc`, `.alc` mean different things to different programs) and says honestly how it was made.

## Quick start

JavaScript:

```js
const { extensions, lookup } = require('./index.js')

lookup('.7z')
// { ext: '7z', name: '7-Zip Archive', category: 'archives', mimeTypes: ['application/x-7z-compressed'], ... }
```

Python:

```python
import json

with open("data/file-extensions.json", encoding="utf-8") as f:
    by_ext = {entry["ext"]: entry for entry in json.load(f)}

print(by_ext["7z"]["name"])
```

Shell:

```bash
jq '.[] | select(.otherMeanings | length > 0) | .ext' data/file-extensions.json
```

## Files

| File | Content |
| --- | --- |
| `data/file-extensions.json` | All records as a JSON array, sorted by extension |
| `data/file-extensions.csv` | The same as CSV (list fields joined with `\|`) |
| `data/meta.json` | Version, date, counts per category, attribution line |
| `index.js`, `index.d.ts` | Node.js helper with `extensions` and `lookup(ext)` plus TypeScript types |

## Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `ext` | string | Extension in lower case, without the dot |
| `name` | string | Name of the format. For a few little-documented extensions this is only a generic label such as "ACC data" |
| `category` | string | One of the category slugs below |
| `mimeTypes` | string[] | MIME types associated with the extension (can be empty) |
| `aliases` | string[] | Other extensions used for the same format (can be empty) |
| `summary` | string | One-sentence description in English |
| `otherMeanings` | string[] | Other formats or programs that use the same extension (can be empty) |
| `reviewed` | boolean | A human editor read the entry through |
| `reviewedAt` | string or null | Date of that review (YYYY-MM-DD) |
| `url` | string | Detailed guide on Open-The-File.com: how to open it, common problems, safety notes |

## Categories

| Slug | Name | Entries |
| --- | --- | --- |
| `data` | Data | 51 |
| `images` | Images | 41 |
| `audio` | Audio | 33 |
| `documents` | Documents | 33 |
| `video` | Video | 27 |
| `archives` | Archives | 12 |
| `3d` | 3D | 4 |
| `code` | Code | 4 |
| `system` | System | 3 |
| `cad` | CAD | 2 |
| `certificates` | Certificates | 2 |
| `ebooks` | eBooks | 2 |
| `gis` | GIS | 2 |
| `web` | Web | 2 |
| `config` | Configuration | 1 |
| `fonts` | Fonts | 1 |
| `subtitles` | Subtitles | 1 |

## How the data was made

Every entry in this release (221) was read through by a human editor and carries no open quality flag.

The texts were drafted with the help of AI systems and then checked by an editor for plausibility and practical accuracy. That is a read-through, not a laboratory test of every claim. The original labels of most entries were generic ("AC2 data"), so 177 names were revised with AI assistance and checked by the editor.

A MIME type listed for an extension comes from public registries and does not always describe what files with that extension usually contain (for example, `.dmp` is listed with a packet-capture type although it is mostly a crash dump). The lists of other meanings are not complete. If you find a mistake, please open an issue in this repository.

## License and attribution

This dataset is licensed under [Creative Commons Attribution 4.0 International (CC BY 4.0)](https://creativecommons.org/licenses/by/4.0/). You may use, copy and adapt it, including commercially, as long as you give credit. Please use this line, with the link, wherever the data is shown or redistributed:

> File extension data by [Open-The-File.com](https://open-the-file.com), licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

For plain text: `File extension data by Open-The-File.com (https://open-the-file.com), CC BY 4.0`.
