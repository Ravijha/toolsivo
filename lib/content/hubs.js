// Original intro text, a task-based "which tool do I need?" guide and FAQs for the hub pages:
// each /category/[id]/ page, the /tools/ page ("all-tools") and the /games/ page ("games").
// guide entries are [task, slug] — slugs point to /tools/<slug>/ (or /games/<slug>/ for the games hub).
const hubs = {
  image: {
    intro: [
      "Most image jobs are small but urgent: a photo that is too large for an online form, a picture that needs to be square for a profile, a screenshot that should point at one button, or a phone photo that came out sideways. These image tools handle those everyday tasks in seconds, straight in your browser.",
      "Because every tool works on your own device, your photos are never uploaded to a server. That makes them safe for ID photos, documents and personal pictures, and fast even on a slow connection. Each tool keeps the original file untouched and gives you a new copy to download as JPG, PNG or WebP.",
    ],
    guide: [
      ["Make a photo smaller for an online form or email", "image-compressor"],
      ["Crop to a square or resize to exact pixels", "image-cropper-resizer"],
      ["Create a passport or visa photo and a print sheet", "passport-photo-maker"],
      ["Turn a sideways or mirrored photo the right way round", "rotate-flip-image"],
      ["Copy the text out of a photo, scan or screenshot", "image-to-text"],
      ["Draw arrows, boxes and notes on a screenshot", "image-annotator"],
      ["Change the format: JPG ↔ PNG, or anything to WebP", "png-to-jpg"],
      ["Check how big a photo will print at 300 DPI", "image-dpi-calculator"],
    ],
    faq: [
      ["Which image format should I use?", "Use JPG for photos when file size matters, PNG for screenshots, logos and anything with text or transparency, and WebP for websites where you want the smallest files at good quality."],
      ["Do these image tools reduce quality?", "Converting to PNG, rotating by 90° and cropping keep full quality. Compressing, saving as JPG or WebP, and enlarging an image trade a little quality for a smaller or bigger file — you control how much."],
      ["Can I use the image tools on my phone?", "Yes. Every tool works in mobile browsers on Android and iPhone, so you can pick a photo from your gallery and download the result straight back to your phone."],
    ],
  },
  pdf: {
    intro: [
      "PDFs are the standard for forms, bills, certificates and reports, but they are often the wrong size, in the wrong order or too large to upload. These PDF tools let you combine files, take out the pages you need, fix sideways scans and shrink large documents — without installing any software.",
      "Many online PDF services upload your documents to their servers. Here the work happens inside your browser, so bank statements, ID documents and contracts stay on your device. The pages are copied exactly, so text and images keep their quality unless you choose to compress them.",
    ],
    guide: [
      ["Combine several PDFs into one file", "merge-pdf"],
      ["Split a PDF into single pages or page ranges", "split-pdf"],
      ["Save just a few pages as a new PDF", "extract-pdf-pages"],
      ["Fix pages that are sideways or upside down", "rotate-pdf"],
      ["Turn photos of documents into one PDF", "images-to-pdf"],
      ["Make a PDF small enough for an upload limit", "compress-pdf"],
    ],
    faq: [
      ["Is it safe to edit confidential PDFs here?", "Yes. Your files are processed in your own browser and are never uploaded, stored or seen by anyone else."],
      ["Do I need Adobe Acrobat or any app?", "No. Everything runs in a normal web browser on Windows, Mac, Android or iPhone."],
      ["What is the difference between Split PDF and Extract PDF Pages?", "Split creates several PDFs from one, for example one file per page. Extract saves only the pages you choose into a single new PDF."],
    ],
  },
  calculators: {
    intro: [
      "Everyday money and date questions deserve quick, trustworthy answers. The Calculator Hub covers the sums people in India look up most: GST on a bill, the EMI on a loan, take-home salary from a CTC, discounts, age on a cut-off date and the number of working days before a deadline.",
      "Each calculator shows how the answer is worked out, not just the final number, and updates as you type so you can compare options side by side. Nothing you enter is sent anywhere — the maths runs in your browser. Results are estimates for planning; for tax filing or loan agreements, confirm the figures with your bank, employer or accountant.",
    ],
    guide: [
      ["Add or remove GST and see CGST, SGST or IGST", "gst-calculator"],
      ["Work out a loan EMI and total interest", "emi-calculator"],
      ["See how prepaying a loan cuts interest", "loan-prepayment-calculator"],
      ["Estimate monthly take-home salary from CTC", "salary-calculator"],
      ["Find a percentage, a % change or marks percentage", "percentage-calculator"],
      ["Calculate exact age on any date", "age-calculator"],
      ["Count days or working days between dates", "working-days-calculator"],
      ["Convert units, including Bigha and Kattha", "unit-converter"],
    ],
    faq: [
      ["Are these calculators accurate?", "They use the standard formulas — for example the reducing-balance EMI formula and current GST rate slabs. Banks and employers may round differently, so small differences of a few rupees are normal."],
      ["Do the salary and GST calculators follow Indian rules?", "Yes. They are built for India: GST splits into CGST and SGST or IGST, and the salary calculator compares the new and old income-tax regimes with PF and professional tax."],
      ["Is my financial information saved?", "No. Numbers you type stay in your browser while the page is open and are never sent to a server."],
    ],
  },
  developer: {
    intro: [
      "Developers constantly need small utilities: pretty-printing an API response, decoding a JWT, testing a regular expression, generating UUIDs or checking what a cron schedule really means. These developer tools put the common ones on one site, with clean output you can copy straight into your code.",
      "Pasting tokens, payloads and configuration into random websites is a security risk. Every tool here runs entirely in your browser, so API keys, JSON from production and private SQL never leave your machine. There is no sign-up, no rate limit and nothing to install.",
    ],
    guide: [
      ["Format, validate or minify JSON", "json-formatter"],
      ["Decode a JWT and check its expiry", "jwt-decoder"],
      ["Test a regular expression against sample text", "regex-tester"],
      ["Generate v4 or v7 UUIDs", "uuid-generator"],
      ["Turn JSON into TypeScript types", "json-to-typescript"],
      ["Build and understand a cron schedule", "cron-expression-builder"],
      ["Convert a Unix timestamp to a readable date", "unix-timestamp-converter"],
      ["Design a CSS grid or flexbox layout visually", "css-grid-generator"],
    ],
    faq: [
      ["Is it safe to paste production data or tokens here?", "Yes. Nothing is uploaded — formatting, decoding and testing all happen locally in your browser tab."],
      ["Do the tools work offline?", "Once a tool page has loaded, its processing needs no server, so most tools keep working even if your connection drops."],
      ["Which regex flavour does the Regex Tester use?", "JavaScript regular expressions, the same engine used in browsers and Node.js."],
    ],
  },
  text: {
    intro: [
      "Writers, students and office workers spend a lot of time cleaning up text: counting words for an assignment, fixing text pasted from a PDF, removing duplicate lines from a list or comparing two versions of a document. These text tools do those jobs instantly.",
      "Paste your text, pick an option and copy the result — the text is processed in your browser and never stored. The tools handle English, Hindi and emoji correctly, so they are useful for everything from essays and emails to keyword lists and code.",
    ],
    guide: [
      ["Count words, characters and sentences", "word-counter"],
      ["Fix broken lines in text copied from a PDF", "line-break-remover"],
      ["Change text to UPPER, lower, Title or Sentence case", "case-converter"],
      ["Remove duplicate lines from a list", "remove-duplicate-lines"],
      ["Find the differences between two texts", "text-compare"],
      ["Turn a title into a clean URL slug", "slug-generator"],
      ["Find hidden characters in pasted text", "unicode-character-inspector"],
    ],
    faq: [
      ["Is there a limit to how much text I can paste?", "There is no fixed limit. Very long documents depend on your device's memory, but typical essays, reports and lists work instantly."],
      ["Do the text tools work with Hindi?", "Yes. Hindi and other Unicode scripts are counted and processed correctly."],
      ["Is my text stored or used for anything?", "No. It stays in your browser and disappears when you close the page."],
    ],
  },
  design: {
    intro: [
      "Good-looking graphics no longer need expensive software. These photo and design tools help you make a YouTube thumbnail at the right size, resize a picture for Instagram or LinkedIn, build a favicon, choose a colour palette, add a watermark or design a printable poster.",
      "Each tool uses the exact sizes the major platforms recommend and shows a live preview before you download. Your images are edited in your browser and never uploaded, so you can work with client photos and unreleased designs without worry.",
    ],
    guide: [
      ["Design a thumbnail with text, shapes and templates", "thumbnail-maker"],
      ["Resize an image for YouTube thumbnails or banners", "video-thumbnail-resizer"],
      ["Resize for Instagram, Facebook, LinkedIn or X", "social-media-image-resizer"],
      ["Create a QR code for a link, Wi-Fi or phone number", "qr-code-generator"],
      ["Add a text or logo watermark to photos", "image-watermark"],
      ["Make a favicon set for a website", "favicon-generator"],
      ["Pick colours that work together", "color-palette-generator"],
      ["Check text colours are readable and accessible", "color-contrast-checker"],
      ["Design a printable poster or notice", "poster-maker"],
    ],
    faq: [
      ["Do I need design experience?", "No. Each tool starts from sensible presets and shows a live preview, so you can get a professional result by adjusting a few options."],
      ["Are the social media sizes up to date?", "They follow the sizes the platforms currently recommend, such as 1280 × 720 for YouTube thumbnails and 1080 × 1350 for Instagram portrait posts."],
      ["Can I use the graphics commercially?", "Yes. You own what you create from your own images and text. Make sure you have the rights to any photos or logos you upload."],
    ],
  },
  seo: {
    intro: [
      "Small technical details decide how a website appears in Google and on social media. These website and SEO tools let you preview your search snippet, check how a link will look when shared, create a correct robots.txt and XML sitemap, and find broken links before your visitors do.",
      "They are designed for site owners, bloggers and developers who want to get the basics right without a paid SEO suite. Each tool explains the recommended limits — such as title and description length — so you learn what matters while you work.",
    ],
    guide: [
      ["Preview your Google title and meta description", "meta-tag-preview"],
      ["See how a link looks on WhatsApp, Facebook and X", "open-graph-preview"],
      ["Create a robots.txt file, including AI crawler rules", "robots-txt-generator"],
      ["Build an XML sitemap from a list of URLs", "xml-sitemap-generator"],
      ["Check a list of URLs for broken links", "http-status-checker"],
    ],
    faq: [
      ["Will these tools improve my Google ranking?", "They help you fix technical basics that affect how pages are crawled and shown. Rankings also depend on content quality, links and many other factors."],
      ["Do I need both robots.txt and a sitemap?", "They do different jobs. robots.txt tells crawlers where they may go; a sitemap lists the pages you want them to find. Most sites benefit from both."],
      ["How long should a page title be?", "About 50–60 characters, so it is not cut off in search results. The Meta Title & Description Preview shows exactly how it fits."],
    ],
  },
  media: {
    intro: [
      "Video and audio files carry details that are hard to see without special software: the exact aspect ratio, the bitrate of a song, the frames inside a GIF or the timing of subtitles. These media tools read and convert that information directly in your browser.",
      "They are handy for video editors, content creators and anyone preparing files for YouTube, a website or a presentation. Only the information the tool needs is read from your file, and nothing is uploaded.",
    ],
    guide: [
      ["Find or keep a video's aspect ratio when resizing", "video-aspect-ratio-calculator"],
      ["See an audio file's tags, bitrate and duration", "audio-metadata-viewer"],
      ["Save frames from an animated GIF", "gif-frame-extractor"],
      ["Convert subtitles between SRT and VTT or fix their timing", "subtitle-converter"],
    ],
    faq: [
      ["Do these tools upload my videos or music?", "No. Files are read locally in your browser, which also means large files don't take time to upload."],
      ["Can I edit or trim videos here?", "These tools focus on measuring and converting information such as aspect ratios, metadata, GIF frames and subtitles, rather than full video editing."],
      ["Which subtitle format should I use for YouTube?", "YouTube accepts both SRT and VTT. SRT is the most widely supported format across video players."],
    ],
  },
  office: {
    intro: [
      "Small businesses, freelancers and job seekers need professional documents without paying for templates. These office tools create GST-ready invoices and quotations, meeting agendas, printable address labels and clean résumés — all ready to print or save as PDF.",
      "Totals, taxes and layouts are handled for you, so you only fill in your details. The documents are generated in your browser; some tools remember your details on your own device for next time, but nothing is uploaded to our servers.",
    ],
    guide: [
      ["Create a GST invoice and save it as PDF", "invoice-generator"],
      ["Send a price quotation to a client", "quotation-generator"],
      ["Build a résumé with a clean, ATS-friendly layout", "resume-builder"],
      ["Print address labels on A4 label sheets", "label-maker"],
      ["Plan a meeting with a timed agenda", "meeting-agenda-builder"],
    ],
    faq: [
      ["How do I save a document as PDF?", "Click Save as PDF / Print and choose \"Save as PDF\" as the printer in your browser's print window."],
      ["Are the invoices valid for GST?", "They include the usual GST fields — GSTIN, HSN/SAC, place of supply and the CGST/SGST or IGST split. You are responsible for entering correct details for your business."],
      ["Are my business details saved?", "The invoice, quotation and résumé tools can remember your details in your own browser on this device so you don't retype them. They are never uploaded."],
    ],
  },
  utilities: {
    intro: [
      "Some tasks involve files you would rather not hand to a website: checking that a download is genuine, seeing what hidden information a photo contains, reading a QR code, or opening a large CSV export. These privacy utilities do all of that on your own device.",
      "They are built on features already inside your browser, such as its secure hashing and speech engines, so nothing needs to be uploaded or installed. Close the tab and every trace of your file is gone.",
    ],
    guide: [
      ["Verify a download with its SHA-256 checksum", "file-checksum-calculator"],
      ["Check a photo for hidden GPS location before sharing", "file-metadata-viewer"],
      ["Scan a QR code from a screenshot or camera", "qr-code-reader"],
      ["Listen to any text read aloud", "text-to-speech"],
      ["Open and search a large CSV file", "csv-viewer"],
    ],
    faq: [
      ["Why does privacy matter for these tasks?", "Files like photos, exports and downloads can contain personal data — locations, customer details or account information. Processing them locally means no one else ever sees them."],
      ["Do I need to install anything?", "No. The tools use features built into modern browsers such as Chrome, Edge, Firefox and Safari."],
      ["Do they work on mobile?", "Yes. Most work on phones too; the QR code reader can even use your phone's camera."],
    ],
  },
  typing: {
    intro: [
      "Typing in Hindi usually means learning a special keyboard layout. These tools let you type Hindi with an ordinary English keyboard — write \"namaste\" and get नमस्ते — and convert Hindi back into English letters for chats and captions.",
      "They also help you get faster: take a timed English or Hindi typing speed test and practise with graded words, sentences and paragraphs. They are useful for students, office workers and anyone preparing for typing tests in exams and job applications.",
    ],
    guide: [
      ["Type Hindi using English letters", "english-to-hindi-typing"],
      ["Write Hindi text in English letters (Hinglish)", "hindi-to-english-typing"],
      ["Check your English typing speed", "english-typing-test"],
      ["Check your Hindi typing speed", "hindi-typing-test"],
      ["Practise typing from beginner to advanced", "typing-practice"],
    ],
    faq: [
      ["Do I need a Hindi keyboard?", "No. The Hindi typing tools convert English letters into Devanagari as you type. If you do have a Hindi keyboard such as InScript, the typing test supports it too."],
      ["Can I use the Hindi text in WhatsApp or Word?", "Yes. The result is standard Unicode Hindi, so you can copy and paste it into any app or document."],
      ["Is this good practice for exam typing tests?", "Yes, for building speed and accuracy. Check your exam's rules for the exact layout and time limit."],
    ],
  },
  "all-tools": {
    intro: [
      "Toolsivo brings together free online tools for the tasks people face every day — editing photos for forms, working with PDFs, calculating GST and EMIs, formatting code, cleaning up text and typing in Hindi. Use the search box or the category filters above to find what you need in seconds.",
      "Every tool runs inside your web browser. Your files and text are processed on your own device rather than uploaded to a server, which keeps private documents private and makes results appear almost instantly. There is no account to create, no watermark on your results and no daily limit.",
    ],
    guide: [
      ["Reduce a photo to under 100 KB", "image-compressor"],
      ["Merge several PDFs into one", "merge-pdf"],
      ["Calculate GST on a bill", "gst-calculator"],
      ["Make a passport size photo", "passport-photo-maker"],
      ["Type in Hindi with an English keyboard", "english-to-hindi-typing"],
      ["Create a GST invoice PDF", "invoice-generator"],
      ["Format and validate JSON", "json-formatter"],
      ["Create a QR code", "qr-code-generator"],
    ],
    faq: [
      ["Are all Toolsivo tools really free?", "Yes. Every tool is free to use with no sign-up, no watermarks and no usage limits. The site is supported by advertising."],
      ["Are my files uploaded anywhere?", "No. Tools process your files in your browser. The only exceptions are features that must reach the internet by design, such as checking whether a URL is online."],
      ["Can I suggest a new tool?", "Yes. Use the contact page to tell us which tool you would like next — many tools were added because visitors asked for them."],
    ],
  },
  games: {
    intro: [
      "The Game Zone is a collection of quick, original browser games for a short break. There are arcade games that test your reflexes, puzzles that need careful thinking, brain games that train memory and attention, and classic board games you can play against the computer or a friend.",
      "Every game is drawn in code and runs directly in your browser, so there is nothing to download and no account to create. They work with a keyboard, a mouse or touch, which makes them easy to play on a laptop, tablet or phone. Games are free, with no in-game purchases and no real-money prizes.",
    ],
    guide: [
      ["A quick reflex challenge", "reaction-time"],
      ["A relaxing logic puzzle", "sudoku"],
      ["A classic arcade game", "snake"],
      ["A number puzzle to think ahead", "number-merge-2048"],
      ["A memory workout", "memory-match"],
      ["A game to play with a friend", "four-in-a-row"],
      ["Practise chess tactics", "chess-puzzles"],
      ["Improve your typing speed while playing", "typing-challenge"],
    ],
    faq: [
      ["Do I need to download or install the games?", "No. Every game plays instantly in your web browser on desktop and mobile."],
      ["Are the games suitable for children?", "Yes. The games are family-friendly — simple arcade, puzzle and board games with no chat with strangers, no personal data and no purchases."],
      ["Are my scores saved?", "Scores are shown while you play, but nothing is stored, so each visit starts fresh."],
    ],
  },
};

export const getHub = (id) => hubs[id];
