---
title: MarkItDown alternatives, sorted by why you are looking
description: MarkItDown is a Python library aimed at LLM pipelines, and its own README says so. Here is what to use when that is not the shape of your problem.
date: 2026-09-22
tag: Converting
keywords: markitdown alternative, markitdown vs docling, markitdown without python, convert documents to markdown for llm, microsoft markitdown, markitdown pdf
---

Nobody searches for a MarkItDown alternative because MarkItDown is bad. They search because the file is open in a browser tab on a machine with no Python on it, or because the PDF is a scan with no text in it to extract, or because the Markdown was for a person to read and it does not read like something a person would write. The tool is fine. It was built for one shape of problem, and the shape is stated plainly in its own documentation — which is more than most projects do.

If your pipeline is Python, your files are on disk beside it, and the Markdown is going into a model, MarkItDown is the right default and nothing here beats it. Look elsewhere when there is no Python where the document is, when the input is a scanned PDF, when the Markdown has to go back out as something else, or when the document must not leave the machine at all.

## What MarkItDown actually is

A thin, well-chosen wrapper: a Python utility that converts files to Markdown for text analysis pipelines. Its README says the output "may not be the best option for high-fidelity document conversions for human consumption". The more interesting document is `pyproject.toml`, because the optional dependencies are the spec sheet (checked on github.com/microsoft/markitdown, 22 September 2026):

| Format | What reads it |
| --- | --- |
| `.docx` | `mammoth` |
| `.pptx` | `python-pptx` |
| `.xlsx` / `.xls` | `pandas` with `openpyxl` or `xlrd` |
| `.pdf` | `pdfminer.six` and `pdfplumber` |
| Audio | `pydub` with `SpeechRecognition` |
| YouTube | `youtube-transcript-api` |
| HTML | `beautifulsoup4` and `markdownify` |

Python 3.10 to 3.14, `pip install 'markitdown[all]'`, or one extra at a time — `pip install 'markitdown[pdf, docx, pptx]'` — which is the sensible install once you know which three you need.

Knowing the list tells you where the ceiling is before you hit it. The Word reader is Mammoth, so MarkItDown inherits [what Mammoth does and does not carry across](/blog/mammoth-js-and-docx-parsers). The PDF readers are text extractors: they pull the text a PDF declares, and a scanned page comes out empty, because there is no text in it to extract at all. OCR exists, through a plugin that sends the page to a vision model you supply a key for, or through Azure Document Intelligence — both of which are network calls.

And there is the scope note, which decides most of this article:

> We cannot accept additional applications, services, or servers. This includes: web servers, REST or HTTP APIs, and hosted conversion services; web frontends and browser-based user interfaces; desktop and mobile applications.

That is not a gap. It is a deliberate boundary, stated in the contributing guide, and it means the project will never grow the thing half the people looking for an alternative actually want.

## The four reasons people look

### 1. There is no Python where the document is

This is the common one and it is not a technical objection. The document is a Confluence page, a ticket, a Google Doc, a thread — or it is a `.docx` on a laptop belonging to somebody who does not have a terminal and is not going to get one. A pipeline that starts with `pip install` has already failed for that person.

What works instead is a converter that runs where the document already is: a browser tab, an extension in the toolbar, a phone. The conversion itself is not the hard part — `mammoth` has a JavaScript build, `turndown` was always JavaScript — so browser-side conversion of Word, HTML, spreadsheets and decks is ordinary now, and nothing is uploaded when it happens in the page.

### 2. The input is a PDF and the PDF is a picture

`pdfminer.six` and `pdfplumber` are good at what they do, which is reading the text a PDF file states. A scanned contract states no text.

If PDF is the real input, the tool built for it is **Docling**, from IBM Research and now in the LF AI & Data Foundation: page layout, reading order, table structure, formulas, OCR for scans, and a document model underneath rather than a text buffer. It is much heavier — model weights download on first run — and that weight is the feature. The table further down puts both beside the rest of the field.

### 3. The Markdown has to go back out

MarkItDown converts *to* Markdown. That is the whole design: Markdown is its only target, which is not true of Pandoc.

The moment the job is "we have the Markdown and now it needs to be a Word file the legal team can redline", you are looking at a different tool. [Pandoc](/blog/what-is-pandoc) is the reference answer for that direction and for the format matrix in general — one source, several outputs, kept in step.

### 4. The document must not leave the machine

Read this one carefully, because "runs locally" and "no network" are not the same sentence.

MarkItDown's built-in converters are local. Its best results on hard inputs are not: Azure Document Intelligence and Azure Content Understanding are cloud services and each call is billable, and image descriptions work by sending the image to an LLM through a client you construct yourself. All three are opt-in and none is a surprise — the documentation is clear — but a compliance answer that says "it runs locally" while the pipeline passes a flag that uploads the page is the kind of thing that only gets discovered in an audit. Where a converter sends your file is a question worth asking of every tool on this page, including this site's own, and the last section answers it for that one.

## When MarkItDown stays on the list

Being fair to it is also the useful part, because it tells you when to stop reading.

- **YouTube transcripts and audio.** If a video URL or a `.wav` is on the list, MarkItDown is on the list.
- **Outlook `.msg` files.** A genuinely awkward format, handled.
- **ZIP archives, iterated.** It walks the contents and converts each one.
- **The plugin system.** A format you need and nobody supports is a package you publish, not a fork you maintain.
- **An MCP server.** `markitdown-mcp` puts the whole thing in front of an assistant, for a file that is already on the machine the assistant can reach.

## Ten converters, by what each reads

Here are the tools named above beside the rest of the field, with the columns a front page leaves out: where each runs, what it does not read, and what Markdown is to it. Checked against each project's own documentation, 22 September 2026.

| Tool | Runs | Reads pptx | Reads epub | Markdown is | Pictures |
| --- | --- | --- | --- | --- | --- |
| Pandoc | Locally | Yes, since 3.8.3; no notes | Yes | A first-class target | `--extract-media` writes them out |
| calibre | Locally | No | Yes | A TXT output mode | References kept only with a flag |
| LibreOffice Writer | Locally | Opens the deck, saves from Writer | Yes | A save-as filter, CommonMark | Not addressed in the docs |
| Google Docs | Hosted | Opens it, exports from Docs | No | Download and import | Not addressed in the docs |
| MarkItDown | Locally | Yes, with notes | Yes | The only target | Filenames, or data URIs on request |
| Docling | Locally | Yes | Yes | One of several outputs | Embedded or referenced |
| CloudConvert | Hosted | Yes | Not listed for md | One output among hundreds | Server-side, per the service |
| Turndown | A library | No | No | The only target | Passed through from the HTML |
| Mammoth | A library | No | No | A deprecated second output; HTML is the main one | A callback you write |
| python-pptx | A library | Yes, including notes | No | Nothing is produced | `shape.image.blob`, yours to write |

This site's own converter is not in the table. The next section says what it reads and what it does not.

## Where this site sits

TransformPipe, the tool behind this site, is the browser-side answer to reason one. Word, PowerPoint, EPUB, spreadsheets, HTML, CSV, JSON, and Notion, Confluence, Obsidian and Evernote exports become Markdown in the page, and the file is not uploaded. Against the table's columns: it reads a `.pptx` with its speaker notes, it reads an `.epub`, and pictures are embedded in the Markdown, up to 2 MB of them in one document.

The answer to reason four has two halves. After a conversion the page sends a count of which conversion ran, and an analytics event if you allowed analytics; neither carries anything from the file. The same converters are also behind an API, a command-line client, a browser extension for the page you are reading and [an MCP server for an assistant](/agents). The extension converts on your machine. Through the API, the command line and the assistant, the document goes to this site's server.

The limits, in the same spirit as the scope note above: **no PDF comes in**, and none will — reading a PDF acceptably means layout models and OCR, which means a server, which would remove the one property that makes a browser converter worth having. A PDF is only a way out, through the print dialog or the API. No audio, no video, no YouTube. And going out, the list is short beside Pandoc's: HTML, [a Word file](/markdown-to-word), an EPUB, and Confluence, Jira or Slack markup.

If the answer to "where does this run" is "in a Python process next to the files", install MarkItDown. If it is "in the tab I am looking at", no Python library is for you, and that is the whole reason the list exists.
