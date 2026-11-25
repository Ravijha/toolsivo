// Tool-specific "how to use" steps, tips and extra FAQs for the Developer and Website & SEO tool pages.
// Merged with the about text and FAQs in ./developer-seo.js by ./index.js.
const more = {
  "json-formatter": {
    steps: [
      "Paste your JSON into the input box.",
      "Choose 2 spaces, 4 spaces or Tab indentation, and turn on Sort keys if you want keys in A–Z order.",
      "If the JSON is invalid, the status shows the error so you can fix it.",
      "Copy the formatted or minified output, or download it.",
    ],
    tips: [
      "Check the Keys and Depth counts to understand large API responses quickly.",
      "Sort keys before comparing two JSON files so differences are easy to spot.",
      "Minified JSON is best for sending over the network; formatted JSON is best for reading.",
    ],
    faq: [
      ["How do I find the error in my JSON?", "Paste it in and the status shows \"Invalid JSON\" with the reason. Look for trailing commas, missing quotes around keys or single quotes."],
      ["Is it safe to paste API keys or private data?", "Yes. Formatting happens entirely in your browser — nothing you paste is sent to a server."],
    ],
  },
  "base64-encoder-decoder": {
    steps: [
      "Choose Text or File.",
      "For text, choose Encode or Decode and paste your input; turn on URL-safe if it goes in a URL.",
      "For files, choose any file to get its Base64 or data URL, or paste Base64 to turn it back into a file.",
      "Copy the result or download the decoded file.",
    ],
    tips: [
      "Base64 makes data about a third larger, so avoid it for big images on websites.",
      "Use Copy data URL to embed a small icon directly in HTML or CSS.",
      "Base64 is encoding, not encryption — anyone can decode it.",
    ],
    faq: [
      ["Can I convert an image to Base64?", "Yes. Choose File, pick the image and copy its Base64 text or full data URL to use in HTML, CSS or JSON."],
      ["What does URL-safe Base64 change?", "It replaces + and / with - and _ so the encoded text can be used in URLs and file names without escaping."],
    ],
  },
  "url-encoder-decoder": {
    steps: [
      "Choose Encode or Decode.",
      "Pick Component for a single query value, or Full URL to keep characters like : / ? & intact.",
      "Paste your text or URL into the input box.",
      "Copy the output, and check the URL breakdown to see each part of the address.",
    ],
    tips: [
      "Encode each query parameter value separately with Component mode.",
      "Spaces become %20, and characters like & become %26 in component mode.",
      "Decode messy links from emails and analytics to read their parameters.",
    ],
    faq: [
      ["How do I see the parameters in a long link?", "Paste the link and check the URL breakdown, which lists the protocol, domain, path and each query parameter separately."],
      ["Why does my URL contain %20?", "%20 is an encoded space. URLs cannot contain raw spaces, so they are encoded when the link is created."],
    ],
  },
  "uuid-generator": {
    steps: [
      "Choose the version: v4 (random) or v7 (time-ordered).",
      "Set how many UUIDs you need.",
      "Choose uppercase, hyphens or braces to match your system's format.",
      "Click any UUID to copy it, or use Copy all.",
    ],
    tips: [
      "Use v7 for database primary keys — time-ordered IDs keep indexes efficient.",
      "Use v4 when IDs must not reveal when they were created.",
      "Braces format matches Microsoft-style GUIDs.",
    ],
    faq: [
      ["Can two UUIDs ever be the same?", "In practice, no. A v4 UUID has 122 random bits, so the chance of a collision is astronomically small."],
      ["Are these UUIDs generated securely?", "Yes. They use your browser's cryptographic random number generator and are never sent anywhere."],
    ],
  },
  "unix-timestamp-converter": {
    steps: [
      "See the current Unix timestamp at the top, updating live.",
      "To read a timestamp, paste it under Timestamp → date; seconds or milliseconds are detected automatically.",
      "To create one, pick a date and time under Date → timestamp.",
      "Copy the result in the format you need.",
    ],
    tips: [
      "13-digit timestamps are in milliseconds; 10-digit ones are in seconds.",
      "Unix time is always UTC — the converter also shows your local time.",
      "Use it to check expiry times in tokens, logs and API responses.",
    ],
    faq: [
      ["What is a Unix timestamp?", "It is the number of seconds since 1 January 1970 at 00:00 UTC. Computers use it because it is the same everywhere in the world."],
      ["Why is my timestamp showing a date in 1970?", "You probably entered a value in seconds while milliseconds were expected, or the other way round. Try switching between Seconds and Milliseconds."],
    ],
  },
  "regex-tester": {
    steps: [
      "Type your regular expression, or start from one of the quick patterns.",
      "Set flags such as g (global) and i (ignore case).",
      "Paste your test text — matches are highlighted as you type.",
      "Check the match table with index and groups, and try a replacement with $1, $2 or $&.",
    ],
    tips: [
      "Use named groups like (?<year>\\d{4}) to make complex patterns easier to read.",
      "Test with tricky examples as well as normal ones.",
      "This tester uses JavaScript regex rules, which can differ slightly from other languages.",
    ],
    faq: [
      ["Why does my regex only find the first match?", "Add the g (global) flag to find every match in the text."],
      ["How do I use captured groups in a replacement?", "Write $1 for the first group, $2 for the second, and $& for the whole match in the Replace with box."],
    ],
  },
  "code-minifier": {
    steps: [
      "Choose HTML, CSS or JavaScript.",
      "Paste your source code.",
      "For JavaScript, turn on Mangle names to shorten variable names for an even smaller file.",
      "Compare the original and minified sizes, then copy or download the result.",
    ],
    tips: [
      "Always keep your original, readable source — minified code is for publishing.",
      "Test minified JavaScript before deploying, especially with Mangle names on.",
      "Minify and serve files with gzip or Brotli for the biggest speed gains.",
    ],
    faq: [
      ["Should I minify HTML too, or just CSS and JavaScript?", "CSS and JavaScript usually give the biggest savings, but minifying HTML also helps on large pages. Each language has its own option here."],
      ["How much smaller will my files be?", "It depends on the code. Well-commented files often shrink by 20–60%; the tool shows the exact saving."],
    ],
  },
  "password-generator": {
    steps: [
      "Set the password length — 16 characters or more is a strong choice.",
      "Choose uppercase, lowercase, numbers and symbols, and avoid look-alikes if you'll type it by hand.",
      "Generate one or several passwords and check the estimated time to crack.",
      "Click a password to copy it, then save it in your password manager.",
    ],
    tips: [
      "Length matters more than complexity — add characters before adding symbols.",
      "Use a different password for every account.",
      "Test an existing password with \"Check your own password\" — it never leaves your device.",
    ],
    faq: [
      ["How long should my password be?", "At least 12 characters, and 16 or more for important accounts like email and banking."],
      ["Are generated passwords stored anywhere?", "No. They are created in your browser with a secure random generator and are gone when you close the page."],
    ],
  },
  "meta-tag-preview": {
    steps: [
      "Enter your page title, meta description, page URL and site name.",
      "Watch the Google search preview update as you type.",
      "Check the SEO checks for length and wording warnings.",
      "Copy the ready-made HTML tags into your page.",
    ],
    tips: [
      "Keep titles under about 60 characters so they aren't cut off.",
      "Write descriptions of around 150–160 characters that say what the page offers.",
      "Put the most important words near the start of the title.",
    ],
    faq: [
      ["Will Google always show my meta description?", "Not always. Google may use different text from the page if it better matches a search, but a good description is used most of the time."],
      ["What makes a good page title?", "Put the main topic first, describe what the page offers, keep it under about 60 characters, and give every page its own unique title."],
    ],
  },
  "open-graph-preview": {
    steps: [
      "Enter the title, description, page URL and image URL for your page.",
      "Preview how the link looks on Facebook, X / Twitter, LinkedIn and WhatsApp.",
      "Add your site name, X handle and page type.",
      "Copy the meta tags into your page's <head>.",
    ],
    tips: [
      "Use a 1200 × 630 pixel image so it looks sharp on every network.",
      "Use a public image URL in your tags — a local image only works in the preview.",
      "Social networks cache previews; use their debug tools to refresh after changes.",
    ],
    faq: [
      ["Why does my link show no image when shared?", "The og:image tag is probably missing, or the image URL isn't public. Add a full https:// image URL and re-share the link."],
      ["What are Open Graph tags?", "They are meta tags that tell social networks which title, description and image to show when someone shares your page."],
    ],
  },
  "robots-txt-generator": {
    steps: [
      "Start from Allow everything or Block everything.",
      "Add Allow or Disallow rules for folders such as /admin/.",
      "Optionally block AI training crawlers and set a crawl delay.",
      "Add your sitemap URL, then copy or download robots.txt and upload it to your site root.",
    ],
    tips: [
      "robots.txt must sit at the root of your domain, e.g. https://example.com/robots.txt.",
      "Disallowing a page doesn't remove it from Google — use a noindex tag for that.",
      "Google ignores crawl delay; Bing and some other crawlers respect it.",
    ],
    faq: [
      ["Can robots.txt hide private pages?", "No. It only asks well-behaved crawlers not to visit. The file is public and anyone can read it, so protect private pages with a login."],
      ["How do I block AI crawlers?", "Turn on Block AI training crawlers. The generator adds Disallow rules for known AI user agents such as GPTBot and CCBot."],
    ],
  },
  "xml-sitemap-generator": {
    steps: [
      "Enter your website address, starting with https://.",
      "Paste your page URLs or paths, one per line.",
      "Choose whether to include last-modified dates, change frequency and priority.",
      "Download sitemap.xml, upload it to your site root and add it to robots.txt and Google Search Console.",
    ],
    tips: [
      "Only include pages you want to appear in search results.",
      "Use full canonical URLs — the same versions your pages link to.",
      "Submit the sitemap in Google Search Console to help new pages get discovered.",
    ],
    faq: [
      ["Do I need a sitemap?", "It isn't required, but it helps search engines find all your pages — especially on new sites and sites with many pages."],
      ["Where do I put the sitemap file?", "Upload it to your site's root, so it's available at https://yourdomain/sitemap.xml, and add a Sitemap: line to robots.txt."],
    ],
  },
  "http-status-checker": {
    steps: [
      "Paste up to 50 URLs, one per line.",
      "Start the check.",
      "See which links are online and which are broken or unreachable.",
      "Fix or remove broken links on your site, then check again.",
    ],
    tips: [
      "Check your important pages and outbound links regularly.",
      "Include the full address with https:// for accurate results.",
      "Some sites block automated checks, so a page that works in your browser may still be flagged.",
    ],
    faq: [
      ["Why check for broken links?", "Broken links frustrate visitors and waste search engine crawl time. Fixing them improves user experience and site quality."],
      ["Can I check a whole website?", "Paste up to 50 URLs at a time. For a full site, check your sitemap's URLs in batches."],
    ],
  },
  "json-to-typescript": {
    steps: [
      "Paste a sample JSON object or API response.",
      "Set the root type name and choose interface or type.",
      "Turn on options like export, readonly or null → optional to match your code style.",
      "Copy the generated TypeScript into your project.",
    ],
    tips: [
      "Use a sample with every field filled in so all types are detected.",
      "Review the result — a field that is null in your sample may need a real type.",
      "Nested objects become their own named types for easier reuse.",
    ],
    faq: [
      ["Can I generate types from an API response?", "Yes. Paste the JSON your API returns and copy the generated types straight into your project."],
      ["How are arrays handled?", "Array items are examined and combined into one item type, so mixed arrays become union types."],
    ],
  },
  "sql-formatter": {
    steps: [
      "Paste your SQL query.",
      "Choose the keyword case: UPPER, lower or keep as written.",
      "Pick 2 spaces, 4 spaces or Tab indentation.",
      "Copy the beautified SQL.",
    ],
    tips: [
      "Uppercase keywords make long queries easier to scan.",
      "Format queries before code review so changes are easy to read.",
      "Formatting never changes what the query does.",
    ],
    faq: [
      ["Can I format several queries at once?", "Yes. Paste multiple statements separated by semicolons and each one is formatted in turn."],
      ["Can I format very long queries?", "Yes. Long queries with joins and subqueries are split into clear, indented lines."],
    ],
  },
  "cron-expression-builder": {
    steps: [
      "Pick a common schedule, or set the minute, hour, day of month, month and day of week fields.",
      "Read the schedule in plain English to confirm it does what you expect.",
      "Check the next run times in your local time.",
      "Copy the cron expression into your server, CI tool or scheduler.",
    ],
    tips: [
      "*/15 in the minute field means \"every 15 minutes\".",
      "Servers usually run cron in UTC, which may differ from your local time.",
      "Test the next runs before relying on a schedule for important jobs.",
    ],
    faq: [
      ["What does */5 mean in cron?", "It means \"every 5\" for that field. */5 in the minute field runs the job every five minutes."],
      ["How do I run a job every weekday at 9 AM?", "Use 0 9 * * 1-5 — minute 0, hour 9, Monday to Friday."],
    ],
  },
  "html-entity-encoder": {
    steps: [
      "Choose Encode or Decode.",
      "Choose what to encode: only & < > \" ' or every non-ASCII character too.",
      "Pick named, decimal or hex entities.",
      "Paste your text and copy the result.",
    ],
    tips: [
      "Encode user-entered text before showing it in HTML to avoid broken pages.",
      "Named entities like &copy; are easier to read than numeric ones.",
      "Use the character table to look up a specific symbol.",
    ],
    faq: [
      ["Why do I need to encode < and >?", "Browsers read < and > as the start and end of HTML tags, so they must be written as &lt; and &gt; to display as text."],
      ["How do I show the ₹ symbol safely in HTML?", "Write it as a numeric entity such as &#8377;, or keep it as UTF-8 text. Choose the non-ASCII option to convert symbols like ₹ automatically."],
    ],
  },
  "markdown-table-generator": {
    steps: [
      "Edit the table directly, adding rows and columns as needed.",
      "Or paste cells copied from Excel, Google Sheets or CSV text to import them.",
      "Set each column's alignment.",
      "Copy the Markdown table into your README, docs or notes.",
    ],
    tips: [
      "Copying a range in a spreadsheet and pasting it here is the fastest way to start.",
      "Turn on aligned source to make the raw Markdown readable too.",
      "GitHub, GitLab and most docs tools render these tables.",
    ],
    faq: [
      ["How do I align a column right in Markdown?", "Choose right alignment for that column; the generator adds a colon on the right of the separator, like ---:."],
      ["Can I import an Excel table?", "Yes. Copy the cells in Excel or Google Sheets and paste them into the import box."],
    ],
  },
  "xml-formatter": {
    steps: [
      "Paste your XML into the input box.",
      "Choose the indentation and whether to keep comments.",
      "If the XML is invalid, the status shows what's wrong.",
      "Copy the formatted or minified result.",
    ],
    tips: [
      "Check the root element and element count to confirm you pasted the right file.",
      "Format sitemaps and RSS feeds to inspect them easily.",
      "Remove comments when minifying files for production.",
    ],
    faq: [
      ["Why is my XML invalid?", "Common causes are unclosed tags, mismatched tag names, a missing root element or unescaped & characters."],
      ["Is my XML uploaded?", "No. It is checked and formatted entirely in your browser."],
    ],
  },
  "jwt-decoder": {
    steps: [
      "Paste the JWT — the \"Bearer\" prefix is fine.",
      "Read the decoded header and payload, with each claim explained.",
      "Check the status for expiry (exp) and not-before (nbf) times.",
      "To verify the signature, enter the secret as plain text or Base64.",
    ],
    tips: [
      "Anyone can decode a JWT — never put secrets in the payload.",
      "Times like exp and iat are Unix timestamps, shown here as readable dates.",
      "Decoding works offline, so it's safe to inspect real tokens.",
    ],
    faq: [
      ["Is decoding a JWT the same as verifying it?", "No. Decoding just reads the contents. Verifying checks the signature with the secret or key, proving the token wasn't changed."],
      ["Why is my token expired?", "The exp claim is in the past. Tokens are usually short-lived, so request a new one from your login or auth server."],
    ],
  },
  "uuid-validator": {
    steps: [
      "Paste one or more UUIDs or GUIDs, one per line.",
      "See which are valid and which are invalid.",
      "Check each one's version, variant and canonical form.",
      "For time-based versions, read the creation time.",
    ],
    tips: [
      "Validate IDs from logs or databases before importing them elsewhere.",
      "Uppercase and braces are accepted and shown in canonical form.",
      "Need new IDs? Use the UUID Generator.",
    ],
    faq: [
      ["Can a UUID tell me when it was created?", "Version 1, 6 and 7 UUIDs contain a timestamp, so the validator shows when they were created. Version 4 UUIDs are random and contain no time."],
      ["What makes a UUID invalid?", "Wrong length, characters other than 0–9 and a–f, or misplaced hyphens."],
    ],
  },
  "css-box-shadow-generator": {
    steps: [
      "Adjust the horizontal and vertical offset, blur, spread and opacity.",
      "Pick the shadow colour, box colour, background and corner radius.",
      "Add more shadow layers or switch on inset for an inner shadow.",
      "Copy the CSS into your stylesheet.",
    ],
    tips: [
      "Soft, large-blur shadows with low opacity look the most natural.",
      "Layer a small sharp shadow with a large soft one for realistic depth.",
      "Check the shadow on both light and dark backgrounds.",
    ],
    faq: [
      ["What does spread do in box-shadow?", "Spread makes the shadow larger (positive) or smaller (negative) than the element before blur is applied."],
      ["Can I use several shadows on one element?", "Yes. Add layers — they are combined into one box-shadow value, separated by commas."],
    ],
  },
  "css-flexbox-playground": {
    steps: [
      "Change the container settings such as direction, wrap, justify-content and align-items.",
      "Add or remove items, and set each item's grow, shrink, basis, order and align-self.",
      "Watch the layout update live.",
      "Copy the CSS and HTML for your project.",
    ],
    tips: [
      "justify-content works along the main axis; align-items works across it.",
      "Use gap instead of margins for even spacing between items.",
      "Set flex-grow: 1 on an item to make it fill the remaining space.",
    ],
    faq: [
      ["How do I centre something with flexbox?", "On the container, set justify-content: center and align-items: center."],
      ["How do I make flex items wrap onto a new line?", "Set flex-wrap: wrap on the container. Items move to the next line when there isn't enough room."],
    ],
  },
  "css-grid-generator": {
    steps: [
      "Set the number and size of columns and rows.",
      "Adjust the gap between cells.",
      "Name areas such as header and sidebar to build a template layout.",
      "Copy the CSS and HTML.",
    ],
    tips: [
      "Use fr units to share free space, e.g. 1fr 2fr.",
      "Named grid areas make page layouts easy to read and change.",
      "Combine grid for the page layout with flexbox for components inside it.",
    ],
    faq: [
      ["What does 1fr mean?", "fr is a fraction of the free space. Three 1fr columns are equal; 1fr 2fr gives the second column twice the width."],
      ["How do I make a responsive grid?", "Use repeat(auto-fit, minmax(200px, 1fr)) so columns wrap automatically on smaller screens."],
    ],
  },
};

export default more;
