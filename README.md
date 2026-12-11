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

Create articles as `content/posts/<slug>/index.md` with YAML front matter. Keep images alongside the article and use relative paths. Prefer standard Markdown to generator-specific shortcodes.

```sh
mise exec -- hugo new content posts/my-article/index.md
```

Set `draft: false` when ready to publish.

## Deployment

In repository Settings → Pages, select **GitHub Actions** as the source. The workflow builds pull requests and publishes pushes to main. It can also be started manually.

Default address: https://yolgie.github.io/prompt-zum-sonntag/

PaperMod is pinned as a Git submodule. After pulling changes, run `git submodule update --init --recursive` if needed.
