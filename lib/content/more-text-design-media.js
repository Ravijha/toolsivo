// Tool-specific "how to use" steps, tips and extra FAQs for the Text, Photo & Design and Media tool pages.
// Merged with the about text and FAQs in ./text-design-media.js by ./index.js.
const more = {
  "word-counter": {
    steps: [
      "Type or paste your text into the box.",
      "See words, characters, sentences and paragraphs update as you type.",
      "Check the character limits for common uses such as meta descriptions and social posts.",
      "Look at the top keywords to see which words you repeat most.",
    ],
    tips: [
      "Count characters both with and without spaces for strict form limits.",
      "Use the keyword list to avoid repeating the same word too often.",
      "Your text stays in your browser — paste drafts freely.",
    ],
    faq: [
      ["How many words is a 2-minute speech?", "Most people speak about 130–150 words per minute, so a 2-minute speech is roughly 260–300 words."],
      ["Does the counter include spaces in the character count?", "It shows characters with and without spaces, so you can match whichever limit you're working to."],
    ],
  },
  "remove-duplicate-lines": {
    steps: [
      "Paste your list, one item per line.",
      "Choose options such as Ignore case, Trim whitespace and Remove empty lines.",
      "Keep the original order or sort A→Z, Z→A or by length.",
      "Copy the unique lines and check how many duplicates were removed.",
    ],
    tips: [
      "Turn on Trim whitespace so \"apple\" and \"apple \" count as the same.",
      "Ignore case treats \"Delhi\" and \"delhi\" as duplicates.",
      "Great for cleaning email lists, keywords and product codes.",
    ],
    faq: [
      ["How do I remove duplicates from an Excel column?", "Copy the column, paste it here, remove duplicates, then copy the result back into Excel."],
      ["Which copy is kept when there are duplicates?", "The first occurrence of each line is kept, so the original order is preserved when Keep order is selected."],
    ],
  },
  "case-converter": {
    steps: [
      "Type or paste your text.",
      "Click a style: UPPER CASE, lower case, Title Case, Sentence case, camelCase, snake_case or kebab-case.",
      "Check the converted text.",
      "Copy it with one click.",
    ],
    tips: [
      "Sentence case is easiest to read for long text and headings.",
      "Use camelCase or snake_case for variable names in code.",
      "kebab-case is the usual style for URLs and CSS class names.",
    ],
    faq: [
      ["How do I fix text typed with Caps Lock on?", "Paste it in and click Sentence case or lower case to convert it back to normal text."],
      ["Can I convert text to UPPER CASE for headings?", "Yes. Paste the text, click UPPER CASE and copy it. Use capitals sparingly — long text in capitals is harder to read."],
    ],
  },
  "line-break-remover": {
    steps: [
      "Paste text copied from a PDF, email or web page.",
      "Choose Keep paragraphs or Remove all breaks.",
      "Pick what line breaks become: a space, nothing or a comma.",
      "Turn on Fix hyphenated words and Collapse extra spaces, then copy the output.",
    ],
    tips: [
      "Keep paragraphs is best for text copied from PDFs.",
      "Use comma replacement to turn a list into one comma-separated line.",
      "Fix hyphenated words rejoins words split across lines, like \"infor- mation\".",
    ],
    faq: [
      ["How do I turn a multi-line message into one line?", "Paste the text, choose Remove all breaks and replace them with a space, then copy the single-line result."],
      ["Will it remove double spaces too?", "Yes. Turn on Collapse extra spaces and repeated spaces are reduced to one."],
    ],
  },
  "text-compare": {
    steps: [
      "Paste the original text on one side and the changed text on the other.",
      "Choose Side by side or Unified view.",
      "Turn on Ignore case or Ignore whitespace if those changes don't matter.",
      "Review the added, removed and unchanged lines.",
    ],
    tips: [
      "Ignore whitespace hides changes that are only extra spaces or indentation.",
      "Unified view is compact; side by side is easier for long documents.",
      "Use it to compare contract versions, code snippets or essay drafts.",
    ],
    faq: [
      ["How do I find the differences between two documents?", "Copy the text of each version into the two boxes, and the differences are highlighted line by line."],
      ["Is my text uploaded for comparison?", "No. The comparison runs in your browser, so confidential documents stay on your device."],
    ],
  },
  "slug-generator": {
    steps: [
      "Paste one or more titles, one per line.",
      "Choose the separator: hyphen, underscore or dot.",
      "Keep lowercase on, and optionally remove stop words and set a maximum length.",
      "Preview the full URL and copy all the slugs.",
    ],
    tips: [
      "Hyphens are the best separator for SEO — search engines read them as spaces.",
      "Short, descriptive slugs are easier to share and remember.",
      "Don't change the slug of a published page without adding a redirect.",
    ],
    faq: [
      ["What is a URL slug?", "It is the readable part of a URL that identifies a page, like \"how-to-make-tea\" in example.com/blog/how-to-make-tea."],
      ["Should I remove words like \"the\" and \"of\"?", "Removing stop words keeps slugs short, but keep them if the slug would lose its meaning."],
    ],
  },
  "lorem-ipsum-generator": {
    steps: [
      "Choose paragraphs, sentences or words.",
      "Set the amount you need.",
      "Turn on Wrap in <p> tags if you are pasting into HTML.",
      "Copy the placeholder text.",
    ],
    tips: [
      "Use realistic lengths so your design is tested with real-sized content.",
      "Replace placeholder text before publishing — it adds no value for readers.",
      "Sentences mode is handy for testing buttons and short labels.",
    ],
    faq: [
      ["What does lorem ipsum mean?", "It is scrambled Latin based on a text by Cicero. It looks like natural language but has no meaning, so readers focus on the design."],
      ["Can I get placeholder text in HTML?", "Yes. Turn on Wrap in <p> tags to get each paragraph inside paragraph tags."],
    ],
  },
  "case-sensitive-text-analyzer": {
    steps: [
      "Paste the text you want to analyse.",
      "See counts of uppercase and lowercase letters and unique words.",
      "Check words that appear with different capitalisation, such as \"Email\" and \"email\".",
      "Copy the case-sensitive word list if you need it.",
    ],
    tips: [
      "Use it to find inconsistent spellings of brand and product names.",
      "Compare the unique word counts with and without case to spot variations.",
      "Helpful for checking code identifiers and keyword lists.",
    ],
    faq: [
      ["Why would I check capitalisation?", "Inconsistent capitalisation of names and terms looks unprofessional and can break case-sensitive systems like code or passwords."],
      ["What does \"unique words (case-sensitive)\" mean?", "\"Apple\" and \"apple\" count as two different words. In the case-insensitive count they are one."],
    ],
  },
  "character-frequency-counter": {
    steps: [
      "Paste your text.",
      "Choose options: case-sensitive, ignore spaces, ignore punctuation or letters only.",
      "Sort by most frequent or A → Z.",
      "Read each character's count and percentage, or copy the table as CSV.",
    ],
    tips: [
      "Letters only is best for cryptography puzzles and language study.",
      "Check the missing English letters list to test pangrams.",
      "Copy as CSV to make a chart in a spreadsheet.",
    ],
    faq: [
      ["Does it count spaces and punctuation?", "By default, yes. Turn on Ignore spaces & line breaks or Ignore punctuation & symbols to leave them out, or choose Letters only."],
      ["Can I count uppercase and lowercase letters separately?", "Yes. Turn on Case-sensitive and A and a are counted as different characters."],
    ],
  },
  "unicode-character-inspector": {
    steps: [
      "Paste any text, symbol or emoji.",
      "See each character's code point, category, script and encodings.",
      "Spot hidden or special characters such as zero-width spaces.",
      "Copy the cleaned text without hidden characters.",
    ],
    tips: [
      "Hidden characters often explain why two words that look the same don't match.",
      "Emoji may be made of several code points joined together.",
      "Use the HTML and JS/CSS escapes to insert symbols safely in code.",
    ],
    faq: [
      ["Why is my text longer than it looks?", "It may contain invisible characters like zero-width spaces, or emoji made of several code points. The inspector lists each one."],
      ["What is a code point?", "It is the unique number Unicode gives every character, written like U+20B9 for the rupee sign ₹."],
    ],
  },
  "text-to-binary": {
    steps: [
      "Choose Text → code or Code → text.",
      "Pick the output: binary, hex, octal or decimal.",
      "Choose a separator and optional prefix.",
      "Type or paste your input and copy the result.",
    ],
    tips: [
      "Each letter becomes one or more bytes in UTF-8, so Hindi and emoji produce longer codes.",
      "Use the 0x or 0b prefix when pasting into programming code.",
      "Separate bytes with spaces to make binary easier to read.",
    ],
    faq: [
      ["What is \"hello\" in binary?", "01101000 01100101 01101100 01101100 01101111 — one 8-bit byte per letter."],
      ["Can I convert binary back to text?", "Yes. Choose Code → text and paste the binary, with or without spaces."],
    ],
  },
  "thumbnail-maker": {
    steps: [
      "Choose where the thumbnail will be used — YouTube, Instagram, Facebook, X, LinkedIn, a website banner or a custom size.",
      "Upload your photo, or pick a template; the template places your photo for you.",
      "Edit with the Text, Images, Shapes, Background and Effects tabs — drag to move, use the handles to resize and rotate.",
      "Check the feed preview, then download as PNG, JPG or WebP — or save the design to keep editing later.",
    ],
    tips: [
      "Use three to five big words — long titles are unreadable at small sizes.",
      "Add an outline or shadow to text so it stands out on busy photos.",
      "Faces with clear expressions and high-contrast colours get noticed first in a busy feed.",
    ],
    faq: [
      ["Can I use a frame from my own video?", "Yes. In the Images tab choose \"Capture a frame from a video\", pause on the moment you want and add it to your design. The video stays on your device."],
      ["Can I make a thumbnail with a transparent background?", "Yes. Set the background to Transparent and download as PNG or WebP. JPG doesn't support transparency, so it fills the background with white."],
      ["How do I save a design and edit it later?", "Click Save to keep it in this browser, then open it from My designs. To move it to another device, download the design file and open it there."],
      ["Which keyboard shortcuts can I use?", "Ctrl+Z and Ctrl+Y undo and redo, Ctrl+D duplicates, Delete removes the selected item, arrow keys nudge it, [ and ] change the layer order and Ctrl+S saves."],
      ["Are the fonts and templates free to use?", "Yes. Every font in the editor is released under the SIL Open Font License, which allows commercial use, and the templates, shapes and stickers are original Toolsivo designs drawn in code. What you create from your own photos and text is yours to use."],
    ],
    guide: {
      title: "How to make a thumbnail — step by step",
      intro: "A good thumbnail does one job: it makes the right person stop scrolling and click. Follow these steps to go from a blank canvas to a finished image in a few minutes.",
      steps: [
        ["Pick the right size first", "Choose the platform before anything else so the canvas has the correct shape. A YouTube thumbnail is 1280 × 720 pixels (16:9), an Instagram portrait post is 1080 × 1350 and a LinkedIn post image is 1200 × 627. Starting at the right size means nothing gets cropped when you upload."],
        ["Start with a strong image", "Upload a sharp photo or capture a frame from your own video. Close-up faces with a clear expression, a single product or a striking scene work best. Use Fill canvas to cover the background, or a template to frame the photo for you."],
        ["Write a short, bold headline", "Use three to five words that add to your title rather than repeat it. Pick a heavy font such as Anton or Bebas Neue, make it large, and keep it away from the bottom-right corner where video sites place the time badge."],
        ["Make the text readable on any background", "Turn on an outline or a shadow, or put the words on a highlight box. Bright text with a dark outline stays readable on busy photos and on both light and dark feeds."],
        ["Guide the eye with shapes and stickers", "Add an arrow or circle to point at the important detail, or a badge such as NEW, FREE or VS. Use one or two accents at most — too many elements make a thumbnail look cluttered."],
        ["Polish the colours", "Select your photo and use the Effects tab to lift brightness, contrast and saturation, or try a quick filter. A little extra contrast helps thumbnails stand out in a busy feed."],
        ["Check it small, then download", "Open Preview to see the thumbnail at the sizes viewers actually see. If the headline is hard to read, make it bigger or shorter. Download as JPG for the smallest file, PNG for the sharpest result, or WebP for websites — and click Save to keep the design for later edits."],
      ],
      sizes: [
        ["YouTube thumbnail", "1280 × 720 px (16:9)"],
        ["YouTube channel banner", "2560 × 1440 px"],
        ["Instagram square post", "1080 × 1080 px"],
        ["Instagram portrait post", "1080 × 1350 px"],
        ["Instagram story / Reel cover", "1080 × 1920 px"],
        ["Facebook post / link image", "1200 × 630 px"],
        ["Facebook page cover", "1640 × 624 px"],
        ["X (Twitter) post image", "1600 × 900 px"],
        ["X (Twitter) header", "1500 × 500 px"],
        ["LinkedIn post image", "1200 × 627 px"],
        ["LinkedIn profile banner", "1584 × 396 px"],
        ["Blog featured image", "1200 × 630 px"],
      ],
    },
  },
  "video-thumbnail-resizer": {
    steps: [
      "Upload your thumbnail image.",
      "Choose a preset such as Thumbnail (1280 × 720), Channel banner or Shorts cover — or enter a custom size.",
      "Choose Fill (crop) or Fit (no crop), adjust the zoom, and pick a background for empty space.",
      "Turn on safe-area guides to check nothing important is hidden, then download as JPG or PNG.",
    ],
    tips: [
      "Keep faces and text inside the safe area so they aren't covered by player controls.",
      "A blurred background fills empty space without cropping your image.",
      "Large, bold text is easier to read in small thumbnail previews.",
    ],
    faq: [
      ["What size is a YouTube thumbnail?", "1280 × 720 pixels (16:9). The Thumbnail preset uses exactly this size."],
      ["Why does my channel banner look cut off on mobile?", "Banners are cropped differently on TV, desktop and mobile. Keep logos and text inside the central safe area shown by the guides."],
    ],
  },
  "social-media-image-resizer": {
    steps: [
      "Upload your image.",
      "Choose a preset such as Instagram square post (1080 × 1080), Story / Reel or a LinkedIn banner — or enter a custom size.",
      "Choose Fill (crop) or Fit (no crop), set the zoom and choose a background.",
      "Check the safe-area guides, then download as JPG or PNG.",
    ],
    tips: [
      "Portrait posts (1080 × 1350) take up more space in feeds than squares.",
      "Use a blurred background to fit a landscape photo into a story without cropping.",
      "Keep text away from the edges where apps place buttons.",
    ],
    faq: [
      ["What size is a LinkedIn profile banner?", "1584 × 396 pixels. Choose the LinkedIn profile banner preset to get exactly this size."],
      ["What image size works best for sharing links?", "1200 × 630 pixels, used by Facebook, LinkedIn and X when a link is shared."],
    ],
  },
  "favicon-generator": {
    steps: [
      "Choose Text / emoji or Image as your source.",
      "Type 1–3 characters or an emoji, or upload a square image.",
      "Pick the background shape, colours, padding and text weight.",
      "Download all sizes as a ZIP and copy the HTML snippet into your site's <head>.",
    ],
    tips: [
      "Simple shapes and one or two letters stay readable at 16 × 16 pixels.",
      "Use your brand colour as the background for instant recognition.",
      "Check the preview at the smallest size before downloading.",
    ],
    faq: [
      ["Can I make a favicon from my logo?", "Yes. Choose Image and upload a square PNG or SVG of your logo, then adjust the padding, shape and background."],
      ["How do I add the favicon to my website?", "Upload the files to your site's root folder and paste the HTML snippet into the <head> of your pages."],
    ],
  },
  "color-palette-generator": {
    steps: [
      "Press Space or click to generate a new palette.",
      "Choose a style such as Random, Analogous, Complementary, Triadic, Monochrome or Pastel.",
      "Lock colours you like so they stay when you generate again — or drop a photo to extract its five main colours.",
      "Copy single colours, or export the palette as CSS or an array.",
    ],
    tips: [
      "Lock your brand colour and generate matching colours around it.",
      "Analogous palettes feel calm; complementary palettes have strong contrast.",
      "Check text colours with the Color Contrast Checker before using them.",
    ],
    faq: [
      ["How do I get colours from a photo?", "Drop the photo into the palette tool and it picks the five most dominant colours."],
      ["Can I go back to a palette I generated earlier?", "Yes. Recent palettes are listed so you can return to one you liked."],
    ],
  },
  "image-watermark": {
    steps: [
      "Drop the image you want to watermark.",
      "Choose Text and type your watermark, or choose Logo and add a transparent PNG.",
      "Set the size, opacity, rotation and position — or tile it across the whole image.",
      "Download the watermarked image.",
    ],
    tips: [
      "Use 30–60% opacity so the watermark is visible but doesn't spoil the photo.",
      "Tiled watermarks are hardest to crop out.",
      "A drop shadow keeps white text readable on light photos.",
    ],
    faq: [
      ["How do I add my logo as a watermark?", "Choose Logo, add your logo as a transparent PNG, then set its size, position and opacity."],
      ["Does a watermark stop people copying my photos?", "It discourages copying and shows who owns the image, but no watermark is impossible to remove. Tiling makes removal much harder."],
    ],
  },
  "transparent-png-previewer": {
    steps: [
      "Drop a PNG, WebP, GIF, SVG or AVIF image with transparency.",
      "Switch backgrounds: checker, white, black, grey, gradient, a scene or a custom colour.",
      "View the alpha mask to see exactly which pixels are transparent.",
      "Check the transparent, semi-transparent and opaque percentages and zoom in on edges.",
    ],
    tips: [
      "Check logos on both white and black before sending them to a designer or printer.",
      "The alpha mask reveals leftover background pixels around cut-outs.",
      "Semi-transparent edges look smooth; hard edges can look jagged.",
    ],
    faq: [
      ["Can I check transparency in WebP and AVIF images?", "Yes. The previewer accepts PNG, WebP, GIF, SVG and AVIF images with an alpha channel."],
      ["Can I preview my image on a dark background?", "Yes. Switch the background to black, grey, a gradient or any custom colour to see how it will look in dark mode or on a coloured page."],
    ],
  },
  "qr-code-generator": {
    steps: [
      "Choose what the QR code should contain: URL, Wi-Fi, email, phone, SMS or text.",
      "Fill in the details, such as a website address or your Wi-Fi name and password.",
      "Customise the colours, error correction and margin.",
      "Test it with your phone camera, then download as PNG or SVG.",
    ],
    tips: [
      "Keep strong contrast — dark code on a light background scans best.",
      "Use higher error correction if the code will be printed small or might get damaged.",
      "Always scan the final code with a phone before printing many copies.",
    ],
    faq: [
      ["Can I print a QR code on a poster or visiting card?", "Yes. Download a large PNG or the SVG for sharp printing, keep the white margin (quiet zone) around it, and test it before printing many copies."],
      ["How do I share my Wi-Fi with a QR code?", "Choose Wi-Fi, enter the network name, password and security type. Guests scan the code to connect without typing the password."],
    ],
  },
  "color-picker-gradient": {
    steps: [
      "Pick a colour, type a HEX value, or use the eyedropper to pick one from your screen.",
      "See the colour in HEX, RGB and HSL, with tints, shades and its WCAG contrast.",
      "In the gradient generator, choose linear, radial or conic and add colour stops.",
      "Copy the CSS for your colour or gradient.",
    ],
    tips: [
      "Click the gradient bar to add a stop, and drag to move it.",
      "Use tints and shades of one colour for consistent hover and border styles.",
      "Gradient text works best with bold, large fonts.",
    ],
    faq: [
      ["How do I pick a colour from my screen?", "Click \"Pick a colour from your screen\" and then click anywhere on your screen. This works in browsers that support the EyeDropper feature, such as Chrome and Edge."],
      ["What is the difference between linear, radial and conic gradients?", "Linear blends along a straight line, radial spreads out from a centre point, and conic sweeps around a centre like a pie chart."],
    ],
  },
  "email-signature-generator": {
    steps: [
      "Enter your name, job title, company and contact details.",
      "Add a public photo or logo URL and your social profiles.",
      "Choose the Classic, Bold or Compact layout and check the preview.",
      "Copy the signature and paste it into Gmail, Outlook or Apple Mail settings.",
    ],
    tips: [
      "Use a public https:// image link — local photos won't show in recipients' inboxes.",
      "Keep it short: name, role, phone and one website link is enough.",
      "Send yourself a test email to check how it looks.",
    ],
    faq: [
      ["Why doesn't my photo show in emails?", "Email apps can only display images from a public web address. Upload the photo somewhere public and use its https:// link."],
      ["Does this signature work in Outlook?", "Yes. Copy it and paste it into Outlook's signature settings; the steps for each email app are shown below the preview."],
    ],
  },
  "color-contrast-checker": {
    steps: [
      "Enter or pick the text colour and the background colour.",
      "Read the contrast ratio.",
      "See whether it passes WCAG AA and AAA for normal text, large text and UI elements.",
      "If it fails, try one of the closest passing text colours.",
    ],
    tips: [
      "Body text needs at least 4.5:1 for WCAG AA.",
      "Large text (24 px, or 18.7 px bold) needs only 3:1.",
      "Buttons and input borders need 3:1 against their background.",
    ],
    faq: [
      ["What contrast ratio do I need for accessibility?", "WCAG AA requires 4.5:1 for normal text and 3:1 for large text. AAA requires 7:1 and 4.5:1."],
      ["Why does light grey text fail?", "Light grey on white has a low ratio, which makes it hard to read for people with low vision and on phone screens in sunlight."],
    ],
  },
  "poster-maker": {
    steps: [
      "Start from a template such as an event, sale, notice, hiring or class poster.",
      "Edit the text, and choose the paper size — A4, A3 or Letter.",
      "Change the background, accent colour, font and text size, and add a photo if you like.",
      "Download as PDF for printing or PNG for sharing.",
    ],
    tips: [
      "Use one large headline and keep other text short.",
      "Download as PDF and print at 100% scale for sharp results.",
      "High-contrast colours are easier to read from a distance.",
    ],
    faq: [
      ["Can I print the poster at home?", "Yes. Download the PDF and print it on A4 or Letter paper at 100% scale."],
      ["Can I share the poster on WhatsApp?", "Yes. Download it as a PNG image and share it like any photo."],
    ],
  },
  "video-aspect-ratio-calculator": {
    steps: [
      "Enter a width and height to find the aspect ratio — or read them from a video file.",
      "See the ratio, decimal value, orientation and megapixels.",
      "To resize, enter a new width or height and the other side is calculated to keep the ratio.",
      "Use Swap to switch between landscape and portrait.",
    ],
    tips: [
      "16:9 is standard for YouTube and TV; 9:16 is used for Reels and Shorts.",
      "Keep even numbers for width and height — many video encoders require them.",
      "Only the video's metadata is read; the file is never uploaded.",
    ],
    faq: [
      ["What is the aspect ratio of 1920 × 1080?", "16:9, the standard widescreen ratio used by YouTube, TVs and most monitors."],
      ["What height do I need for a 720-pixel-wide 16:9 video?", "405 pixels. Enter the new width and the calculator works out the matching height."],
    ],
  },
  "audio-metadata-viewer": {
    steps: [
      "Drop an MP3, M4A, FLAC, WAV or OGG file.",
      "See the title, artist, album and other tags.",
      "Check the technical details: duration, bitrate, sample rate and file size.",
      "Copy all the details if you need them.",
    ],
    tips: [
      "Check the bitrate to compare audio quality between files.",
      "Missing tags explain why songs show as \"Unknown artist\" in music apps.",
      "The file is read locally and never uploaded.",
    ],
    faq: [
      ["What bitrate is good for MP3?", "128 kbps is acceptable for speech, while 256–320 kbps gives near-CD quality for music."],
      ["Why does my audio file show no tags?", "The file was saved without descriptive tags. Its technical details are still shown."],
    ],
  },
  "gif-frame-extractor": {
    steps: [
      "Drop an animated GIF.",
      "See the frame count, size, duration and frame rate.",
      "Select the frames you want, or use Select all.",
      "Download frames as PNG images (or a ZIP), or create a sprite sheet with your chosen number of columns.",
    ],
    tips: [
      "Sprite sheets are useful for game and web animations.",
      "Pick a single frame to use as a still preview image.",
      "Large GIFs have many frames — select only what you need.",
    ],
    faq: [
      ["How do I get one image from a GIF?", "Drop the GIF, select the frame you want and download it as a PNG."],
      ["Can I save every frame of a GIF?", "Yes. Click Select all and download — every frame is saved as its own PNG image."],
    ],
  },
  "subtitle-converter": {
    steps: [
      "Open an SRT, VTT, SBV, ASS or SSA file — or paste the subtitle text.",
      "Check the subtitle cues in the list.",
      "Shift the timing earlier (negative) or later (positive) if the subtitles are out of sync.",
      "Download in the format you need.",
    ],
    tips: [
      "Use VTT for websites and HTML5 video, and SRT for most video players.",
      "If subtitles are early, shift by a positive number of seconds.",
      "Check a few cues after shifting to make sure everything lines up.",
    ],
    faq: [
      ["Can I convert SRT to VTT?", "Yes. Open the SRT file and download it as VTT — the cues and timings are converted for you."],
      ["Which subtitle formats can I open?", "SRT, VTT, SBV, ASS and SSA files — or paste the subtitle text directly into the box."],
    ],
  },
};

export default more;
