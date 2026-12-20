# Document Converter

A privacy-first, browser-based document converter. Files are processed locally in the user's browser and are not sent to an application server.

## Features

- Batch selection and drag-and-drop upload (25 MB per file).
- Read selectable PDF text with PDF.js.
- Extract text and HTML from DOCX files with Mammoth.
- Read TXT, Markdown, HTML and CSV files.
- Export to PDF, DOCX, TXT, HTML or Markdown.
- Download converted files individually or together as a ZIP.
- Dedicated conversion guides for PDF to Word, Word to PDF, PDF to Text, Markdown to HTML, CSV to HTML and Text to PDF.
- Conversion landing pages include unique metadata, canonical URLs, FAQ and breadcrumb structured data.
- Tool-specific input validation and preselected output formats.
- CSV parsing supports quoted fields, escaped double quotes, commas and line breaks inside quoted values.
- Responsive layout, dark mode and accessible status feedback.
- GitHub Pages deployment, JavaScript syntax validation and SEO contract tests.

## Run locally

Serve this directory with any static HTTP server, or open `index.html` in a modern browser. CDN libraries require an internet connection.

## Important limitations

- Scanned/image-only PDFs are not OCR-processed; only selectable PDF text is extracted.
- PDF export currently creates a clean text-based PDF. It does not preserve original page layout, images, tables or styling.
- DOCX export currently creates a text-based Word document and does not preserve source formatting.
- DOCX import extracts document content; advanced layout fidelity is not guaranteed.
- Legacy `.doc` files are not supported reliably. Convert them to `.docx` first.
- Markdown-to-HTML support is intentionally lightweight and does not implement all CommonMark features.
- Browser memory and device capability limit practical batch size. Files are not uploaded, but third-party CDN libraries are loaded at runtime.

## Privacy

Document contents are processed in the browser. No file-upload endpoint, account or server-side conversion service is used by this project. Third-party libraries are downloaded from their respective CDNs. Avoid processing highly sensitive documents on shared or untrusted devices.

## Technology

HTML, CSS, JavaScript, PDF.js, Mammoth, jsPDF, docx.js and JSZip.
