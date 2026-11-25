// Tool-specific "how to use" steps, tips and extra FAQs for the Image and PDF tool pages.
// Merged with the about text and FAQs in ./image-pdf.js by ./index.js.
const more = {
  "image-cropper-resizer": {
    steps: [
      "Drop a JPG, PNG, WebP or GIF into the upload area, or click to choose one from your computer or phone.",
      "In Crop mode, pick a ratio such as 1:1, 4:5 or 16:9 (or Free) and drag the crop box and its corners over the part you want to keep.",
      "Type the width and height you need under Resize output, tap a percentage, or switch to Resize mode and drag a corner.",
      "Check the Result preview, choose PNG, JPG or WebP, and click Download.",
    ],
    tips: [
      "Keep the lock on so the picture is never squashed or stretched.",
      "For form uploads that ask for a small file, save as JPG and lower the quality slider.",
      "Crop first, then resize — resizing a tight crop keeps more useful detail.",
    ],
    faq: [
      ["How do I crop a photo to a square for a profile picture?", "Choose the 1:1 ratio, drag the square over your face, then set the size the site asks for, such as 400 × 400 pixels, and download."],
      ["Which format should I download?", "PNG keeps graphics and screenshots perfectly sharp and supports transparency. JPG and WebP make much smaller files for photos."],
    ],
  },
  "jpg-to-png": {
    steps: [
      "Drop one or more JPG or JPEG files into the upload area, or click to browse.",
      "Each file is converted to PNG straight away and appears in the list with its new size.",
      "Add more images at any time — they join the same batch.",
      "Download each PNG separately, or all of them together as a ZIP file.",
    ],
    tips: [
      "PNG files are usually larger than JPGs because PNG is lossless — that is expected.",
      "Converting to PNG cannot restore detail that JPG compression already removed.",
      "Use PNG when you plan to edit the image again or add text on top of it.",
    ],
    faq: [
      ["Can I convert many JPGs at once?", "Yes. Drop as many files as you like; they are converted together and can be downloaded as a single ZIP."],
      ["Will the PNG have a transparent background?", "No. JPG has no transparency, so the PNG keeps the same solid background as the original photo."],
    ],
  },
  "png-to-jpg": {
    steps: [
      "Drop one or more PNG files into the upload area, or click to browse.",
      "Set the quality slider — higher quality means a larger file.",
      "Choose a background colour for any transparent areas, because JPG cannot store transparency.",
      "Download each JPG, or all of them at once as a ZIP.",
    ],
    tips: [
      "A quality of 80–90% gives small files that still look sharp for photos.",
      "Pick a white background for logos and graphics that will sit on white pages.",
      "Keep screenshots with small text as PNG if you need every letter crisp.",
    ],
    faq: [
      ["What happens to the transparent parts of my PNG?", "JPG has no transparency, so transparent areas are filled with the background colour you choose, such as white."],
      ["Why is my JPG so much smaller than the PNG?", "JPG uses lossy compression that removes detail the eye barely notices, which shrinks photos dramatically."],
    ],
  },
  "image-to-webp": {
    steps: [
      "Drop JPG, PNG, GIF or BMP images into the upload area, or click to browse.",
      "Adjust the quality slider to balance file size against sharpness.",
      "Compare the original and WebP sizes shown for each file.",
      "Download the WebP files one by one or together as a ZIP.",
    ],
    tips: [
      "A quality around 75–85% suits most website photos.",
      "WebP keeps transparency, so it can replace PNG logos and icons too.",
      "Keep your original files — WebP is best as the version you publish on the web.",
    ],
    faq: [
      ["Can I convert many images to WebP at once?", "Yes. Drop as many images as you like; each one is converted separately and you can download them all together as a ZIP."],
      ["Is WebP better than JPG for my website?", "Usually. WebP files are often noticeably smaller at the same visual quality, which helps pages load faster and can improve Core Web Vitals."],
    ],
  },
  "image-compressor": {
    steps: [
      "Drop one or more JPG, PNG or WebP images into the upload area.",
      "Choose By quality and set the slider, or choose Target size (KB) and enter a maximum such as 100 KB.",
      "Optionally set a maximum width and an output format to make files even smaller.",
      "Drag the comparison slider to check the result, then download each image or a ZIP of all of them.",
    ],
    tips: [
      "Use Target size when a form says \"maximum 50 KB\" or \"under 200 KB\" — the tool finds the best quality that fits.",
      "Setting a max width such as 1920 px shrinks large phone photos far more than quality alone.",
      "Zoom into the comparison to check faces and text before you download.",
    ],
    faq: [
      ["How do I reduce a photo to under 100 KB?", "Choose Target size (KB), enter 100, and the compressor searches for the highest quality that still fits under 100 KB."],
      ["Can I compress several images at once?", "Yes. Add as many images as you like; each one gets its own result and you can download them all as a ZIP."],
    ],
  },
  "passport-photo-maker": {
    steps: [
      "Upload a front-facing photo taken against a plain, light background.",
      "Choose the photo size for your country, for example India 35 × 45 mm or US 2 × 2 inches.",
      "Drag the crop box so your face fits the oval guide, and fine-tune brightness, contrast or saturation if needed.",
      "Pick a 4×6 inch or A4 sheet, then click Download photo or Download print sheet.",
    ],
    tips: [
      "Stand about a metre from a white wall in daylight to avoid shadows.",
      "Keep your expression neutral and both eyes clearly visible.",
      "Print at 100% scale — never use \"fit to page\" — or the photos will be the wrong size.",
    ],
    faq: [
      ["Can I make a passport photo with my phone?", "Yes. Take a clear photo against a light wall, upload it here, and the tool crops it to the official size and prepares a printable sheet."],
      ["How many photos fit on one sheet?", "It depends on the photo size and paper. The sheet preview shows the exact number of copies before you download."],
    ],
  },
  "rotate-flip-image": {
    steps: [
      "Drop the image you want to fix into the upload area.",
      "Click Left 90° or Right 90°, or move the Custom angle slider for small corrections.",
      "Use Horizontal or Vertical to mirror the image if needed.",
      "Choose PNG, JPG or WebP — and a corner fill for custom angles — then click Download.",
    ],
    tips: [
      "Straighten tilted photos one degree at a time while watching a straight edge.",
      "Choose a transparent corner fill with PNG to avoid white corners after a custom rotation.",
      "Flip selfies horizontally to show text the right way round.",
    ],
    faq: [
      ["How do I fix a sideways photo?", "Click Left 90° or Right 90° until it is upright, then download. Rotating by 90° keeps every pixel, so there is no quality loss."],
      ["What is the corner fill for?", "Rotating by an angle that is not a multiple of 90° leaves empty corners. You can fill them with transparency, white or black."],
    ],
  },
  "image-to-text": {
    steps: [
      "Drop a photo, scanned page or screenshot — or press Ctrl+V to paste a screenshot.",
      "Choose up to three languages that appear in the image, such as English and Hindi.",
      "Keep \"Enhance image for better accuracy\" on and click Extract text.",
      "Check and edit the text, then copy it or download it as a text file.",
    ],
    tips: [
      "Crop the image to just the text area for faster, cleaner results.",
      "Photograph pages flat and straight, in good light, without shadows.",
      "Select only the languages actually in the image — extra languages can reduce accuracy.",
    ],
    faq: [
      ["Can I extract text from a screenshot?", "Yes. Press Ctrl+V anywhere on the page to paste a screenshot from your clipboard, then click Extract text."],
      ["Why is the first extraction slower?", "The first time you extract text, the recognition engine and language data are loaded, which can take a few seconds. Further extractions with the same languages on the page start much faster."],
    ],
  },
  "image-dpi-calculator": {
    steps: [
      "Choose what you want to work out: print size, pixels needed, image DPI or screen PPI.",
      "Enter the width and height in pixels — or read them from an image on your device.",
      "Enter the DPI or the print size, in inches, centimetres or millimetres.",
      "Read the result and the quality rating for your print.",
    ],
    tips: [
      "Aim for 300 DPI for photos and documents viewed up close.",
      "Posters and banners viewed from a distance look fine at 150 DPI.",
      "Only the image dimensions are read — the picture itself is never uploaded.",
    ],
    faq: [
      ["How big can I print a 12-megapixel photo?", "A typical 4000 × 3000 pixel photo prints at about 13.3 × 10 inches (34 × 25 cm) at 300 DPI."],
      ["What is the difference between DPI and PPI?", "PPI counts the pixels per inch in a digital image or screen, while DPI describes printer dots. People often use the terms interchangeably for print size."],
    ],
  },
  "image-annotator": {
    steps: [
      "Drop a photo or screenshot into the upload area, or click to choose one.",
      "Pick the Pencil, Highlight, Arrow, Rectangle, Circle or Text tool.",
      "Choose a colour and size, then draw on the image — zoom in for small details.",
      "Use Select to move, recolour or delete marks, then download as PNG or JPG.",
    ],
    tips: [
      "Red arrows and rectangles stand out on most screenshots.",
      "Use the highlighter over text you want readers to notice first.",
      "Download screenshots as PNG so text and lines stay crisp.",
    ],
    faq: [],
  },
  "merge-pdf": {
    steps: [
      "Drop two or more PDF files into the upload area, or click to browse.",
      "Drag the rows, or use the up and down arrows, to put the files in the right order.",
      "Remove any file you don't need, or add more PDFs.",
      "Click the merge button to download a single combined PDF.",
    ],
    tips: [
      "Name your files 1-, 2-, 3- before adding them to keep the order clear.",
      "Check the total page count in the summary before merging.",
      "Merging copies pages exactly, so text and images keep their original quality.",
    ],
    faq: [
      ["How do I change the order of the PDFs?", "Drag the rows into the order you want, or use the up and down arrows. The files are combined from top to bottom."],
      ["Can I merge PDFs on my phone?", "Yes. The tool works in mobile browsers — choose the PDFs from your phone's files, arrange them and download the merged file."],
    ],
  },
  "split-pdf": {
    steps: [
      "Drop the PDF you want to split.",
      "Choose a split mode: every page, custom ranges, or every N pages.",
      "For ranges, type them like 1-3, 4, 5- — each range becomes its own PDF.",
      "Check how many files will be created, then download them.",
    ],
    tips: [
      "Use \"5-\" to mean page 5 to the end of the document.",
      "Every N pages is handy for splitting scanned batches into equal parts.",
      "To pull out only a few pages into one file, use Extract PDF Pages instead.",
    ],
    faq: [
      ["How do I split a PDF into single pages?", "Choose Every page and download — each page becomes its own PDF file."],
      ["Does splitting reduce quality?", "No. Pages are copied exactly as they are, so text and images stay identical."],
    ],
  },
  "rotate-pdf": {
    steps: [
      "Drop the PDF that has sideways or upside-down pages.",
      "Click any page thumbnail to rotate it 90° — click again to keep turning.",
      "Or use Rotate all pages to turn the whole document at once.",
      "Download the corrected PDF.",
    ],
    tips: [
      "Scanned documents often have only a few pages the wrong way — rotate just those.",
      "Rotation is saved in the PDF itself, so pages show the right way up in every PDF reader.",
      "Page content is not re-compressed, so text and images keep their quality.",
    ],
    faq: [
      ["How do I turn a page upside down?", "Click its thumbnail twice. Each click turns the page 90°, so two clicks rotate it 180°."],
      ["Will rotating change the file size?", "Hardly at all. Only the page orientation setting changes, not the content."],
    ],
  },
  "extract-pdf-pages": {
    steps: [
      "Drop the PDF you want to take pages from.",
      "Click page thumbnails to select them, or type pages like 1-3, 7, 10-.",
      "Use All, Odd, Even or None to change the selection quickly.",
      "Download the pages as one new PDF, or turn on the option to save each page as a separate file.",
    ],
    tips: [
      "Extracting pages is the easiest way to share only part of a long document.",
      "Type \"10-\" to select page 10 through to the last page.",
      "Your original PDF is never changed.",
    ],
    faq: [
      ["How do I save one page of a PDF as its own file?", "Select that page and download — you get a new PDF with just that page."],
      ["Can I extract only the odd or even pages?", "Yes. Click Odd or Even to select those pages instantly, then download them as a new PDF."],
    ],
  },
  "images-to-pdf": {
    steps: [
      "Drop JPG, PNG or WebP images — each image becomes one page.",
      "Use the arrows to put the pages in order, and remove any you don't need.",
      "Choose the page size (A4, Letter, Legal or fit to image), orientation and margin.",
      "Set the image quality and click to create and download the PDF.",
    ],
    tips: [
      "Choose A4 with a small margin for documents you will print or submit.",
      "Auto orientation turns each page to match its photo.",
      "Lower the image quality to make the PDF small enough for email or upload limits.",
    ],
    faq: [
      ["How do I turn phone photos of documents into one PDF?", "Add all the photos, arrange them in order, choose A4 and download — each photo becomes a page in a single PDF."],
      ["Can I make the PDF smaller?", "Yes. Lower the image quality setting, or run the finished file through Compress PDF."],
    ],
  },
  "compress-pdf": {
    steps: [
      "Drop the PDF you want to make smaller.",
      "Choose a method: Strong for the biggest savings, or Lossless to keep everything intact.",
      "With Strong, pick a level — Light, Recommended or Extreme — or fine-tune the resolution and image quality.",
      "Click Compress PDF, compare the original and new sizes, then download.",
    ],
    tips: [
      "Recommended is a good balance for email attachments and online forms.",
      "Strong compression works best on scanned documents and photo-heavy PDFs.",
      "Use Lossless if you need to keep text selectable and searchable.",
    ],
    faq: [
      ["How do I get a PDF under 1 MB or 2 MB for an upload form?", "Start with Strong compression at the Recommended level. If the file is still too large, choose Extreme or lower the resolution and image quality, then compress again."],
      ["Can I still select text after compressing?", "With Lossless, yes — nothing changes except the file structure. Strong compression redraws each page as an optimised image, so the text stays readable but can no longer be selected or searched."],
    ],
  },
};

export default more;
