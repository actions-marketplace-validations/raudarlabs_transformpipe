---
title: "How to Convert Google Docs to Markdown: Every Route and What It Costs"
description: Google Docs exports Markdown itself now. What File to Download to Markdown keeps, when the .docx route is better, and the Docs features Markdown cannot hold
date: 2026-09-08
tag: Converting
keywords: google docs to markdown, convert google doc to markdown, export google docs as markdown, google docs markdown export, docs to markdown add-on, download google doc as md, google doc to markdown with images
---

A Google Doc is not a file. It is a document model living on Google's servers, and every way of getting it onto your disk is an export — a lossy rendering of that model into some other shape. Markdown is the smallest shape on the menu. It has six heading levels, emphasis, lists, links, code and, if you are lucky with the flavour, tables. Everything else in your document has to be dropped, flattened or faked.

Most of the time this is exactly what you want. You wrote the draft where the comments and the collaborators were, and now it needs to live in a repository, a static site or a wiki, as text a diff can read. The friction is that the losses are silent. You download the `.md`, glance at the first screen, see your headings, and only notice three weeks later that the appendix table lost its merged header, that the images are gone, and that the fourteen unresolved comments — the reason anybody cared about this document — never existed in the export at all.

There are five routes out by hand, and they lose different things: the native Markdown export, the `.docx` download converted afterwards, the zipped HTML download, an add-on running inside Docs, and the clipboard. For many documents at once there are also the Drive and Docs APIs. This piece is about which one to use, and about the specific Google Docs features that no route can carry, because Markdown has no syntax for them.

If the document is text — headings, paragraphs, lists, links, some emphasis — use the native export, File → Download → Markdown (.md). If it has images, tables with merged cells, or footnotes you need to keep, download it as `.docx` or as zipped HTML and convert that, because both carry structure the `.md` export has nowhere to put. Comments, suggestions, page breaks, headers, footers and drawings have no Markdown syntax at all, so resolve the comments and accept the suggestions before you export anything.

## Why getting Markdown out of a Google Doc is fiddlier than it looks

The awkwardness starts with where the content actually lives. A Google Doc's text sits in one place, its comments sit in another, and its suggested edits sit in a third. That is not a metaphor: comments and replies are separate resources in the Drive API, not part of the document body, and each comment is either anchored to a region of a particular revision or unanchored and attached to the file as a whole (checked on developers.google.com, 8 September 2026). Suggestions are stored inside the document but as a parallel layer, which is why reading a document programmatically makes you choose a view mode — the API's `SUGGESTIONS_INLINE` mode is the only one whose indexes you can use for a subsequent edit, and `PREVIEW_SUGGESTIONS_ACCEPTED` hands you the text as it would read if every suggestion were taken (checked on developers.google.com, 8 September 2026).

An export has to pick one layer and throw the others away. It picks the body text. So the review conversation — which is the part of a Google Doc that Word and Markdown and everything else are worst at — is gone before the conversion even begins. No tool on this page can change that, and any tool claiming to keep your comments is either putting them in a separate file or describing something else.

The second problem is that Markdown is not one target. Plain CommonMark has no tables, no strikethrough and no task lists; GitHub Flavored Markdown adds all three; footnotes are in neither specification and exist only as an extension. So "does it keep tables?" is partly a question about the exporter and partly a question about which flavour it writes, and the two get conflated in every comparison you will read. Google's own help page describes the syntax it handles in Docs as headings at six levels, italics, bold, bold-and-italic, strikethrough and links (checked on support.google.com, 8 September 2026) — a short list, and a fair description of the ambitions of the native export.

The third problem is images. A `.md` file is one text file. There is no folder beside it, no archive around it, and Markdown's image syntax is a path or a URL — it holds a reference, never the bytes. Any single-file Markdown export therefore has to either point at somewhere the image still lives, inline it as an encoded blob, or leave a gap. None of those three is what you wanted, which is why the image-heavy document is the case where the native export stops being the right answer.

## The routes side by side

| Route | Best for | What it keeps | What it drops | Price |
| --- | --- | --- | --- | --- |
| File → Download → Markdown (.md) | A text document, right now | Headings, lists, links, emphasis, strikethrough, simple tables | Images as files, comments, suggestions, page layout | Free with a Google account |
| File → Download → Word (.docx), then convert | Images, complex tables, batches, anything scripted | Whatever the second converter keeps; the images are in the `.docx` as real files | Comments and suggestions still gone | Free; converter may need an install |
| File → Download → Web page (.html, zipped) | Documents where the images matter most | Full HTML structure plus an images folder | Nothing Markdown wanted, but you convert twice | Free with a Google account |
| Docs to Markdown add-on | Converting part of a document | Footnotes, merged table cells, heading structure | Images become path placeholders you must fill | Free, Apache 2.0 |
| Copy as Markdown (right-click) | A few paragraphs | Inline formatting and links | Everything not selected; images | Free, off by default |
| Copy and paste into a Markdown editor | A section, into a tool you already use | Whatever the target editor's paste handler understands | Varies wildly by editor | Free |
| Docs API + Apps Script | Many documents, on a schedule | Anything you write code to keep | Whatever you do not write code to keep | Free; you write it |
| Drive API export to `text/markdown` | Automating the native export | The same as File → Download | The same as File → Download | Free; API quota applies |

## The native Markdown export, and what it actually keeps

Google Docs exports Markdown itself. The path is File → Download → Markdown (.md), and it arrives with three companions: Markdown import, so a `.md` opened through File → Open becomes a Doc; Copy as Markdown on the right-click menu for a selection; and Paste from Markdown for the return trip (checked on support.google.com, 8 September 2026). Import and export are on by default. The copy and paste pair are off by default, and live behind Tools → Preferences → Enable Markdown (checked on workspaceupdates.googleblog.com, 8 September 2026). If Copy as Markdown is not on your context menu, that setting is why.

The same export is available to code. Google Docs files can be exported through the Drive API to nine MIME types — `.docx`, `.odt`, `.rtf`, `.pdf`, `text/plain`, `text/html`, zipped HTML, EPUB and `text/markdown` (checked on developers.google.com, 8 September 2026). That last one is the native export under a different door, which matters if you want the same result without a person clicking a menu.

Import also works from Drive, through Open with → Google Docs, so the export round-trips: bring the `.md` back and it becomes a Doc again.

What you get is the whole document in one action, as plain UTF-8 text, with no install, no add-on and no third party in the middle. What you do not get is any choice. There is no option for the flavour, an image directory or front matter, and it is the document or nothing: a selection goes through Copy as Markdown instead. Comments and suggestions are absent, with no warning that they were there, and page layout, headers, footers and section breaks have nowhere to go.

This is the route for a document that is genuinely text. A meeting note, a spec, a blog draft, a README that was written in Docs because that is where the reviewers were. If you can scroll the whole document and see nothing but headings, paragraphs, lists, links and the occasional table, everything below this section is unnecessary work.

## Download as .docx, then convert the .docx

The other route is to let Google produce a `.docx` and hand that to a converter built for the job. It sounds like the long way round and it is frequently better, for one reason: a `.docx` is a zip archive with a `media` folder in it, so the images survive the first leg of the journey as actual files. The second leg then has something to work with.

It also opens the door to every option the native export does not have. Pandoc's `.docx` reader takes `--extract-media` to write the embedded images out to a directory and rewrite the links to match, and `--track-changes` with `accept`, `reject` or `all` to decide what happens to revision marks. It is free and GPL licensed, written in Haskell, and it needs installing.

```bash
pandoc --from docx --to gfm --extract-media=./media report.docx -o report.md
```

That writes the images out beside the text. Adding `--track-changes=accept` resolves revision marks to the accepted text rather than leaving markup in the prose.

A browser converter needs no install. TransformPipe, this site's own tool, has a [Word to Markdown converter](/word-to-markdown) that reads a `.docx` of up to 50 MB in the browser without uploading it. It has no options, and it does not do what `--extract-media` does: pictures are embedded in the Markdown as `data:` URIs, up to about 1 MB each once encoded and 2 MB for the whole document, and one that does not fit becomes its alt text, or nothing if it had none. A merged cell is written once and the cells after it shift left, footnotes arrive as a numbered list at the end rather than as `[^1]` footnotes, comments are dropped, and tracked changes come out as if all had been accepted. For image files in a folder or a choice of flavour, use Pandoc.

Whichever converter does the second leg, a few things hold:

- File → Download → Microsoft Word (.docx) produces a standard Office Open XML archive
- Headings survive as paragraphs carrying a `w:pStyle` reference, which is what converters look for
- It is two conversions instead of one, and two chances to lose something: the `.docx` is an intermediate file you have to keep track of, and Google's `.docx` writer has its own quirks to inherit
- A directory of `.docx` files is a shell loop, so the route scripts and batches with the tools your build already has
- A `.docx` also opens in Word, LibreOffice and anything else, which makes it a useful checkpoint: if the Markdown is wrong, you can open the `.docx` and see whether the problem was Google's export or your converter

This route suits anybody with images, anybody converting more than one document, and anybody who needs the output to satisfy a specific target — a docs site with a strict image directory, a repository with a linter, a wiki that only takes CommonMark.

## Download as zipped HTML when the images matter most

File → Download → Web page (.html, zipped) gives you an archive containing the document as HTML and its images as separate files in a folder. This is the highest-fidelity export Google offers of the visible document, and it is the one to reach for when the pictures are the point — a design review, a runbook full of screenshots, a report with charts pasted in.

You then have an HTML to Markdown problem, which is a well-solved one. The [HTML to Markdown libraries](/blog/turndown-and-html-to-markdown-libraries) all handle the structural elements; the work is in throwing away Google's inline styles, which are extensive, and in fixing up the image paths so they point at wherever the images ended up.

What is in the archive:

- One `.html` file and an images directory; the same export is available through the Drive API as the zipped-HTML type
- Heading elements are real `<h1>`–`<h6>` tags, so heading structure converts cleanly
- Tables are real `<table>` markup, which means `colspan` and `rowspan` survive as far as the HTML; whether a merged cell survives the next step depends on the converter and on the Markdown flavour you are writing into
- Style attributes are inline on nearly every element, along with generated class names, and are safe to discard wholesale
- Image filenames are Google's, not yours, and the paths need rewriting

It is two conversions again, the second one needs configuring, and the zip is a container to unpack, which is one more step in a script. In return the intermediate is easy to inspect: open the HTML in a browser and what is in the file is what was in the document. That makes this the route for screenshot-heavy documents, and for anybody who wants to see what Google thinks the document contains before deciding what to keep.

## The routes that are not File → Download

Three ways out that never touch the download menu. They exist because sometimes you want part of a document, or you want it now, or you want it for two hundred documents without a person in the loop.

### Docs to Markdown, the add-on

Docs to Markdown, known by its repository name gd2md-html, is a Google Docs add-on that opens as a sidebar and converts the document — or just the selection — to Markdown or HTML. It is free and Apache 2.0 licensed, installed from the Google Workspace Marketplace, and it asks for two permissions only: access to the current document, and permission to create a sidebar (checked on github.com/evbacher/gd2md-html, 8 September 2026).

It is more careful about document structure than the native export, and its documentation states its limits. Footnotes convert to standard Markdown footnotes. Tables convert to HTML tables even in the Markdown output, which is how it keeps merged rows and columns; a single-cell table becomes a code block. Images become placeholder paths of the form `images/image1.png`, and the documentation tells you plainly that you must move the images to your server and change the paths — and warns that the order of images in the zip is not always the order they appear in the document, so check every one. Equations raise a red warning suggesting MathJax or LaTeX if your publishing platform supports it. And, as with every `.docx` and Docs converter, headings only convert if they are real heading styles: text that is merely bold and large converts as a normal paragraph.

The merged cells survive as HTML inside your Markdown, which not every renderer accepts. A selection that includes a table has to include all of it, or the add-on will not see the containing table element. And it works on one document at a time, in a sidebar, in Google Docs only.

It suits people publishing out of Docs regularly, especially into a platform that wants footnotes, and anybody who needs one section of a long document rather than the whole thing — that alone is a reason to install it.

### Copy and paste, through the HTML clipboard

Copying from a Google Doc puts two things on the clipboard: plain text and an HTML flavour. The HTML flavour carries the structure — headings as heading elements, lists as lists, links as anchors, bold as `<b>` or a style. An editor with a paste handler that reads that flavour and converts it can turn a pasted selection into Markdown without any file leaving anywhere.

This works far better than it should, and it is the fastest route in existence for a few paragraphs. Where it breaks is predictable. Editors differ enormously in what their paste handlers understand: some convert headings, lists and links and drop everything else; some paste the plain-text flavour and lose all structure; some paste raw HTML into your Markdown file. Images never come across as files — at best you get a reference to a Google URL that only works while you are signed in, and at worst nothing. And Google's HTML puts inline styles on almost everything, so a naive handler produces Markdown littered with `<span>` tags.

Copy as Markdown does the conversion in Docs itself and takes the editor out of the question, once Tools → Preferences → Enable Markdown is ticked.

This is for moving a section, not a document. If you are pasting more than a few screens' worth, you are doing by hand what File → Download does in one action.

### The Docs and Drive APIs, for many documents

If the answer has to run without a person, there are two levels. The low-effort one is the Drive API's export endpoint with the `text/markdown` MIME type: you get exactly the native export, for any document you can read, in a script. That is enough for most automation, and it inherits every limitation of the native export.

The high-effort one is the Docs API, which hands you the document as structured JSON — a body of structural elements, paragraphs carrying named styles, tables as rows of cells, lists resolved against list properties. You then write the Markdown yourself, which means you decide what a page break becomes, what happens to a smart chip, whether a suggestion is accepted or rejected, and where the images go. It is real work, and it is the only route where the losses are your choices rather than somebody else's defaults.

The Docs API exposes suggestion state, so accepting or rejecting is your decision, and comments are reachable through the Drive API, to be written into a separate file. Against that, you are writing and maintaining a converter, with OAuth scopes, quotas and credentials to manage, and every Docs feature you forget about is a silent bug.

This is for teams whose documentation genuinely lives in Docs and has to appear in a repository or a site continuously. If it is a one-off migration of thirty documents, the `.docx` route and a shell loop will beat writing this by a wide margin.

## What Google Docs has and Markdown has no syntax for

This is the part no export can fix, and the part worth reading before you blame a converter. The items below are not conversion failures. They are features with no Markdown equivalent, so every tool either drops them, flattens them into something else, or emits HTML and hopes your renderer allows it.

| Google Docs feature | Nearest Markdown equivalent | What actually happens |
| --- | --- | --- |
| Comments and replies | None | Dropped. They are separate Drive resources, not document content |
| Suggested edits | None | Flattened to one version of the text, usually with suggestions accepted |
| Page breaks | A thematic break, `---` | A horizontal rule on a page that has no pages, or nothing at all |
| Headers and footers | None | Dropped, page numbers included |
| Section breaks and columns | None | Dropped; multi-column text becomes one column in reading order |
| Drawings and inserted charts | An image reference | An image at best, a gap at worst; never editable again |
| Smart chips (people, dates, files) | Plain text or a link | Reduced to their label, or to a link only colleagues can open |
| Equations | None in CommonMark or GFM | Dropped, or emitted as LaTeX if your platform renders it |
| Table of contents | A hand-written list of links | A static snapshot that stops matching the moment you edit a heading |
| Bookmarks and internal links | Heading anchors | Broken unless your renderer's slug rules match the anchors in the export |
| Footnotes | An extension, in no specification | Depends entirely on the tool and the renderer at the other end |
| Fonts, colours, spacing, margins | None | Dropped, which is usually the reason you wanted Markdown |

Three of those deserve saying out loud.

**Comments are the biggest loss and the least visible.** A Google Doc that has been through a real review is half body text and half margin conversation, and the margin conversation is where the decisions were made. Export it and you keep the half a machine can diff. If those threads matter, resolve them first, or copy the ones that matter into the document as text before you export. There is no route on this page that keeps them, and there is no warning when they go.

**Suggestions must be dealt with before you export, not after.** A document in suggesting mode contains two readings of itself. An export picks one — normally the accepted one — and you will not be able to tell from the Markdown which sentences were somebody's proposal and which were agreed. Accept or reject everything, then export. If you cannot, use the `.docx` route with Pandoc's `--track-changes=all`, which at least puts the revision information into the output where you can see it.

**Internal links break in a way you will not notice.** Heading anchors in Markdown are generated by whatever renders the file, using its own slug rules, and those rules differ between GitHub, a static site generator and a browser-side converter. A cross-reference that worked in Docs becomes a link to an anchor that does not exist, and a broken in-page link fails silently: the page just does not move. Check every internal link after a conversion, or drop them and use section titles in the prose instead.

## What to settle before you export

1. **Look at the document before you pick a route.** Scroll it end to end and count images, tables with merged cells, footnotes, and anything drawn rather than typed. Zero of all four means the native export is right and anything else is wasted effort; one or more of them means the `.docx` or zipped-HTML route, because the native export has nowhere to put them.
2. **Deal with the review layer first.** Resolve the comments, accept or reject the suggestions, and take the document out of suggesting mode. Do it after the export and you are reconciling two documents by hand; do it before and the export is simply correct.
3. **Decide where the images will live before you convert.** A Markdown file holds references, not pictures, so you need a directory and a path convention. Pandoc's `--extract-media` picks one for you; the add-on gives you `images/image1.png` placeholders to fill; the native export gives you neither.
4. **Match the flavour to the destination.** If the target renders CommonMark and nothing else, your tables and strikethrough will not appear, no matter how well they converted. Establish what the receiving platform supports, then convert into that, not into whatever the tool writes by default.
5. **Convert one representative document and read all of it.** Not the first screen — the appendix, the tables, the footnotes, the internal links. It is the only way to catch the things that failed quietly.
6. **Ask whether the document should stay in Docs.** If it is reviewed by people who will never open a pull request, exporting it to Markdown once a month is a treadmill. Convert what needs to live in the repository and leave the rest where the reviewers are.

A wiki raises the same questions with different exports: [converting a Confluence page to Markdown](/blog/convert-confluence-page-to-markdown) goes through them.
