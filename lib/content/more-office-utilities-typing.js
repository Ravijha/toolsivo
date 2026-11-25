// Tool-specific "how to use" steps, tips and extra FAQs for the Office & Documents, Privacy Utilities and Typing & Hindi tool pages.
// Merged with the about text and FAQs in ./office-utilities-typing.js by ./index.js.
const more = {
  "invoice-generator": {
    steps: [
      "Enter your business name, address, GSTIN and contact details, and the client's details.",
      "Add each item or service with its quantity, rate and optional HSN/SAC code.",
      "Choose the tax type — CGST + SGST, IGST or no tax — and add any discount, shipping and payment details such as UPI or bank details.",
      "Pick the Modern or Classic layout and click Save as PDF / Print.",
    ],
    tips: [
      "Use CGST + SGST for customers in your state and IGST for other states.",
      "Number invoices in sequence, for example INV-2026-001, to keep your records tidy.",
      "Adding your UPI ID makes it easy for customers to pay quickly.",
    ],
    faq: [
      ["How do I save the invoice as a PDF?", "Click Save as PDF / Print, then choose \"Save as PDF\" as the printer in your browser's print window."],
      ["Is the amount in words added automatically?", "Yes. The total is written out in words using the Indian lakh and crore system, for example \"one lakh twelve thousand five hundred rupees only\"."],
    ],
  },
  "quotation-generator": {
    steps: [
      "Enter your business details and the client's details.",
      "Add the items or services you are quoting for, with quantities and rates.",
      "Set the tax, discount and the terms, such as how long the prices are valid.",
      "Choose a layout and click Save as PDF / Print to send it to your client.",
    ],
    tips: [
      "State a validity period so old prices can't be claimed months later.",
      "Break the work into clear line items so the client knows exactly what's included.",
      "Once the quote is accepted, use the Invoice Generator to bill the client.",
    ],
    faq: [
      ["Can I download the quotation as a PDF?", "Yes. Click Save as PDF / Print and choose \"Save as PDF\" in your browser's print window."],
      ["Can I include GST in a quotation?", "Yes. Choose CGST + SGST or IGST and the tax is calculated and shown just as it would be on an invoice."],
    ],
  },
  "meeting-agenda-builder": {
    steps: [
      "Enter the meeting title, date, start time, location or link, organiser and attendees.",
      "Write the objective of the meeting.",
      "Add agenda topics with an owner and a time in minutes for each — the schedule is worked out for you.",
      "Copy the agenda as text for email or chat, or save it as a PDF.",
    ],
    tips: [
      "Put the most important topics first while everyone is fresh.",
      "Give each topic an owner so someone is responsible for leading it.",
      "Share the agenda a day ahead so attendees can prepare.",
    ],
    faq: [
      ["What should a meeting agenda include?", "The goal, the date, time and place, attendees, and a list of topics with an owner and time limit for each."],
      ["How long should each topic be?", "Most topics fit in 5–15 minutes. Keep the whole meeting under an hour when you can."],
    ],
  },
  "label-maker": {
    steps: [
      "Choose your label sheet layout, for example 21 or 14 labels per A4 sheet.",
      "Enter one address per block, or choose Same on every label.",
      "Set the font size and alignment, and skip any labels already used on a part-used sheet.",
      "Print with margins set to None and scale at 100%.",
    ],
    tips: [
      "Print a test page on plain paper and hold it against a label sheet first.",
      "Turn on cut lines when printing on plain paper.",
      "Bold the first line to make names stand out.",
    ],
    faq: [
      ["Why don't my labels line up?", "Your printer is probably scaling the page. In the print window, set margins to None and scale to 100%."],
      ["Can I reuse a sheet that has some labels missing?", "Yes. Set how many labels to skip and printing starts from the first unused label."],
    ],
  },
  "resume-builder": {
    steps: [
      "Fill in your personal details, job title and a short professional summary.",
      "Add your experience, education and projects — use the arrows to reorder entries.",
      "Add skills, certifications, languages and links.",
      "Choose the Modern, Classic or Minimal layout and an accent colour, then click Save résumé as PDF.",
    ],
    tips: [
      "Start each experience point with an action word like \"Built\", \"Led\" or \"Reduced\".",
      "Keep it to one page if you have less than about ten years of experience.",
      "Tailor the summary and skills for each job you apply for.",
    ],
    faq: [
      ["Is my résumé saved if I close the page?", "Your details are remembered in your own browser on this device, so you can come back and edit later. They are never uploaded to a server."],
      ["Will my résumé work with applicant tracking systems (ATS)?", "Yes. The PDF contains real, selectable text with clear headings, which ATS software can read."],
    ],
  },
  "file-checksum-calculator": {
    steps: [
      "Drop one or more files — or switch to Text to hash typed text.",
      "SHA-1, SHA-256, SHA-384 and SHA-512 hashes are calculated on your device.",
      "Paste the checksum published by the software vendor into Compare.",
      "See instantly whether it matches, and copy any hash you need.",
    ],
    tips: [
      "Use SHA-256 to verify downloads — it is the most widely published hash.",
      "A single changed byte produces a completely different hash.",
      "Large files take a little longer, but they are never uploaded.",
    ],
    faq: [
      ["Why should I verify a checksum?", "It proves the file you downloaded is exactly the one the publisher released, and wasn't corrupted or tampered with."],
      ["Does this tool support MD5?", "This tool uses the browser's built-in SHA-1, SHA-256, SHA-384 and SHA-512. MD5 is no longer considered secure and most publishers now use SHA-256."],
    ],
  },
  "file-metadata-viewer": {
    steps: [
      "Drop any file — a photo, PDF, audio, video or document.",
      "See its name, type, size and dates.",
      "For photos, check the camera details and whether the GPS location is included.",
      "For PDFs and media, read the document properties or duration, then copy the metadata.",
    ],
    tips: [
      "Check photos for GPS location before posting them publicly.",
      "PDF properties can reveal the author's name and the software used.",
      "Files are read locally and never uploaded.",
    ],
    faq: [
      ["Can a photo reveal where it was taken?", "Yes. Many phone photos store GPS coordinates. If yours does, the viewer warns you and shows the location on a map."],
      ["How do I remove hidden data from a photo?", "Re-saving the image through a tool like our Image Compressor or a format converter creates a new file without the original EXIF data."],
    ],
  },
  "qr-code-reader": {
    steps: [
      "Drop a photo or screenshot of a QR code — or press Ctrl+V to paste one.",
      "Or switch to Camera and point your device at the code.",
      "Read the decoded content: a link, text, Wi-Fi details or contact information.",
      "Copy the result, or open the website if it's a link you trust.",
    ],
    tips: [
      "Check the decoded link before opening it — QR codes can hide scam links.",
      "Hold the camera steady with the whole code in view.",
      "Screenshots of QR codes from chats and emails work well.",
    ],
    faq: [
      ["How do I scan a QR code from a screenshot?", "Drop the screenshot here or paste it with Ctrl+V. No second phone is needed."],
      ["Is it safe to scan unknown QR codes?", "Reading a code here is safe because nothing opens automatically. Check where a link goes before you visit it."],
    ],
  },
  "text-to-speech": {
    steps: [
      "Paste or type the text you want to hear.",
      "Choose a voice and language.",
      "Adjust the speed and pitch.",
      "Press Play, and use Pause, Resume or Stop as needed.",
    ],
    tips: [
      "Turn on Only on-device voices for the most private option.",
      "Try a slower speed for proofreading your own writing.",
      "Voice choice depends on your device — Windows, Android, macOS and iOS each offer different voices.",
    ],
    faq: [
      ["Can it read Hindi text?", "Yes, if your device has a Hindi voice installed. Choose it from the voice list."],
      ["Can I download the speech as an MP3?", "No. Browsers only allow speech to be played aloud, not saved as an audio file."],
    ],
  },
  "csv-viewer": {
    steps: [
      "Drop a CSV file, or try the sample file.",
      "The delimiter is detected automatically; choose whether the first row is a header.",
      "Search all cells, sort columns and page through the rows.",
      "Download the data if you need a cleaned copy.",
    ],
    tips: [
      "Use it to check large exports quickly without opening Excel.",
      "If columns look merged, change the delimiter.",
      "The file stays on your device — safe for customer or sales data.",
    ],
    faq: [
      ["Why does my CSV open as one column?", "The file probably uses a different delimiter, such as a semicolon or tab. Change the delimiter setting to split the columns correctly."],
      ["Can I open very large CSV files?", "Yes. Rows are shown page by page so large files stay fast, but very large files depend on your device's memory."],
    ],
  },
  "english-to-hindi-typing": {
    steps: [
      "Type Hindi words in English letters, such as \"namaste\".",
      "Press Space and each word turns into Hindi (नमस्ते) automatically.",
      "Turn on options like smart spelling, purna viram (।) and Hindi digits.",
      "Copy the Hindi text and paste it into WhatsApp, email or documents.",
    ],
    tips: [
      "Type the way you speak — \"kya haal hai\" becomes क्या हाल है.",
      "Use aa, ee and oo for long vowels, and capital T, D, N for ट, ड, ण.",
      "Open the typing guide for the full list of letter combinations.",
    ],
    faq: [
      ["Do I need a Hindi keyboard?", "No. You type with a normal English keyboard and the tool converts the sounds into Devanagari."],
      ["Can I use it on my phone?", "Yes. Type in English letters on your phone keyboard and copy the Hindi result."],
    ],
  },
  "hindi-to-english-typing": {
    steps: [
      "Type or paste Hindi (Devanagari) text.",
      "Choose Hinglish for everyday spelling or IAST for academic transliteration.",
      "Choose sentence case, Title Case or lowercase.",
      "Copy the English-letter result.",
    ],
    tips: [
      "Hinglish matches how people write Hindi in chats, like \"aap kaise hain\".",
      "IAST uses accents to show exact pronunciation — useful for research and Sanskrit.",
      "This tool changes the script, not the language — it doesn't translate meaning.",
    ],
    faq: [
      ["Can I convert Hindi to Hinglish for WhatsApp?", "Yes. Choose Hinglish, paste your Hindi text and copy the result — it reads the way people type Hindi in chats."],
      ["Which style should I choose — Hinglish or IAST?", "Choose Hinglish for chats, captions and everyday writing. Choose IAST when you need exact, academic spelling with marks such as ā and ṭ."],
    ],
  },
  "english-typing-test": {
    steps: [
      "Choose the test length: 1, 3 or 5 minutes.",
      "Start typing the passage — the timer begins with your first key.",
      "Watch your speed and accuracy as you type.",
      "See your net speed, gross speed, accuracy and errors at the end.",
    ],
    tips: [
      "Look at the screen, not the keyboard.",
      "Accuracy first — speed improves naturally with practice.",
      "Take the test a few times and use your average as your real speed.",
    ],
    faq: [
      ["What is the difference between gross and net speed?", "Gross speed counts everything you typed. Net speed subtracts errors, which is what most exams and jobs measure."],
      ["How long should my typing test be?", "1 minute gives a quick check, while 3 or 5 minutes gives a more reliable result that is closer to real exam conditions."],
    ],
  },
  "hindi-typing-test": {
    steps: [
      "Choose the test length: 1, 3 or 5 minutes.",
      "Choose how you'll type: English letters (phonetic) or a Hindi keyboard (InScript or your device's input).",
      "Type the Hindi passage — the timer starts with your first key.",
      "See your speed, accuracy and errors when time runs out.",
    ],
    tips: [
      "Turn on a Hindi keyboard in your device settings before choosing InScript / IME.",
      "Phonetic mode suits beginners who don't know a Hindi layout.",
      "Practise matras and half letters — they cause most errors.",
    ],
    faq: [
      ["Is this good practice for government typing exams?", "Yes, for building speed and accuracy in Hindi. Check your exam's rules for the exact keyboard layout and time allowed."],
      ["Can I type Hindi without a Hindi keyboard?", "Yes. Choose English letters (phonetic) and type the sounds, like \"roz\" for रोज़."],
    ],
  },
  "typing-practice": {
    steps: [
      "Choose a level: Beginner, Easy, Intermediate or Advanced.",
      "Choose what to practise: words, sentences or a paragraph.",
      "Type the text shown until you reach the end.",
      "Read your score and try to beat your best this visit.",
    ],
    tips: [
      "Start at Beginner to build accuracy before speed.",
      "Keep your fingers on the home row (ASDF JKL;).",
      "Short daily practice helps more than one long session.",
    ],
    faq: [
      ["How can I improve my typing speed?", "Practise for 10–15 minutes daily, keep your eyes on the screen and focus on accuracy. Speed follows."],
      ["Which level should I start with?", "Start with Beginner or Easy. Move up when you can finish with very few mistakes."],
    ],
  },
};

export default more;
