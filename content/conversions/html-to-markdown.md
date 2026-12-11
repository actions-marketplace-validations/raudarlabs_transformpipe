## What comes across

Everything inside `<body>` that has a Markdown form gets one. A stray asterisk or underscore in the text is escaped. Entities are decoded: `&copy;` arrives as ©, and `&lt;b&gt;` as a real `<b>` tag.

| In the HTML | In the Markdown |
| --- | --- |
| `<h1>` to `<h6>` | `#` to `######` |
| `<strong>`, `<em>`, `<del>` and their short forms | `**bold**`, `*italic*`, `~~struck~~` |
| `<a href>` | `[text](address)`, or `<address>` when the text is the address |
| `<img>` | `![alt](src)`, the `src` exactly as written |
| `<ul>`, `<ol>` | `-` and `1.` lists, each level indented two spaces |
| A checkbox in a `<ul>` item | `- [x]` or `- [ ]` |
| `<table>` | A table, the first row as its header |
| `<pre><code class="language-js">` | A fenced block marked `js` |
| `<code>`, `<blockquote>`, `<hr>`, `<br>` | `` `code` ``, `>`, `---`, a line break |

Tables are tidied: columns empty in every row are dropped and cells are not padded. A `<caption>` becomes a bold line above the table.

## What is left behind

- **The `<head>`**: title, meta tags, stylesheets and scripts, so a page titled only in `<title>` arrives untitled.
- **`<script>`, `<style>`, `<noscript>`, `<template>`, `<svg>` and `<iframe>`**, with everything inside them, so an embedded video or map leaves nothing.
- **`<nav>` and `<footer>`**, contents included, wherever they sit. `<header>` and `<aside>` are kept.
- **Comments, and every `class`, `id` and `style`.** `<u>`, `<mark>`, `<sub>` and `<sup>` keep their words and lose the mark: `H<sub>2</sub>O` arrives as H2O.
- **Pictures embedded as `data:` addresses**, alt text and all, so a self-contained page loses its pictures.
- **Tags Markdown has no word for.** None is passed through as HTML: `<details>`, `<dl>` and `<figcaption>` arrive as plain paragraphs, and so does a warning box marked only by its class.

## An example

A saved release page:

```html
<!DOCTYPE html>
<html>
<head><title>Release 2.4</title><style>h1 { color: navy; }</style></head>
<body>
<nav><a href="/">Home</a> <a href="/blog">Blog</a></nav>
<h1>Release 2.4</h1>
<p>Adds <strong>offline mode</strong> and fixes the <em>sync</em> bug.
See <a href="https://example.com/changes">the changelog</a>.</p>
<ul>
  <li><input type="checkbox" checked> Update the docs</li>
  <li><input type="checkbox"> Tell support</li>
</ul>
<table>
  <tr><th>Platform</th><th>Status</th></tr>
  <tr><td>macOS</td><td>Shipped</td></tr>
  <tr><td>Windows</td><td><del>Beta</del> Shipped</td></tr>
</table>
<pre><code class="language-bash">npm install app@2.4</code></pre>
<footer>© 2026 Example Ltd</footer>
</body>
</html>
```

becomes:

````markdown
# Release 2.4

Adds **offline mode** and fixes the *sync* bug. See [the changelog](https://example.com/changes).

- [x] Update the docs
- [ ] Tell support

| Platform | Status |
| --- | --- |
| macOS | Shipped |
| Windows | ~~Beta~~ Shipped |

```bash
npm install app@2.4
```
````

The menu, footer, stylesheet and title are gone, and the wrapped line is joined.

## Clearing a saved page first

A page saved from a browser is mostly not the article. Around it sit a masthead, menus, a cookie notice, a newsletter form, related links, comments and a footer. The converter cannot tell these from paragraphs: it removes elements by tag name and nothing else. A menu in a `<nav>` goes; the same menu built from `<div>` elements is converted in full, in document order, and the article ends up somewhere in the middle of a long file. A masthead in a `<header>` comes through too.

Three ways to hand over only the article:

- **Name the element yourself.** With the page open in Chrome or Edge, run `copy(document.querySelector('main').outerHTML)` in the developer console, then paste the clipboard into the converter. Swap `main` for whichever selector wraps the article: `article`, `[role="main"]` and `.post-content` are worth trying. This copies the page as the browser built it, which matters on a site that renders in JavaScript: the file `curl` or `wget` fetches from one is an empty `<div>` and some script tags, and converts to nothing.
- **Let the extension find it.** The [browser extension](/extension) works on the open page. It picks out the article, or takes only what you have selected, and writes link and picture addresses in full. On a page with no article to find, such as a dashboard or a search result, it converts the whole page.
- **Delete it afterwards.** Convert the whole page and cut the menus out of the Markdown. That is fine for one page, and the same edit again for every page after it.

## Limits

- `.html`, `.htm` or `.xhtml` files, or pasted HTML source, up to 10 MB at a time. Several files count together and become one document, with a `---` between them.
- The file is converted in your browser, not uploaded. It reaches your account only if you sign in and press Save, and a saved document can be at most 4 MB.
- The file is read as UTF-8, whatever its `<meta charset>` says: a Windows-1252 page loses its accented letters to replacement marks.
- There is no article detection: cookie notices and sidebars come through unless you clear them out first, as above.
- Addresses are copied, not resolved. A link or a picture at `/img/diagram.png` arrives with exactly that path, which now points from wherever the Markdown is kept instead of from the site it came from.
- A code block needs a `<code>` alone in its `<pre>`, with no whitespace around it, and takes its language only from a `language-…` class on that `<code>`. The `<span>` elements a syntax highlighter wraps around each word do no harm: only the text inside them is kept. A bare `<pre>` becomes unescaped text whose line breaks vanish when rendered.
- Merged cells are not spread: a `colspan` or `rowspan` cell takes one place and the rest of the row moves left. Nested tables flatten, and a `<br>`, a list or a second paragraph in a cell runs its words together.
- Markup shown as text is decoded with the other entities, so `&lt;script&gt;` arrives as a real `<script>` tag. A renderer that allows raw HTML will treat it as one: Markdown made from a page you did not write should be sanitised where it is rendered.
- A list inside a numbered item is indented two spaces, fewer than CommonMark needs, so it does not nest.

## Questions

### Can I convert a web page from its URL?

No: this page needs the file or its source. Save the page as HTML and drop it here, or use the browser extension, which converts the open page and finds its article first.

### Is there an HTML to Markdown API?

Yes: post the HTML as the request body to `/api/v1/documents?kind=html-to-markdown` with an API key from your account menu. The same converter runs on the server and saves a document; `GET /api/v1/documents/:id` returns its Markdown.

```bash
curl -H "Authorization: Bearer tp_live_…" \
     --data-binary @page.html \
     "https://transformpipe.com/api/v1/documents?kind=html-to-markdown&name=page.md"
```

### How do I convert HTML to Markdown in Python?

There is no Python package. A script can call the API with `requests`; for a conversion inside Python, [this comparison of libraries](/blog/turndown-and-html-to-markdown-libraries) covers html2text and Pandoc.

### Will an HTML table become a Markdown table?

Yes, with its first row as the header, since a Markdown table needs one. Bold, italic, struck text, links and pictures in a cell survive; inline code loses its backticks.

### Why are the pictures missing?

Either they were `data:` addresses, which are dropped, or they live in the folder a browser saves beside the page. Paths are kept as written, so they show only with that folder next to the Markdown; [how to open an .html file](/how-to/open-html) explains it.
