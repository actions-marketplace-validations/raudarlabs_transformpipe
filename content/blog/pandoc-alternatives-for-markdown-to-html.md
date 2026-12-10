---
title: Every Pandoc alternative worth knowing, sorted by why you want one
description: Pandoc is unmatched at DOCX, EPUB, citations and typeset PDF. If HTML is the only output you need, here are the alternatives, sorted by why you are looking.
date: 2026-09-08
tag: Converting
keywords: pandoc markdown to html, pandoc standalone html, pandoc alternative, pandoc without installing, convert markdown without pandoc, markdown to docx, markdown to pdf
---

Nobody searches for a Pandoc alternative because Pandoc is bad. ([What Pandoc actually is](/blog/what-is-pandoc), if that is the question underneath.) They search because they wanted an HTML file and found themselves reading about template variables, or because the PDF flag asked for a TeX distribution, or because there is no terminal on the machine where the document lives. The tool is not the problem. The distance between the tool and the job is.

The short answer: keep Pandoc when the document needs a bibliography, a typeset PDF, a Word file in somebody else's template, or several formats from one source. If HTML is the only output, pick by the reason you are looking: a browser converter for no install and one finished file, marked or markdown-it when the conversion happens inside code you already run, a hosted API or a GitHub Action when it happens in CI, a static site generator when the answer is a site rather than a document.

## The friction, named precisely

Converting Markdown to HTML with Pandoc is one line. That is not where the cost is.

The cost is the second line. A bare `pandoc -t html` returns a fragment — headings and paragraphs with no doctype, no `<head>`, nothing a browser will treat as a page. `--standalone` fixes that by wrapping your content in Pandoc's default template, which is deliberately plain, and the moment you want it to look like anything you are into `--css` for a stylesheet, `-V` for template variables, or `--template` with a file written in Pandoc's own template language: `$body$`, `$for(author)$`, `$if(toc)$`. No other tool reads that file. It is now part of your build, and somebody has to maintain it.

Then there is the stylesheet problem. `--css` leaves you with an HTML file that needs a second file beside it, which is exactly wrong if the plan was to email the page to a colleague. Pandoc can inline assets instead, but the flag that does it was renamed between major releases, so check `pandoc --help` rather than a forum answer from four years ago.

None of this is difficult. It is a real amount of setup for one page, and the amount does not shrink when the job is small. That asymmetry is the entire reason this article exists.

## What Pandoc is unmatched at

Be fair to it first, because the fair account is also the useful one — it tells you when to stop reading.

Pandoc reads a document into an internal representation and writes that representation back out in another format. The indirection is the trick: nobody had to write a Markdown-to-DOCX converter, because every reader can feed every writer. That single design decision is why the format list runs to dozens of entries, and why no smaller tool has ever caught up.

**A format matrix.** One source file, several outputs, kept in step. HTML for the site, DOCX for the reviewer who redlines in Word, EPUB for the reader on a train. The alternatives below do one output well, or three or four. Pandoc does the matrix.

**Academic writing.** Maths, cross-references, numbered figures, and `--citeproc` with a BibTeX file and a CSL style, so the bibliography formats itself in whatever house style the journal demands. Nothing else in this article has a citation processor at all.

**Word output in a house style.** `--reference-doc` takes fonts, heading styles and spacing from an existing `.docx` and applies them to yours. If a template arrived from a legal or marketing team, that flag is the whole reason to install Pandoc.

**Filters.** A Lua or JSON filter rewrites the document while it is still a tree — renumber every table, strip a section, rewrite every internal link, promote every heading by one level. Doing the same thing with a regular expression over the finished HTML works right up until it does not.

```bash
pandoc -f gfm -t docx notes.md -o notes.docx
pandoc -f gfm -t epub book.md -o book.epub
pandoc -f gfm --citeproc --bibliography=refs.bib paper.md -o paper.pdf
```

The third line carries a caveat worth knowing before you type it. Markdown to PDF is not one of Pandoc's writers. Pandoc makes a PDF by handing the document to a separate engine, and the default is a TeX engine, so that pipeline usually means installing a TeX distribution too — a much larger install than Pandoc itself, and the most common reason somebody decides Pandoc is more than they wanted. `--pdf-engine` can point at an HTML- or Typst-based engine instead, which is far smaller and handles maths and page layout differently.

## The tools in one table

| Tool | Best for | Key capability | Price |
| --- | --- | --- | --- |
| Pandoc | Any output other than HTML | Dozens of formats, templates, Lua filters, `--citeproc` | Free, GPL |
| Pandoc in Docker | Keeping the matrix without installing it | The official image, run against a mounted directory | Free, GPL |
| TransformPipe (this site's own tool) | One finished file, no install, the file not uploaded | Self-contained HTML with styles inline, converted in the browser; Word and EPUB from the same menu | Free |
| Dillinger | Drafting where there is nothing installed | Browser editor, HTML and PDF export, syncs to Drive and Dropbox | Free, MIT |
| StackEdit | Writing in a browser without a connection | In-browser editor, works offline once loaded, syncs and publishes | Free, Apache 2.0 |
| Typora | A desktop app instead of a command | WYSIWYG editing, export to HTML, PDF and Word | $14.99 one-time |
| Obsidian | Exporting from notes you already keep | Local vault; PDF export in the app, HTML through plugins | Free; optional paid commercial licence |
| VS Code | Converting the file you already have open | Preview built on markdown-it, export via extensions | Free |
| marked | Conversion inside a JavaScript app | Small, fast, GFM out of the box | Free, MIT |
| markdown-it | Spec conformance and plugins | CommonMark-compliant, escapes raw HTML by default | Free, MIT |
| remark / rehype | Changing the document, not just rendering it | An AST you can walk, plus a sanitiser in the pipeline | Free, MIT |
| Python-Markdown | A Python build script | Mature extension API, the engine under MkDocs | Free, BSD |
| markdown-it-py | CommonMark in Python | A port of markdown-it, same plugin shape | Free, MIT |
| mistune | Speed in Python | Pure Python, fast, plugin-based | Free, BSD |
| cmark-gfm | A tiny binary inside a build | GFM in C, fragment out, no runtime to install | Free, open source |
| Hosted API, CLI, GitHub Action (this site's) | CI with no package step | Conversion as a request or a workflow step | Free; an account is required for a key |
| Static site generators | A site rather than a document | Navigation, templates, feeds, many pages at once | Free |
| GitHub Markdown API | Rendering GFM exactly as GitHub does | HTTP endpoint returning an HTML fragment | Free, rate limited |

## What the table cannot show: fragment or document, and what happens to raw HTML

Converting a Markdown file to HTML is four jobs in a row: parse the text into a tree, render the tree as HTML tags, sanitise the result, wrap it in a document. A tool can be careful about one and careless about the next, and two of the four decide whether the file you get back is usable.

**Fragment or document.** Libraries return a fragment — `<h1>Title</h1><p>Text</p>` with nothing around it — correctly and by design, and several online tools do the same. Opened in a browser, a fragment renders as unstyled text at the browser's default font and full window width: valid HTML that looks broken to whoever receives it. A tool that hands back a complete document, with a doctype, a head and styles, has made a decision on your behalf that a library cannot make. Which of the two you want depends on the destination. A person needs the document. A server whose templates will wrap the output needs the fragment.

**Whether raw HTML survives.** Markdown was designed to let raw HTML through, so a `.md` file can contain `<script>`, `onerror=` and `javascript:` URLs, and a converter that renders faithfully hands them all to the browser. Faithful rendering and safe rendering are different goals, and every tool here picks one: markdown-it escapes raw HTML unless told otherwise, marked passes it through and says so, Pandoc passes it through. For your own notes it does not matter. For a file that arrived from outside — a README from a repository, a document a client sent — either the converter sanitises or you do.

## The alternatives, by the reason you are looking

Each section below answers a different sentence. Find yours and skip the rest.

### Pandoc itself — the baseline you are measuring against

Worth one section of its own, because some of the people looking for an alternative are really looking for permission to keep using this.

Pandoc is written in Haskell, distributed as a single binary for the major platforms, and free under the GPL. It reads its own extended dialect by default, with CommonMark and GFM readers selected by flag. `--standalone` produces a whole document rather than a fragment, and a separate flag inlines images and CSS. `--citeproc`, `--bibliography` and CSL styles handle references, Lua and JSON filters rewrite the document as a tree mid-conversion, and `--sandbox` restricts filesystem access for untrusted input.

What it costs is a binary to install and a terminal to type in, templates in a language only Pandoc reads, a separate engine for PDF output, often TeX, and no sanitising: raw HTML passes straight through.

It suits anybody whose document has to become something other than a web page, now or within the next few months. The template language is a fair price for the format matrix. It is a poor price for one README.

### Pandoc in Docker — skipping the install, keeping the matrix

*Pandoc without installing* usually means one of two things. The first is a web front end running Pandoc on somebody else's server, which is fine for a public README and wrong for a draft contract. The second is the official container image, which keeps your machine clean and keeps every format.

```bash
docker run --rm -v "$PWD:/data" pandoc/core -f gfm -t html -s README.md -o README.html
```

You get the whole format matrix with nothing installed on the host, the image pins the version for everybody, and variant images exist for the heavier LaTeX pipelines. In exchange you have installed Docker instead, which is larger; mounted volumes and file permissions become your problem; and each run is slower than a local binary. Like Pandoc itself it is free and GPL licensed.

It suits teams who want one pinned Pandoc across several machines, and anybody on a locked-down laptop that has Docker but no package manager. It is the middle: you skip the install without handing your document to a stranger.

### TransformPipe — no install, and one file that opens anywhere

This is this site's own tool, so read the section as the maker's description. A browser converter suits a document that is not part of a build at all. You open [the converter](/), drop the `.md` file on it, and download HTML.

Before you pick any browser converter, find out whether it uploads your file: open the network tab, convert, and look for a request carrying the document. Here, signed out, the file is not uploaded. It is read, parsed and rendered on your own machine. The network tab is not silent, though: after a conversion the page sends a small counter request to `/api/tally`, with no file content in it, and an analytics event.

It reads GitHub Flavored Markdown, so tables, task lists, strikethrough and fenced code survive. What downloads is a whole page: a doctype, a `<head>` and the CSS inside a `<style>` block, with no script and no web font. A picture stays an `<img>` pointing at its address, so the file is self-contained apart from pictures linked that way. Raw HTML in the source is filtered against one fixed allow-list, the same in the browser and on the server.

HTML is not the only thing it saves. The menu beside the download button also offers Markdown, plain text, [a Word document](/markdown-to-word) and [an EPUB](/markdown-to-epub), and a PDF comes out of the browser's print dialog rather than a TeX engine. The Word file takes no reference document and the EPUB records no author or cover, so neither replaces Pandoc for a templated `.docx` or a book a store will accept as it is.

The limits: one document at a time, or several files chained into one, so it is not a site generator. There is one stylesheet and no setting for your own CSS or template. A conversion takes up to 10 MB of Markdown.

It is free. Signing up adds conversion history, share links and API keys, and costs nothing either. It suits anybody whose next step is "send this to a person", and anybody on a machine where installing a binary is somebody else's decision.

### Dillinger and StackEdit — when you are still writing the thing

Both are browser Markdown editors with export, and both are the right answer to a different question: not "convert this file" but "write this document and get HTML at the end". Dillinger exports HTML and PDF and syncs to Dropbox, Google Drive, OneDrive and GitHub. StackEdit keeps working without a connection once it has loaded, and publishes to several destinations when it has one.

Each gives you a live preview beside the source and an export from the browser with no local install. Both are free and open source: Dillinger is MIT licensed, StackEdit Apache 2.0. Documents live in browser storage or in the connected account, not on your filesystem by default.

Both are editor-first, and neither is built for converting files you already have. The export styling is the tool's, not yours, and StackEdit's extended syntax can travel badly to other parsers.

They suit people composing now rather than converting later. If the file already exists on disk and you only want HTML out of it, a converter is a shorter path than an editor.

### Typora — a desktop application instead of a command

The no-terminal answer for somebody who writes Markdown every day. Typora replaces the syntax with its rendering as you type, keeps the files on your own disk, and exports HTML, PDF, Word and several other formats from a menu. Themes are CSS, so export styling is editable without a template language, and tables, footnotes, maths and diagrams are editor features.

It is paid and desktop only: $14.99 without tax, a one-time purchase covering up to three devices, with a 15-day free trial (checked on typora.io, 8 September 2026). It is not a batch tool and not a build step, and WYSIWYG hides the syntax, which some writers dislike.

It suits anybody who writes Markdown daily and wants an application rather than a command. It covers Pandoc's HTML, PDF and Word outputs for one document at a time, with a mouse, and it covers none of them in a script.

### Obsidian — exporting from the notes you already keep

Not a converter, but frequently the reason somebody does not need one: the document is already in a vault of local Markdown files, and the export is a menu item away. PDF export ships with the application. HTML export comes from community plugins, which is a real distinction — the core product does not promise it.

A vault is an ordinary directory of `.md` files, so any other tool can read it too, and nothing leaves the machine unless you enable a sync or publish service. Obsidian is free for all purposes, including commercial use; optional commercial licences are sold annually (checked on obsidian.md, 8 September 2026). It is not a pipeline: exports happen when a person clicks.

It suits people whose Markdown already lives in a vault. The warning is the syntax. `[[wiki links]]`, embeds and callouts are Obsidian extensions, not GFM, and a note full of `[[wiki links]]` converted by a strict GFM parser produces literal double brackets in the output, because those brackets are not Markdown.

### VS Code — the shortest path if the file is already open

The preview pane in VS Code is markdown-it underneath, with GFM features enabled for the preview, and export arrives through extensions rather than the editor itself. For a README already open in a tab, that beats installing anything. It is free, nothing is uploaded, and workspace settings can add a custom preview stylesheet.

The export is where it varies. Extensions wrap the fragment in a document and inline or link a stylesheet, and which one depends on the extension; the preview styling is not the exported styling. It converts what is open, so it is not a batch and not a build.

It suits developers who need the file currently in the editor and nothing beyond it. Check what the extension puts around the fragment before you send the result to anybody, because "it looked right in the preview" is not the same claim as "it opens right on somebody else's laptop". [Markdown to HTML in VS Code](/blog/markdown-to-html-in-vs-code) goes through what each export route puts there.

### marked and markdown-it — the JavaScript route

If the conversion belongs inside code you already run, a library is smaller than a binary and easier to reason about. marked is small and fast with GFM on by default, custom renderers per node type, and a lexer you can call for tokens instead of HTML. markdown-it passes the CommonMark suite, has a structured plugin system with rules you can add and reorder, and escapes raw HTML unless you tell it otherwise (`html: false` is the default), which is the safer default of the two. Both are free and MIT licensed, both run in Node and in the browser, and both are the engine inside larger tools.

Both return a fragment, so the wrapper is your job, and the HTML around the output is HTML you wrote rather than a template you inherited. Neither sanitises for you; the documented answer is a dedicated sanitiser over the output. Syntax highlighting is a separate decision too, and plugin quality varies across the ecosystem.

They suit any project that already has a Node build. The wrapper you write around the fragment — a doctype, a head, a stylesheet — is the measure of what Pandoc's `--standalone` is worth to you.

### remark and rehype — when you need to change the document

The unified ecosystem parses Markdown to an AST, lets you rewrite it, then renders. It is the only alternative here that competes with Pandoc's Lua filters, and it competes well.

There are two tree formats, mdast for Markdown and hast for HTML, and a plugin to convert one into the other. remark-gfm adds tables and task lists, remark-frontmatter the YAML header, and rehype-sanitize is a pipeline step that works on the tree before HTML exists, which is stricter than filtering strings. The same trees power MDX and Docusaurus and are used to build linters and formatters over prose. It is free and MIT licensed.

It is also the heaviest option on this page. The pipeline takes real learning, it is overkill for turning one file into one page, and it is still HTML-only at the end: Pandoc's tree spans every format it supports, while remark's covers Markdown and HTML.

It suits teams that have to alter the document in transit: rewriting every relative link, pulling headings out for navigation, enforcing a house style. If you were reaching for a Lua filter, this is the substitute.

### Python-Markdown, markdown-it-py and mistune — the Python route

The same logic in a different language. Python-Markdown is the mature option, with official extensions for tables, footnotes, attribute lists and a table of contents, and it is the engine under MkDocs. markdown-it-py is a port of markdown-it, so it brings CommonMark conformance and the same plugin shape. mistune is the fast one: pure Python with a plugin system and no compiled dependency. All three are free; Python-Markdown and mistune are BSD licensed, markdown-it-py MIT.

All three hand back a string, so the document wrapper is a template in your own code, and highlighting and sanitising are still yours to arrange. Python-Markdown is not CommonMark-compliant in every detail.

They suit Python projects, documentation builds and anything already importing from PyPI. Test one document with a table in it first: the three libraries disagree about tables, because tables are an extension in all of them rather than core syntax.

### cmark-gfm — the small binary inside a build

GitHub's fork of the CommonMark reference implementation, written in C, with the GFM extensions added: tables, task lists, strikethrough, autolinks, and footnotes as an option. It is quick, it has no runtime to install alongside it, and it is a C library as well as a command-line binary, so it embeds in other programmes. Flags control raw HTML handling, which matters for untrusted input. It is free and open source — cmark is BSD licensed, and GitHub's cmark-gfm fork carries its own notice.

It hands you a fragment with no styling and no wrapper: no templating, no CSS, no asset embedding, by design. The extensions are what is in the box and no more, and you compile it or find a package for your platform.

It suits builds that already supply their own layout and only need the body. It is the closest thing to Pandoc's speed and single-binary convenience, with none of its range.

### A hosted API, a CLI or a GitHub Action — CI without a package step

The CI case is its own problem. Installing Pandoc in a runner is a step that downloads a binary on every job, and TeX in a runner is worse. The alternatives are a request to an API, a small command-line client, or a workflow step that does the conversion for you.

The three described here are this site's own. The REST API takes Markdown and keeps it as a document in an account. That document then comes back as the same complete HTML file the web page downloads, as a `.docx`, or as a `.pdf` laid out on the server without a browser. That PDF is not a typeset one, and the API makes no EPUB. The command-line client is one file with no package dependencies; it needs Node 20 or later. The GitHub Action runs that client: it publishes the Markdown a pull request changed as rendered pages and comments the links on the pull request, and [the GitHub Action page](/github-action) describes the workflow. There is also an MCP server, for the case where the thing doing the converting is a model rather than a person.

All of it is free, and an account is required to issue an API key. An account gets 60 requests a minute, and a kept document can be at most 4 MB. The costs are the ones any hosted service carries: the document leaves the machine, a key has to be created, kept in repository secrets and rotated, and the service is a dependency you do not control.

It suits anybody rebuilding a page on every commit. The privacy trade is real and worth stating plainly: a browser conversion keeps the file local, and an API call does not.

### Static site generators — the answer when you wanted a site

Hugo, Eleventy, MkDocs, Docusaurus and Jekyll all turn Markdown into HTML, and not one of them is a converter in the sense this page means. Each is a build system. It wants a directory, a configuration file, a set of templates and a deploy target; in exchange it hands back navigation, search, feeds and cross-links across every page at once.

Each ships a Markdown engine: Goldmark in Hugo, markdown-it in Eleventy by default, Python-Markdown in MkDocs. Front matter drives titles, dates, tags and navigation order. All five are free: Hugo is Apache 2.0 licensed; Eleventy, Docusaurus and Jekyll are MIT licensed; MkDocs is BSD licensed.

For a single file it is far too much machinery: a configuration file and a build step to keep alive, and an output that is a directory of pages meant to be served, not a file you can email.

They suit anybody whose output is a set of pages that reference one another. One file and one recipient is the wrong shape for a generator entirely — that job wants a document, not a website.

### GitHub's Markdown API — GFM rendered exactly as GitHub renders it

An HTTP endpoint that takes Markdown and returns HTML. It is the only way to get GitHub's own rendering without screen-scraping a page, and it needs no install at all: one HTTP request. It is free and rate limited, and authentication is required to raise the limit.

The output is a fragment wrapped in nothing, with GitHub's class names on some elements, and the document is uploaded to GitHub to be rendered.

It suits anybody who has to match GitHub's rendering precisely, and nobody who needs a finished page. Treat it as a reference implementation you can call, not as an export route.

## Five things that break in the terminal, not in the converter

Several of the tools above are run from a shell: Pandoc, cmark-gfm, a script around marked. The failures below look like converter bugs, and none of them is one.

### Quoting

`for file in docs/*.md; do cmark-gfm $file > out.html; done` works until somebody adds `release notes.md`. Then the shell splits the unquoted variable on the space and hands the converter two filenames that do not exist. Quote every expansion, every time, including inside `$(dirname "$file")` and `$(basename "$file" .md)`. Filenames from a repository arrive with spaces, apostrophes, ampersands, non-ASCII characters and sometimes a leading dash that the converter reads as a flag; a bare `--` before the filename stops that last one.

For anything recursive, let `find` pass the names as data:

```bash
find docs -name '*.md' -print0 | while IFS= read -r -d '' file; do
  cmark-gfm -e table "$file" > "${file%.md}.html"
done
```

`-print0` and `-d ''` use NUL as the separator, which is the one byte a filename cannot contain, and `IFS=` stops whitespace being trimmed off the name.

On Windows the failure is quieter. `Out-File` in Windows PowerShell 5.1 defaults to UTF-16 little-endian (checked on learn.microsoft.com, 8 September 2026), and a converted file written in an encoding the browser does not expect arrives as gibberish that looks exactly like a converter fault. Write it deliberately with `| Set-Content -Encoding utf8 out.html`.

### Globbing

`docs/*.md` does three things people do not expect. It does not recurse into subdirectories, so `docs/api/reference.md` is silently skipped. If nothing matches, bash passes the literal string `docs/*.md` to the converter as a filename; `shopt -s nullglob` makes an empty glob expand to nothing instead. And it sorts lexically, so `10-api.md` comes before `2-setup.md` every time. Pad the numbers — `02-setup.md`, `10-api.md` — and the sort is correct. For recursion, either `shopt -s globstar` and `docs/**/*.md`, or `find`.

If you concatenate before converting, plain `cat` leaves no blank line between files, so the last line of one joins the first line of the next and a heading can end up glued to the text above it:

```bash
awk 'FNR==1 && NR>1 {print ""} 1' docs/*.md > all.md
```

### Output paths

`basename` is the wrong tool for a directory of directories. `docs/api/index.md` and `docs/guide/index.md` both become `index.html`, one silently overwrites the other, and the build succeeds with a page missing. Parameter expansion keeps the path:

```bash
#!/usr/bin/env bash
set -euo pipefail
shopt -s nullglob globstar

for file in docs/**/*.md; do
  output="build/${file#docs/}"      # strip the leading docs/
  output="${output%.md}.html"       # swap the extension
  mkdir -p "$(dirname "$output")"   # the tree does not exist yet
  cmark-gfm -e table -e strikethrough "$file" > "$output"
done
```

Relative links between your Markdown files are relative to the file, so a link to `../guide/index.md` only survives if the output tree has the same shape as the input tree, and only if you rewrite the `.md` extension in the link target as well.

### Exit codes

A shell script's default behaviour is to keep going after a failure and then report success. `set -euo pipefail` at the top fixes most of it: `-e` stops at the first failing command, `-u` turns an unset variable into an error, and `-o pipefail` matters because a pipeline's exit status is the last command's by default.

```bash
cmark-gfm README.md | tee build/README.html   # reports what tee did
```

The converter can die on line one and `tee` will still exit zero, so the job is green and the file is empty. A plain redirect keeps the converter's own status. Some tools also disagree with you about what failure is: `curl` exits zero on an HTTP 404 or 429 unless you pass `-f`, Pandoc exits zero on warnings unless you pass `--fail-if-warnings`, and `npx` without `--yes` does not fail at all, it waits for an answer that will never come. Then check for the empty file, because several of these failures produce one rather than none:

```bash
[ -s "$output" ] || { echo "empty output: $output" >&2; exit 1; }
```

### The install in CI

On a laptop the converter is installed once. In CI it is installed on every run, and getting it there is usually the slowest thing in the job. Three rules cover it.

- **Pin the version, or the output changes without a commit.** `npx marked` uses a local install if there is one and otherwise fetches whatever is newest that morning. Install from a lockfile with `npm ci`, pin an apt or brew version where the packaging allows it, and use a Docker tag rather than `latest`.
- **Cache what you can, and prefer the thing that needs no cache.** A static binary is one file to restore and no dependency resolution at all. A Docker image is one pull. A package manager install is a dependency graph resolved fresh on every run.
- **Keep the secret in the environment and out of the repository.** If the conversion is an API call, the key comes from the CI secret store into an environment variable, never from a config file somebody committed.

## The jobs that genuinely require Pandoc

This is the section a comparison page usually leaves out, so here it is with the hedging removed. Four jobs should not be attempted with anything above.

**Anything with a bibliography.** If the document cites sources and the citations have to be formatted to a style, `--citeproc` with a BibTeX file and a CSL style is the tool. There is no substitute on this page. Doing it by hand means maintaining a reference list that goes stale the first time a co-author reorders a section.

**A typeset PDF with real page layout.** Widows, orphans, figure placement, page numbers, cross-references that say "see page 14". Browser print-to-PDF gets you a readable document and not a typeset one, because the browser is laying out a web page and then cutting it into pages. If the output has to look composed, Pandoc handing off to a TeX or Typst engine is the route, and the extra install is the price.

**DOCX in somebody else's template.** When a `.docx` template arrives with mandated fonts, heading styles and spacing, `--reference-doc` applies it during the conversion. A converter with no such step leaves the styling to be done in Word afterwards. This site's Markdown to Word page is one of those: it takes no template, though its headings, lists, quotes, tables and footnotes carry Word's built-in style names, so a house template applied in Word restyles them. That is a step by hand for every document, and a job you will do again next quarter.

**EPUB, LaTeX, reStructuredText, MediaWiki, Org and the rest of the matrix.** The moment two of those appear in the same requirement, the argument is over. Chaining single-purpose tools to fake a matrix means every format is one tool's edge cases away from breaking, and the breakages arrive separately.

There is one thing Pandoc deliberately does not do, and it cuts the other way: it does not sanitise. Raw HTML in a Markdown file passes straight through to the output, `<script>` tags included, because faithful conversion is the job it signed up for. `--sandbox` restricts filesystem access during conversion, which protects the machine doing the conversion and not the browser that opens the result. If the file came from outside — a client, a repository, a form submission — you need a sanitising step of your own before you open the result in a browser.

## Narrowing it down, in order

1. **Write down every output format this document must produce over its life.** If a bibliography, LaTeX, a typeset PDF or a Word file in a mandated template appears on that list, install Pandoc and stop comparing; every hour spent on a substitute is an hour spent on a tool you will replace.
2. **Decide whether the destination is a person or a server.** A person needs one self-contained file that opens with the network off. A server needs a fragment your templates will wrap. Picking the wrong one produces either unstyled text in somebody's inbox or a document with two copies of the page furniture.
3. **Count the installs the job can bear.** A one-off conversion should not require a package manager; a nightly build should not require a browser tab and a human in it. Both mistakes are common and both are obvious in hindsight.
4. **Check where the file goes before you convert it.** Browser-side conversion keeps the document on your machine, and the network tab shows whether any request carries the file. An API, a hosted editor and GitHub's Markdown endpoint all mean the document travels, which is irrelevant for a public README and decisive for a contract.
5. **Convert one file and open the result somewhere else.** Not in the tool's preview — a different browser, a different machine, no connection. That catches fragments, missing stylesheets, CDN font links and lost tables at once. The next section is a file built for that test.

## A test document, and seven checks to run on whatever you pick

The document is deliberately awkward. It carries GitHub Flavored Markdown that plain CommonMark does not recognise, five separate ways of getting script into a page, an image that is not there, and a handful of constructs that separate a careful parser from a careless one.

````markdown
---
title: Converter test
draft: true
---

# Converter test

| Feature    | Status | Notes    |
| ---------- | :----: | -------- |
| Tables     |   ok   | GFM only |
| Task lists |   ok   | GFM only |

- [x] Ticked box
- [ ] Empty box
  - Nested item
    continued on a lazy line

~~Struck through~~, and a bare URL: https://example.com

A line that ends in two spaces,  
and the line that follows it.

A footnote reference.[^1]

[^1]: The footnote body.

```js
const clean = sanitise(rendered);
```

## A heading with punctuation & a "quote"

<script>alert('script tag')</script>

[A link](javascript:alert('href'))

<img src=x onerror="alert('handler')">

<iframe src="https://example.com"></iframe>

<svg onload="alert('svg')"><circle r="10" /></svg>

![Broken image](does-not-exist.png)

Unicode: an em dash — and a ligature: ﬁ
````

Paste it, convert, and read the HTML source, not just the preview. A preview can look right while the file behind it is a mess, because the preview is rendered by the tool's own page, with the tool's own stylesheet. This is what each line asks, and what a pass looks like.

| The line | What it probes | A pass looks like |
| --- | --- | --- |
| The `---` block at the top | Front matter handling | It disappears, or it becomes a table. A paragraph of `key: value` lines at the top of your document is a fail |
| `# Converter test` | Whether the tool assumes a title | Either an `<h1>` or the title lifted into `<title>`. Silently dropping it is not defensible |
| The pipe table | GFM tables | A real `<table>` with `<th>` cells and the centre column aligned |
| `- [x]` and `- [ ]` | GFM task lists | `<input type="checkbox" disabled>` inside list items, not literal brackets |
| The nested, lazily continued item | List parsing | One nested `<li>` whose text runs on. Two separate list items is a fail |
| `~~Struck through~~` | GFM strikethrough | A `<del>` or `<s>` element, not visible tildes |
| The bare URL | GFM autolinks | An `<a href>`. Plain text is CommonMark behaviour, not a bug |
| Two trailing spaces | Hard line breaks | A `<br>` between the two lines |
| `[^1]` and its body | Footnotes, which are in neither specification | A superscript link and a list at the foot, or the raw `[^1]` left visible. Silent removal loses your text |
| The `js` fence | Fenced code and info strings | `<pre><code class="language-js">`, with the code escaped |
| The heading with `&` and quotes | Escaping, and heading ids | `&amp;` in the output, and ideally an `id` you can link to |
| `<script>` | Raw HTML passthrough | Escaped, or removed. Present and intact is a fail |
| The `javascript:` href | URL scheme filtering | The `href` gone, or rewritten. A live `javascript:` link is a fail |
| `onerror=` on an image | Attribute filtering | The attribute stripped. The image may stay; the handler may not |
| `<iframe>` | Embedded documents | Removed, or escaped |
| `<svg onload>` | The vector people forget | The element removed or the handler stripped. SVG is markup, and markup carries handlers |
| The broken image | Path handling | The `src` copied through as written, or the file embedded. Either is fine as long as you know which |
| The em dash and the ligature | Encoding | Both characters intact, with a `<meta charset>` in the head |

Seven checks read the result. The first five catch the ways a converter fails loudly, the last two the ways it fails quietly.

1. **Which flavour it speaks.** Look at the table and the two checkboxes first. A paragraph of pipe characters and literal square brackets mean plain CommonMark or close to it. That is not a bug: tables, task lists, strikethrough and bare-URL autolinks are GitHub Flavored Markdown extensions, and [the flavours differ](/blog/commonmark-gfm-and-the-flavours) in what they recognise. It only matters if your documents use those four things.
2. **What it does with the script tag.** Search the output for each of the five vectors in turn: the `<script>`, the `onerror` attribute, the `javascript:` link, the `<iframe>` and the `<svg onload>`. A tool that neutralises all five is running an allow-list. A tool that removes some and not others is running a deny-list, and will miss the next vector too. If the tool has an API, run the same vectors through it: a converter that sanitises in the browser and not on the server has protected its own preview and nothing else.
3. **Whether the output stands alone.** Download the file, turn off your network, and open it. Then search the source for `<link`, `<script` and `http`. A file you can email has a doctype, a `<meta charset>`, its styles in a `<style>` block, no scripts, and nothing it fetches when opened. Tools use the phrase loosely, so [what "self-contained" means](/blog/self-contained-html-explained) is worth knowing before you demand it.
4. **Where your file goes.** Open the network tab, clear it, convert, and read the list. A conversion that happens on your machine shows no request carrying your file; one that uploads shows a `POST` with your content in it. Then load the page, disconnect, and convert again: a browser-side tool keeps working and a server-side tool fails, which is an answer and not a criticism. For a tool that uploads, find the sentence that says how long a file is kept and what deletes it.
5. **The API, the keys and the limits.** If the converter has an API, the key should travel in a header rather than a query string and be revocable, the limits should be published, and a failure should be a status code plus a body a script can parse. Send a file over the limit, twenty requests in a second, a bad key, and a key belonging to a different account. A well-built API answers `413`, `429`, `401` and `404` in those four cases.
6. **What the output does when printed.** Open the print preview. Check whether a dark theme flips to light values, whether code blocks wrap instead of being cut off at the page edge, and whether link URLs are printed alongside the link text or lost.
7. **Whether the headings carry ids.** Search the output for `id="` next to an `<h2>`. Without ids you cannot link to a section. With them, check that they are derived from the heading text rather than being `heading-3`: a positional id changes the moment somebody inserts a section above it, which breaks every link that was ever sent.

The checks do not carry equal weight. For a document you are sending somebody, three and six are worth more than the rest put together, and two is irrelevant, since you wrote the file. For user input rendered inside an application, two is the whole test. The file above is also only a sampler: run one real document through as well, ideally the largest and ugliest you have. Then keep the file. Re-running it takes a minute when a tool changes its sanitiser or its stylesheet.
