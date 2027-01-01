# Prompt zum Sonntag

*Zum Nachdenken. Nicht zum Nachbeten.*

A lightweight Markdown-based blog built with Hugo and PaperMod.

## Local development

Install [mise](https://mise.jdx.dev/), then run:

```sh
git clone --recurse-submodules https://github.com/Yolgie/prompt-zum-sonntag.git
cd prompt-zum-sonntag
mise install
mise exec -- hugo server -D
```

Open http://localhost:1313/prompt-zum-sonntag/.

## Writing

Each post lives in `content/posts/<slug>/`. Create the original in either language.
For example, to start in German, run

```sh
mise exec -- hugo new content posts/my-article/index.de.md
```

Use `index.en.md` for an English original. The archetype sets `originalLang`
from the filename. Keep images alongside the article and use relative paths.
Prefer standard Markdown to generator-specific shortcodes.

To add an AI translation, copy the original to the other filename in the
same folder. Translate the title and text. Keep the date, image paths, tags,
and **the same `originalLang` in both files**. For a German original, both files
contain `originalLang: de`. Hugo pairs the files automatically.

Review each version and set `draft: false` when ready. The original can go
live first. A translation needs its published original. The build checks
the language metadata. Translation happens before the build, so remember to
update the translated file after editing the original.

### Tags

Use the same tag IDs on both versions so the language menu can switch between
matching tag pages. Translate a tag once in `content/tags/<id>/_index.de.md`
(or `_index.en.md` for English). For example, `in-progress` appears in German
as “In Arbeit” with the slug `in-arbeit`. Names like Hugo can stay the same.

## Reading languages

English uses the existing URLs and German uses `/de/`. The header saves the
reader's choice of English, Deutsch, or the original language in this browser.
Original language follows each post's `originalLang` and leaves the language
of lists and search unchanged. If a version is missing, the current page stays open.

The links below a title use `?read=en` or `?read=de` to open a specific version
without changing the saved preference. These links and the AI disclosure work
with JavaScript disabled.

## Deployment

In repository Settings → Pages, select **GitHub Actions** as the source. The workflow builds pull requests and publishes pushes to main. It can also be started manually.

Default address: https://yolgie.github.io/prompt-zum-sonntag/

PaperMod is pinned as a Git submodule. After pulling changes, run `git submodule update --init --recursive` if needed.
