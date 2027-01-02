export type Category =
  | 'Computer Science'
  | 'Artificial Intelligence'
  | 'Programming'
  | 'Web Development'
  | 'Cybersecurity'
  | 'Data & Databases'
  | 'Systems & Networks'
  | 'Software Engineering';

export type ToolLink = { name: string; url: string; blurb: string };

export type Post = {
  slug: string;
  title: string;
  description: string;
  category: Category;
  date: string;
  updated?: string;
  tags: string[];
  readTime: number;
  author: string;
  authorInitials: string;
  /** Local generated cover art, e.g. '/images/how-the-internet-works.jpg'. */
  image: string;
  featured?: boolean;
  popular: number;
  /** Exactly five MeridianParagon tools, rendered at the end of the article. */
  tools: ToolLink[];
};

// Newest first. The MDX body for a post lives at content/posts/<slug>.mdx and
// is loaded by slug in app/posts/[slug]/page.tsx, so this registry stays a
// light metadata list even as the catalogue grows toward 1,000 articles.
export const posts: Post[] = [
  {
    slug: 'how-pdf-files-work-inside', title: 'How PDF Files Work Inside: Objects, Cross-References, Fonts and Why a Page Looks the Same Everywhere',
    description: 'Objects, cross-reference tables, content streams, embedded fonts and incremental updates: what is really inside a PDF and why text extraction is hard.',
    category: 'Computer Science', date: '2027-01-02', tags: ['PDF', 'File Formats', 'Documents', 'Fonts', 'Rendering'],
    readTime: 12, author: 'AlgorithmHorizon Editorial Team', authorInitials: 'AH', image: '/images/how-pdf-files-work-inside.jpg', popular: 94,
    tools: [
      { name: 'Compare PDF', url: 'https://meridianparagon.com/compare-pdf', blurb: 'Compare two PDF documents and spot the differences.' },
      { name: 'Crop PDF', url: 'https://meridianparagon.com/crop-pdf', blurb: 'Crop PDF pages to the area you actually need.' },
      { name: 'Flatten PDF', url: 'https://meridianparagon.com/flatten-pdf', blurb: 'Flatten form fields and annotations into the page.' },
      { name: 'PDF Reader', url: 'https://meridianparagon.com/pdf-reader', blurb: 'Open and read a PDF directly in the browser.' },
      { name: 'PDF to Text', url: 'https://meridianparagon.com/pdf-to-text', blurb: 'Extract the text layer from a PDF document.' },
    ],
  },
  {
    slug: 'how-video-transcoding-and-editing-work', title: 'How Video Transcoding and Editing Work: Containers, Codecs, Keyframes and the Cost of Every Cut',
    description: 'Containers, codecs, keyframes, CRF, remuxing versus transcoding and hardware encoders: why every cut and conversion costs time or quality.',
    category: 'Systems & Networks', date: '2027-01-02', tags: ['Video Editing', 'Transcoding', 'Codecs', 'Keyframes', 'FFmpeg'],
    readTime: 12, author: 'AlgorithmHorizon Editorial Team', authorInitials: 'AH', image: '/images/how-video-transcoding-and-editing-work.jpg', popular: 93,
    tools: [
      { name: 'Video Cropper', url: 'https://meridianparagon.com/video-cropper', blurb: 'Crop a video to a new frame or aspect ratio.' },
      { name: 'Video Info', url: 'https://meridianparagon.com/video-info', blurb: 'Inspect the codec, resolution and bitrate of a video.' },
      { name: 'Video Looper', url: 'https://meridianparagon.com/video-looper', blurb: 'Loop a clip a set number of times.' },
      { name: 'Video Metadata', url: 'https://meridianparagon.com/video-metadata', blurb: 'View the metadata stored inside a video file.' },
      { name: 'Video Resizer', url: 'https://meridianparagon.com/video-resizer', blurb: 'Resize video dimensions for a target platform.' },
    ],
  },
  {
    slug: 'how-file-format-conversion-works', title: 'How File Format Conversion Works: Parsers, Intermediate Models and Why Layouts Sometimes Break',
    description: 'Parsers, intermediate models, lossy and lossless conversion, fonts and formulas: why converted documents sometimes break and how to test fidelity.',
    category: 'Software Engineering', date: '2027-01-02', tags: ['File Formats', 'Conversion', 'Parsers', 'Documents', 'Interoperability'],
    readTime: 12, author: 'AlgorithmHorizon Editorial Team', authorInitials: 'AH', image: '/images/how-file-format-conversion-works.jpg', popular: 92,
    tools: [
      { name: 'Excel to PDF', url: 'https://meridianparagon.com/excel-to-pdf', blurb: 'Convert a spreadsheet into a fixed PDF layout.' },
      { name: 'HTML to PDF', url: 'https://meridianparagon.com/html-to-pdf', blurb: 'Render a web page into a PDF document.' },
      { name: 'JPG to PDF', url: 'https://meridianparagon.com/jpg-to-pdf', blurb: 'Turn images into a single PDF file.' },
      { name: 'Markdown to Word', url: 'https://meridianparagon.com/markdown-to-word', blurb: 'Convert Markdown into an editable Word document.' },
      { name: 'Word to PDF', url: 'https://meridianparagon.com/word-to-pdf', blurb: 'Convert a Word document into PDF.' },
    ],
  },
  {
    slug: 'how-computers-generate-randomness', title: 'How Computers Generate Randomness: Seeds, Entropy and Why a Fair Shuffle Is Harder Than It Looks',
    description: 'Seeds, PRNGs, entropy pools, modulo bias and Fisher-Yates: how deterministic machines produce randomness for games, science and security.',
    category: 'Computer Science', date: '2027-01-02', tags: ['Randomness', 'PRNG', 'Entropy', 'Algorithms', 'Security'],
    readTime: 12, author: 'AlgorithmHorizon Editorial Team', authorInitials: 'AH', image: '/images/how-computers-generate-randomness.jpg', popular: 95,
    tools: [
      { name: 'Dice and Coin', url: 'https://meridianparagon.com/dice-and-coin', blurb: 'Roll dice and flip a coin in the browser.' },
      { name: 'Random Name Generator', url: 'https://meridianparagon.com/random-name-generator', blurb: 'Generate random names for characters and tests.' },
      { name: 'Random Name Picker', url: 'https://meridianparagon.com/random-name-picker', blurb: 'Pick a winner fairly from a list of names.' },
      { name: 'Rock Paper Scissors', url: 'https://meridianparagon.com/rock-paper-scissors', blurb: 'Play rock paper scissors against the computer.' },
      { name: 'Wheel Spinner', url: 'https://meridianparagon.com/wheel-spinner', blurb: 'Spin a wheel to choose between options.' },
    ],
  },
  {
    slug: 'how-unicode-and-text-encoding-work', title: 'How Unicode and Text Encoding Work: Code Points, UTF-8, Emoji and Why Text Turns Into Gibberish',
    description: 'ASCII, code pages, Unicode code points, UTF-8, grapheme clusters, normalisation and emoji sequences: how text becomes bytes and why it sometimes breaks.',
    category: 'Computer Science', date: '2026-12-30', tags: ['Unicode', 'UTF-8', 'Text Encoding', 'Emoji', 'Programming'],
    readTime: 13, author: 'AlgorithmHorizon Editorial Team', authorInitials: 'AH', image: '/images/how-unicode-and-text-encoding-work.jpg', popular: 93,
    tools: [
      { name: 'Ascii85 and Base32 Converter', url: 'https://meridianparagon.com/ascii85-base32-converter', blurb: 'Convert data between Ascii85 and Base32 encodings.' },
      { name: 'Bijoy to Unicode Converter', url: 'https://meridianparagon.com/bijoy-to-unicode-converter', blurb: 'Convert legacy Bijoy Bangla text into Unicode.' },
      { name: 'Bangla Font Preview', url: 'https://meridianparagon.com/bangla-font-preview', blurb: 'Preview Bangla text in different fonts.' },
      { name: 'Bangla Numeral Converter', url: 'https://meridianparagon.com/bangla-numeral-converter', blurb: 'Convert between Bangla and English numerals.' },
      { name: 'Bangla Phonetic Typing', url: 'https://meridianparagon.com/bangla-phonetic-typing', blurb: 'Type Bangla phonetically with an English keyboard.' },
    ],
  },
  {
    slug: 'how-gps-and-satellite-navigation-work', title: 'How GPS and Satellite Navigation Work: Atomic Clocks, Trilateration and Why Your Phone Knows Where It Is',
    description: 'Satellite constellations, timing signals, trilateration, relativity corrections and assisted GPS: how a phone fixes its position from orbit.',
    category: 'Systems & Networks', date: '2026-12-30', tags: ['GPS', 'Satellite Navigation', 'GNSS', 'Atomic Clocks', 'Location'],
    readTime: 13, author: 'AlgorithmHorizon Editorial Team', authorInitials: 'AH', image: '/images/how-gps-and-satellite-navigation-work.jpg', popular: 95,
    tools: [
      { name: 'Angle Converter', url: 'https://meridianparagon.com/angle-converter', blurb: 'Convert between degrees, radians and other angle units.' },
      { name: 'Land Area Calculator', url: 'https://meridianparagon.com/land-area-calculator', blurb: 'Calculate land area in common units.' },
      { name: 'Fuel Cost Calculator', url: 'https://meridianparagon.com/fuel-cost-calculator', blurb: 'Estimate the fuel cost of a journey.' },
      { name: 'Time Calculator', url: 'https://meridianparagon.com/time-calculator', blurb: 'Add and subtract durations and clock times.' },
      { name: 'Week Number Calculator', url: 'https://meridianparagon.com/week-number-calculator', blurb: 'Find the week number for any date.' },
    ],
  },
  {
    slug: 'how-neural-networks-learn', title: 'How Neural Networks Learn: Weights, Backpropagation and Gradient Descent Without the Hype',
    description: 'Weights, activations, loss functions, gradient descent and backpropagation: the actual mechanism by which neural networks improve with data.',
    category: 'Artificial Intelligence', date: '2026-12-30', tags: ['Neural Networks', 'Machine Learning', 'Backpropagation', 'Gradient Descent', 'Deep Learning'],
    readTime: 13, author: 'AlgorithmHorizon Editorial Team', authorInitials: 'AH', image: '/images/how-neural-networks-learn.jpg', popular: 96,
    tools: [
      { name: 'Fraction Calculator', url: 'https://meridianparagon.com/fraction-calculator', blurb: 'Add, subtract, multiply and simplify fractions.' },
      { name: 'Half-Life Calculator', url: 'https://meridianparagon.com/half-life-calculator', blurb: 'Work out exponential decay over time.' },
      { name: 'GPA Calculator', url: 'https://meridianparagon.com/gpa-calculator', blurb: 'Calculate grade point average from your grades.' },
      { name: 'Marks Percentage Calculator', url: 'https://meridianparagon.com/marks-percentage-calculator', blurb: 'Turn exam marks into a percentage.' },
      { name: 'Percentage Increase and Decrease Calculator', url: 'https://meridianparagon.com/percentage-increase-decrease-calculator', blurb: 'Measure percentage change between two values.' },
    ],
  },
  {
    slug: 'how-digital-music-production-works', title: 'How Digital Music Production Works: DAWs, MIDI, Synthesis and Mixing Explained',
    description: 'DAW timelines, MIDI, synthesis, sampling, effects, mixing and mastering: how modern music is built inside a computer.',
    category: 'Computer Science', date: '2026-12-30', tags: ['Music Production', 'DAW', 'MIDI', 'Synthesis', 'Mixing'],
    readTime: 13, author: 'AlgorithmHorizon Editorial Team', authorInitials: 'AH', image: '/images/how-digital-music-production-works.jpg', popular: 91,
    tools: [
      { name: 'Bass Booster', url: 'https://meridianparagon.com/bass-booster', blurb: 'Boost the low end of an audio file.' },
      { name: 'BPM Detector', url: 'https://meridianparagon.com/bpm-detector', blurb: 'Detect the tempo of a track in beats per minute.' },
      { name: 'Pitch Changer', url: 'https://meridianparagon.com/pitch-changer', blurb: 'Shift the pitch of audio up or down.' },
      { name: 'Voice Changer', url: 'https://meridianparagon.com/voice-changer', blurb: 'Apply voice effects to a recording.' },
      { name: 'Voice Recorder', url: 'https://meridianparagon.com/voice-recorder', blurb: 'Record voice directly in the browser.' },
    ],
  },
  {
    slug: 'how-video-streaming-works', title: 'How Video Streaming Works: Codecs, Adaptive Bitrate and the CDN Behind Every Play Button',
    description: 'Codecs, transcoding ladders, HLS and DASH segments, adaptive bitrate and CDN edge caches: what happens between pressing play and seeing the picture.',
    category: 'Systems & Networks', date: '2026-12-29', tags: ['Video Streaming', 'Codecs', 'CDN', 'Adaptive Bitrate', 'HLS'],
    readTime: 12, author: 'AlgorithmHorizon Editorial Team', authorInitials: 'AH', image: '/images/how-video-streaming-works.jpg', popular: 94,
    tools: [
      { name: 'Add Audio to Video', url: 'https://meridianparagon.com/add-audio-to-video', blurb: 'Add a soundtrack or voiceover to a video clip.' },
      { name: 'Add Subtitles to Video', url: 'https://meridianparagon.com/add-subtitles-to-video', blurb: 'Burn subtitles into a video for silent viewing.' },
      { name: 'Add Text to Video', url: 'https://meridianparagon.com/add-text-to-video', blurb: 'Overlay titles and captions on your video.' },
      { name: 'Add Watermark to Video', url: 'https://meridianparagon.com/add-watermark-to-video', blurb: 'Mark your video with a watermark before sharing.' },
      { name: 'AVI to MP4 Converter', url: 'https://meridianparagon.com/avi-to-mp4', blurb: 'Convert AVI video into widely supported MP4.' },
    ],
  },
  {
    slug: 'how-digital-audio-works', title: 'How Digital Audio Works: Sampling, Bit Depth and Why MP3 Files Are So Small',
    description: 'Sampling, Nyquist, bit depth, PCM, psychoacoustic compression and loudness: how sound becomes numbers and back again.',
    category: 'Computer Science', date: '2026-12-29', tags: ['Digital Audio', 'Sampling', 'MP3', 'Codecs', 'Signal Processing'],
    readTime: 13, author: 'AlgorithmHorizon Editorial Team', authorInitials: 'AH', image: '/images/how-digital-audio-works.jpg', popular: 92,
    tools: [
      { name: 'Audio Fade', url: 'https://meridianparagon.com/audio-fade', blurb: 'Fade audio in or out smoothly at the edges.' },
      { name: 'Audio Info', url: 'https://meridianparagon.com/audio-info', blurb: 'Inspect the format, bitrate and duration of an audio file.' },
      { name: 'Audio Looper', url: 'https://meridianparagon.com/audio-looper', blurb: 'Loop a section of audio seamlessly.' },
      { name: 'Audio Speed Changer', url: 'https://meridianparagon.com/audio-speed-changer', blurb: 'Speed audio up or slow it down.' },
      { name: 'Audio Splitter', url: 'https://meridianparagon.com/audio-splitter', blurb: 'Split a long audio file into parts.' },
    ],
  },
  {
    slug: 'how-colour-works-on-screens-and-in-print', title: 'How Colour Works on Screens and in Print: RGB, CMYK, Gamuts and Why Your Design Changes Shade',
    description: 'Additive and subtractive colour, RGB and CMYK, gamuts, ICC profiles and spot colours: why the same design looks different on screen and on paper.',
    category: 'Web Development', date: '2026-12-29', tags: ['Colour', 'RGB', 'CMYK', 'Design', 'Accessibility'],
    readTime: 12, author: 'AlgorithmHorizon Editorial Team', authorInitials: 'AH', image: '/images/how-colour-works-on-screens-and-in-print.jpg', popular: 90,
    tools: [
      { name: 'Add Border to Image', url: 'https://meridianparagon.com/add-border-to-image', blurb: 'Frame an image with a clean border.' },
      { name: 'Add Watermark to Image', url: 'https://meridianparagon.com/add-watermark-to-image', blurb: 'Protect an image with a visible watermark.' },
      { name: 'AVIF Converter', url: 'https://meridianparagon.com/avif-converter', blurb: 'Convert images to and from the AVIF format.' },
      { name: 'Background Changer', url: 'https://meridianparagon.com/background-changer', blurb: 'Replace the background of a photo.' },
      { name: 'Colour CMYK Pantone Converter', url: 'https://meridianparagon.com/color-cmyk-pantone-converter', blurb: 'Convert colours between screen, print and spot values.' },
    ],
  },
  {
    slug: 'how-computers-handle-dates-time-zones-and-calendars', title: 'How Computers Handle Dates, Time Zones and Calendars: Epochs, Leap Seconds and the Bugs That Never Die',
    description: 'Unix epochs, UTC, the time zone database, daylight saving gaps, leap years and world calendars: why date and time code breaks in surprising ways.',
    category: 'Programming', date: '2026-12-29', tags: ['Date and Time', 'Time Zones', 'Calendars', 'UTC', 'Programming'],
    readTime: 13, author: 'AlgorithmHorizon Editorial Team', authorInitials: 'AH', image: '/images/how-computers-handle-dates-time-zones-and-calendars.jpg', popular: 91,
    tools: [
      { name: 'Age Calculator', url: 'https://meridianparagon.com/age-calculator', blurb: 'Work out an exact age from a date of birth.' },
      { name: 'Age in Days Calculator', url: 'https://meridianparagon.com/age-in-days-calculator', blurb: 'See how many days old someone is.' },
      { name: 'Bangla Calendar', url: 'https://meridianparagon.com/bangla-calendar', blurb: 'Browse the Bengali calendar alongside Gregorian dates.' },
      { name: 'Bangla Date Converter', url: 'https://meridianparagon.com/bangla-date-converter', blurb: 'Convert dates between Bengali and Gregorian calendars.' },
      { name: 'Moon Phase', url: 'https://meridianparagon.com/moon-phase', blurb: 'Check the current phase of the moon.' },
    ],
  },
  {
    slug: 'how-containers-work-namespaces-and-cgroups', title: 'How Containers Work: Namespaces, cgroups and the Kernel Tricks Behind Docker',
    description: 'Namespaces, cgroups, overlay filesystems and runtimes explained: the Linux kernel features that make containers fast, isolated and useful.',
    category: 'Systems & Networks', date: '2026-12-29', tags: ['Containers', 'Docker', 'Linux', 'Namespaces', 'cgroups'],
    readTime: 13, author: 'AlgorithmHorizon Editorial Team', authorInitials: 'AH', image: '/images/how-containers-work-namespaces-and-cgroups.jpg', popular: 91,
    tools: [
      { name: 'TOML to INI Converter', url: 'https://meridianparagon.com/toml-ini-converter', blurb: 'Convert configuration between TOML and INI formats.' },
      { name: 'Pastebin', url: 'https://meridianparagon.com/pastebin', blurb: 'Share a block of text or code with a link.' },
      { name: 'Lorem Code Generator', url: 'https://meridianparagon.com/lorem-code-generator', blurb: 'Generate placeholder code for layouts and mockups.' },
      { name: 'Placeholder Image Generator', url: 'https://meridianparagon.com/placeholder-image-generator', blurb: 'Create placeholder images at any size.' },
      { name: 'Contrast Checker', url: 'https://meridianparagon.com/contrast-checker', blurb: 'Check colour contrast for readable interfaces.' },
    ],
  },
  {
    slug: 'how-qr-codes-work', title: 'How QR Codes Work: Finder Patterns, Error Correction and Why a Damaged Code Still Scans',
    description: 'Finder patterns, encoding modes, Reed-Solomon error correction and masking: how QR codes store data and survive damage.',
    category: 'Computer Science', date: '2026-12-29', tags: ['QR Codes', 'Error Correction', 'Encoding', 'Computer Science'],
    readTime: 13, author: 'AlgorithmHorizon Editorial Team', authorInitials: 'AH', image: '/images/how-qr-codes-work.jpg', popular: 93,
    tools: [
      { name: 'Dynamic QR Code Generator', url: 'https://meridianparagon.com/dynamic-qr', blurb: 'Create a QR code whose destination you can update.' },
      { name: 'QR Code Scanner', url: 'https://meridianparagon.com/qr-code-scanner', blurb: 'Scan and decode a QR code in your browser.' },
      { name: 'UTM Link Builder', url: 'https://meridianparagon.com/utm-link-builder', blurb: 'Build campaign URLs with UTM parameters.' },
      { name: 'URL Shortener', url: 'https://meridianparagon.com/url-shortener', blurb: 'Shorten a long link for sharing.' },
      { name: 'WhatsApp Link Generator', url: 'https://meridianparagon.com/whatsapp-link-generator', blurb: 'Create a click-to-chat WhatsApp link.' },
    ],
  },
  {
    slug: 'everyday-productivity-tools-in-the-browser', title: 'Everyday Productivity Tools in the Browser: Notes, Lists, Invoices and Link Pages Without Another Account',
    description: 'How MeridianParagon no sign-up browser tools handle notes, lists, invoices and link pages — small jobs done without another account.',
    category: 'Software Engineering', date: '2026-12-29', tags: ['Productivity', 'MeridianParagon', 'Browser Tools', 'Free Online Tools', 'No Sign-Up Tools'],
    readTime: 12, author: 'AlgorithmHorizon Editorial Team', authorInitials: 'AH', image: '/images/everyday-productivity-tools-in-the-browser.jpg', popular: 88,
    tools: [
      { name: 'Social Media Resizer', url: 'https://meridianparagon.com/social-media-resizer', blurb: 'Resize images for every social platform size.' },
      { name: 'Social Media Banner Maker', url: 'https://meridianparagon.com/social-media-banner-maker', blurb: 'Design a banner sized for your profile.' },
      { name: 'Tweet Post Preview', url: 'https://meridianparagon.com/tweet-post-preview', blurb: 'Preview how a post will look before publishing.' },
      { name: 'Instagram Bio & Caption Generator', url: 'https://meridianparagon.com/instagram-bio-caption-generator', blurb: 'Draft bios and captions that fit the format.' },
      { name: 'Meme Generator', url: 'https://meridianparagon.com/meme-generator', blurb: 'Add captions to an image and share the result.' },
    ],
  },
  {
    slug: 'image-tools-in-the-browser-explained', title: 'Image Tools in the Browser Explained: Resize, Convert, Collage and Passport Photos Without Installing Anything',
    description: 'MeridianParagon image tools explained: resizing, formats, collages, text overlays, filters and passport photos as free online tools in your browser.',
    category: 'Web Development', date: '2026-12-29', tags: ['Image Tools', 'MeridianParagon', 'Browser Tools', 'Free Online Tools', 'Photo Editing'],
    readTime: 12, author: 'AlgorithmHorizon Editorial Team', authorInitials: 'AH', image: '/images/image-tools-in-the-browser-explained.jpg', popular: 90,
    tools: [
      { name: 'JPG to PNG', url: 'https://meridianparagon.com/jpg-to-png', blurb: 'Convert a JPG image into PNG format.' },
      { name: 'PNG to WebP', url: 'https://meridianparagon.com/png-to-webp', blurb: 'Convert PNG images to smaller WebP files.' },
      { name: 'SVG to PNG', url: 'https://meridianparagon.com/svg-to-png', blurb: 'Rasterise an SVG into a PNG image.' },
      { name: 'Image Compare', url: 'https://meridianparagon.com/image-compare', blurb: 'Compare two images side by side.' },
      { name: 'Palette Generator', url: 'https://meridianparagon.com/palette-generator', blurb: 'Generate a colour palette for your design.' },
    ],
  },
  {
    slug: 'test-your-devices-in-the-browser', title: 'Test Your Devices in the Browser: Camera, Microphone, Mouse and Screen Checks Before the Call Starts',
    description: 'Use MeridianParagon browser tools to test your camera, microphone, mouse and screen before a call — how browser device access works and what each check proves.',
    category: 'Systems & Networks', date: '2026-12-28', tags: ['Device Testing', 'MeridianParagon', 'Browser Tools', 'Webcam', 'Microphone'],
    readTime: 12, author: 'AlgorithmHorizon Editorial Team', authorInitials: 'AH', image: '/images/test-your-devices-in-the-browser.jpg', popular: 89,
    tools: [
      { name: 'Stopwatch', url: 'https://meridianparagon.com/stopwatch', blurb: 'Time anything precisely in a browser tab.' },
      { name: 'Countdown Timer', url: 'https://meridianparagon.com/countdown-timer', blurb: 'Count down to a deadline or a break.' },
      { name: 'Pomodoro Timer', url: 'https://meridianparagon.com/pomodoro-timer', blurb: 'Work in focused intervals with timed breaks.' },
      { name: 'Typing Speed Test', url: 'https://meridianparagon.com/typing-speed-test', blurb: 'Measure your typing speed and accuracy.' },
      { name: 'Sound Level Meter', url: 'https://meridianparagon.com/sound-level-meter', blurb: 'Check how loud your surroundings really are.' },
    ],
  },
  {
    slug: 'converters-and-calculators-explained', title: 'Converters and Calculators Explained: Units, Currencies, Data Sizes and Dates Without the Guesswork',
    description: 'How MeridianParagon converters handle units, currencies, data sizes and dates — exact definitions, rounding, and the mistakes that quietly change answers.',
    category: 'Computer Science', date: '2026-12-28', tags: ['Converters', 'MeridianParagon', 'Calculators', 'Units', 'Free Online Tools'],
    readTime: 12, author: 'AlgorithmHorizon Editorial Team', authorInitials: 'AH', image: '/images/converters-and-calculators-explained.jpg', popular: 92,
    tools: [
      { name: 'Weight Converter', url: 'https://meridianparagon.com/weight-converter', blurb: 'Convert between kilograms, pounds, ounces and more.' },
      { name: 'Speed Converter', url: 'https://meridianparagon.com/speed-converter', blurb: 'Move between km/h, mph, knots and m/s.' },
      { name: 'Area Converter', url: 'https://meridianparagon.com/area-converter', blurb: 'Convert square metres, acres, hectares and feet.' },
      { name: 'Volume Converter', url: 'https://meridianparagon.com/volume-converter', blurb: 'Convert litres, gallons, cups and millilitres.' },
      { name: 'Time Zone Converter', url: 'https://meridianparagon.com/time-zone-converter', blurb: 'See what time it is anywhere in the world.' },
    ],
  },
  {
    slug: 'text-tools-for-writers-and-creators', title: 'Text Tools for Writers and Creators: Placeholder Text, Originality Checks and the Small Jobs Around Writing',
    description: 'MeridianParagon text tools for writers: placeholder text, originality checks, number-to-words, naming ideas and the small jobs that surround real writing.',
    category: 'Software Engineering', date: '2026-12-28', tags: ['Text Tools', 'MeridianParagon', 'Writing', 'Productivity', 'No Sign-Up Tools'],
    readTime: 12, author: 'AlgorithmHorizon Editorial Team', authorInitials: 'AH', image: '/images/text-tools-for-writers-and-creators.jpg', popular: 90,
    tools: [
      { name: 'Morse Code Translator', url: 'https://meridianparagon.com/morse-code-translator', blurb: 'Translate text to Morse code and back.' },
      { name: 'Fancy Font Generator', url: 'https://meridianparagon.com/fancy-font-generator', blurb: 'Turn plain text into decorative Unicode styles.' },
      { name: 'Hashtag Generator', url: 'https://meridianparagon.com/hashtag-generator', blurb: 'Generate hashtag ideas from your keywords.' },
      { name: 'Username Generator', url: 'https://meridianparagon.com/username-generator', blurb: 'Brainstorm usernames when the obvious ones are taken.' },
      { name: 'Slogan Generator', url: 'https://meridianparagon.com/slogan-generator', blurb: 'Draft slogan ideas for a product or project.' },
    ],
  },
  {
    slug: 'video-and-audio-tools-in-the-browser', title: 'Video and Audio Tools in the Browser: Trim, Convert and Clean Up Media Without Installing an Editor',
    description: 'Trim, convert and clean up video and audio with MeridianParagon browser tools — codecs, keyframes, GIF trade-offs and honest limits explained.',
    category: 'Web Development', date: '2026-12-28', tags: ['Video Tools', 'Audio Tools', 'MeridianParagon', 'Browser Tools', 'Free Online Tools'],
    readTime: 12, author: 'AlgorithmHorizon Editorial Team', authorInitials: 'AH', image: '/images/video-and-audio-tools-in-the-browser.jpg', popular: 94,
    tools: [
      { name: 'Video Splitter', url: 'https://meridianparagon.com/video-splitter', blurb: 'Split a video into separate clips.' },
      { name: 'Video Merger', url: 'https://meridianparagon.com/video-merger', blurb: 'Join several clips into one video.' },
      { name: 'Audio Joiner', url: 'https://meridianparagon.com/audio-joiner', blurb: 'Combine audio files into a single track.' },
      { name: 'Audio Compressor', url: 'https://meridianparagon.com/audio-compressor', blurb: 'Shrink audio file size for sharing.' },
      { name: 'Mute Video', url: 'https://meridianparagon.com/mute-video', blurb: 'Remove the audio track from a video.' },
    ],
  },
  {
    slug: 'developer-tools-in-the-browser', title: 'Developer Tools in the Browser: Generators, Formatters and Converters That Save Real Time',
    description: 'How MeridianParagon developer tools — CSS generators, favicon and SVG utilities, slug builders — remove the small frictions that slow web work down.',
    category: 'Programming', date: '2026-12-28', tags: ['Developer Tools', 'MeridianParagon', 'CSS', 'Web Development', 'Productivity'],
    readTime: 12, author: 'AlgorithmHorizon Editorial Team', authorInitials: 'AH', image: '/images/developer-tools-in-the-browser.jpg', popular: 91,
    tools: [
      { name: 'Box Shadow Generator', url: 'https://meridianparagon.com/box-shadow-generator', blurb: 'Design CSS box shadows visually and copy the code.' },
      { name: 'Gradient Maker', url: 'https://meridianparagon.com/gradient-maker', blurb: 'Build CSS gradients with live preview.' },
      { name: 'Favicon Generator', url: 'https://meridianparagon.com/favicon-generator', blurb: 'Generate favicons for your site in every size.' },
      { name: 'SVG Optimizer', url: 'https://meridianparagon.com/svg-optimizer', blurb: 'Shrink SVG files without changing how they look.' },
      { name: 'Slug Generator', url: 'https://meridianparagon.com/slug-generator', blurb: 'Turn titles into clean, URL-safe slugs.' },
    ],
  },
  {
    slug: 'pdf-tools-without-installing-software', title: 'PDF Tools Without Installing Software: Merge, Split, Sign and Convert PDFs in Your Browser',
    description: 'Merge, split, sign, OCR and convert PDFs with MeridianParagon PDF tools in the browser — how the format works and where quality is won or lost.',
    category: 'Software Engineering', date: '2026-12-28', tags: ['PDF Tools', 'MeridianParagon', 'Documents', 'OCR', 'Productivity'],
    readTime: 12, author: 'AlgorithmHorizon Editorial Team', authorInitials: 'AH', image: '/images/pdf-tools-without-installing-software.jpg', popular: 95,
    tools: [
      { name: 'Split PDF', url: 'https://meridianparagon.com/split-pdf', blurb: 'Split a PDF into separate documents or page ranges.' },
      { name: 'Rotate PDF', url: 'https://meridianparagon.com/rotate-pdf', blurb: 'Fix sideways pages in seconds.' },
      { name: 'Sign PDF', url: 'https://meridianparagon.com/sign-pdf', blurb: 'Add your signature to a PDF in the browser.' },
      { name: 'Image to PDF', url: 'https://meridianparagon.com/image-to-pdf', blurb: 'Turn images into a clean PDF document.' },
      { name: 'Add Page Numbers to PDF', url: 'https://meridianparagon.com/add-page-numbers-to-pdf', blurb: 'Stamp page numbers onto every page.' },
    ],
  },
  {
    slug: 'why-no-sign-up-browser-tools-matter', title: 'Why No Sign-Up Browser Tools Matter: Privacy, Speed and the End of Install-and-Register Software',
    description: 'No sign-up tools like MeridianParagon cut account fatigue and data exposure. Client-side processing, honest trade-offs and a privacy checklist.',
    category: 'Cybersecurity', date: '2026-12-28', tags: ['Privacy', 'MeridianParagon', 'Browser Tools', 'Security', 'No Sign-Up'],
    readTime: 12, author: 'AlgorithmHorizon Editorial Team', authorInitials: 'AH', image: '/images/why-no-sign-up-browser-tools-matter.jpg', popular: 93,
    tools: [
      { name: 'Chmod Calculator', url: 'https://meridianparagon.com/chmod-calculator', blurb: 'Work out Unix file permissions without guessing.' },
      { name: 'CIDR Calculator', url: 'https://meridianparagon.com/cidr-calculator', blurb: 'Calculate CIDR ranges and host counts.' },
      { name: 'Subnet Calculator', url: 'https://meridianparagon.com/subnet-calculator', blurb: 'Plan subnets and check network boundaries.' },
      { name: 'MIME Type Lookup', url: 'https://meridianparagon.com/mime-type-lookup', blurb: 'Find the right MIME type for any file extension.' },
      { name: 'Domain Age Checker', url: 'https://meridianparagon.com/domain-age-checker', blurb: 'Check how old a domain really is.' },
    ],
  },
  {
    slug: 'meridianparagon-free-online-tools-explained', title: 'MeridianParagon Explained: How Free Online Tools in Your Browser Actually Work',
    description: 'MeridianParagon at meridianparagon.com hosts hundreds of free online tools — PDF, image and developer tools that run in your browser with no sign-up.',
    category: 'Web Development', date: '2026-12-28', tags: ['MeridianParagon', 'Free Online Tools', 'Browser Tools', 'PDF Tools', 'Image Tools'],
    readTime: 12, author: 'AlgorithmHorizon Editorial Team', authorInitials: 'AH', image: '/images/meridianparagon-free-online-tools-explained.jpg', featured: true, popular: 99,
    tools: [
      { name: 'Merge PDF', url: 'https://meridianparagon.com/merge-pdf', blurb: 'Combine several PDFs into one document.' },
      { name: 'Compress PDF', url: 'https://meridianparagon.com/compress-pdf', blurb: 'Shrink PDF file size for sharing and uploads.' },
      { name: 'Background Remover', url: 'https://meridianparagon.com/background-remover', blurb: 'Remove image backgrounds automatically.' },
      { name: 'QR Code Generator', url: 'https://meridianparagon.com/qr-code-generator', blurb: 'Create QR codes for links, text and more.' },
      { name: 'Image Editor', url: 'https://meridianparagon.com/image-editor', blurb: 'Edit images right in your browser.' },
    ],
  },
  {
    slug: 'how-compilers-turn-code-into-machine-instructions', title: 'How Compilers Turn Code Into Machine Instructions: Lexing, Parsing, Optimisation and Code Generation',
    description: 'From tokens and parse trees to intermediate representation, optimisation passes and register allocation: how source code becomes fast machine code.',
    category: 'Computer Science', date: '2026-12-28', tags: ['Compilers', 'Programming Languages', 'Parsing', 'Optimisation', 'CPU'],
    readTime: 12, author: 'AlgorithmHorizon Editorial Team', authorInitials: 'AH', image: '/images/how-compilers-turn-code-into-machine-instructions.jpg', popular: 94,
    tools: [
      { name: 'Code Beautifier', url: 'https://meridianparagon.com/code-beautifier', blurb: 'Format messy code so its structure is easy to read.' },
      { name: 'CSS HTML JS Formatter', url: 'https://meridianparagon.com/css-html-js-formatter', blurb: 'Pretty-print web code in the browser.' },
      { name: 'Regex Generator', url: 'https://meridianparagon.com/regex-generator', blurb: 'Build regular expressions like the ones lexers use.' },
      { name: 'String Escape / Unescape', url: 'https://meridianparagon.com/string-escape-unescape', blurb: 'Escape and unescape string literals safely.' },
      { name: 'Unicode ASCII Converter', url: 'https://meridianparagon.com/unicode-ascii-converter', blurb: 'See the character codes behind your source text.' },
    ],
  },
  {
    slug: 'how-recommendation-systems-predict-what-you-want', title: 'How Recommendation Systems Predict What You Want: Collaborative Filtering, Embeddings and Ranking',
    description: 'Signals, collaborative filtering, embeddings, candidate generation and ranking explained — plus cold start, feedback loops and honest evaluation.',
    category: 'Artificial Intelligence', date: '2026-12-28', tags: ['Recommendation Systems', 'Machine Learning', 'Embeddings', 'Ranking', 'AI'],
    readTime: 12, author: 'AlgorithmHorizon Editorial Team', authorInitials: 'AH', image: '/images/how-recommendation-systems-predict-what-you-want.jpg', popular: 98,
    tools: [
      { name: 'Standard Deviation Calculator', url: 'https://meridianparagon.com/standard-deviation-calculator', blurb: 'Measure spread in ratings and scores.' },
      { name: 'Percentage Calculator', url: 'https://meridianparagon.com/percentage-calculator', blurb: 'Work out click-through and conversion percentages.' },
      { name: 'Scientific Calculator', url: 'https://meridianparagon.com/scientific-calculator', blurb: 'Check the maths behind scoring formulas.' },
      { name: 'Ratio Calculator', url: 'https://meridianparagon.com/ratio-calculator', blurb: 'Compare engagement ratios between items.' },
      { name: 'Random Number Generator', url: 'https://meridianparagon.com/random-number-generator', blurb: 'Generate random picks for exploration experiments.' },
    ],
  },
  {
    slug: 'web-application-security-xss-csrf-and-sql-injection', title: 'Web Application Security Explained: XSS, CSRF, SQL Injection and How to Stop Them',
    description: 'How SQL injection, cross-site scripting and CSRF actually work, and the parameterised queries, encoding, tokens and headers that stop them.',
    category: 'Cybersecurity', date: '2026-12-28', tags: ['Web Security', 'XSS', 'CSRF', 'SQL Injection', 'OWASP'],
    readTime: 12, author: 'AlgorithmHorizon Editorial Team', authorInitials: 'AH', image: '/images/web-application-security-xss-csrf-and-sql-injection.jpg', popular: 96,
    tools: [
      { name: 'Htaccess Generator', url: 'https://meridianparagon.com/htaccess-generator', blurb: 'Generate server rules and security settings.' },
      { name: 'EXIF Viewer & Remover', url: 'https://meridianparagon.com/exif-viewer-remover', blurb: 'Inspect and strip hidden metadata from images.' },
      { name: 'User Agent Detector', url: 'https://meridianparagon.com/user-agent-detector', blurb: 'See what your browser reveals to every site.' },
      { name: 'What Is My IP', url: 'https://meridianparagon.com/what-is-my-ip', blurb: 'Check the IP address sites see for you.' },
      { name: 'ASN Lookup', url: 'https://meridianparagon.com/asn-lookup', blurb: 'Look up the network behind an IP address.' },
    ],
  },
  {
    slug: 'how-digital-image-compression-works', title: 'How Digital Image Compression Works: Pixels, JPEG, PNG, WebP and AVIF Explained',
    description: 'Raw pixel maths, lossy versus lossless compression, the JPEG pipeline, and how to choose between PNG, WebP and AVIF for the web.',
    category: 'Computer Science', date: '2026-12-28', tags: ['Image Compression', 'JPEG', 'WebP', 'AVIF', 'Web Performance'],
    readTime: 11, author: 'AlgorithmHorizon Editorial Team', authorInitials: 'AH', image: '/images/how-digital-image-compression-works.jpg', popular: 92,
    tools: [
      { name: 'Image Compressor', url: 'https://meridianparagon.com/image-compressor', blurb: 'Shrink image file size right in the browser.' },
      { name: 'Image Resizer', url: 'https://meridianparagon.com/image-resizer', blurb: 'Resize images to the dimensions you actually need.' },
      { name: 'JPG to WebP', url: 'https://meridianparagon.com/jpg-to-webp', blurb: 'Convert JPEG photos to the smaller WebP format.' },
      { name: 'PNG to JPG', url: 'https://meridianparagon.com/png-to-jpg', blurb: 'Turn heavy PNG files into compact JPEGs.' },
      { name: 'Image Cropper', url: 'https://meridianparagon.com/image-cropper', blurb: 'Crop images before compressing them for the web.' },
    ],
  },
  {
    slug: 'retrieval-augmented-generation-explained', title: 'Retrieval-Augmented Generation Explained: Grounding AI Answers in Real Documents',
    description: 'How chunking, embeddings, hybrid search and reranking ground AI answers in real documents — and where RAG still fails.',
    category: 'Artificial Intelligence', date: '2026-12-28', tags: ['RAG', 'LLM', 'Embeddings', 'Vector Search', 'AI'],
    readTime: 12, author: 'AlgorithmHorizon Editorial Team', authorInitials: 'AH', image: '/images/retrieval-augmented-generation-explained.jpg', popular: 99,
    tools: [
      { name: 'Word Counter', url: 'https://meridianparagon.com/word-counter', blurb: 'Count words and characters when sizing document chunks.' },
      { name: 'Reading Time Calculator', url: 'https://meridianparagon.com/reading-time-calculator', blurb: 'Estimate how long a document takes to read.' },
      { name: 'Remove Duplicate Lines', url: 'https://meridianparagon.com/remove-duplicate-lines', blurb: 'Clean duplicated lines before indexing your documents.' },
      { name: 'Whitespace Cleaner', url: 'https://meridianparagon.com/whitespace-cleaner', blurb: 'Normalize messy whitespace in source text.' },
      { name: 'Case Converter', url: 'https://meridianparagon.com/case-converter', blurb: 'Convert text case for consistent preprocessing.' },
    ],
  },
  {
    slug: 'how-search-engines-index-the-web', title: 'How Search Engines Index the Web: Crawling, Inverted Indexes and Ranking',
    description: 'Crawling, rendering, inverted indexes and ranking signals explained: how search engines turn the web into instant answers.',
    category: 'Web Development', date: '2026-12-28', tags: ['Search Engines', 'SEO', 'Crawling', 'Indexing', 'Ranking'],
    readTime: 12, author: 'AlgorithmHorizon Editorial Team', authorInitials: 'AH', image: '/images/how-search-engines-index-the-web.jpg', popular: 97,
    tools: [
      { name: 'Meta Tag Generator', url: 'https://meridianparagon.com/meta-tag-generator', blurb: 'Generate the meta tags search engines read first.' },
      { name: 'Open Graph Preview', url: 'https://meridianparagon.com/open-graph-preview', blurb: 'Preview how your page appears when shared.' },
      { name: 'Robots.txt & Sitemap Generator', url: 'https://meridianparagon.com/robots-txt-sitemap-generator', blurb: 'Create robots.txt and sitemap files for crawlers.' },
      { name: 'SERP Preview', url: 'https://meridianparagon.com/serp-preview', blurb: 'See how your title and description look in results.' },
      { name: 'Keyword Density Checker', url: 'https://meridianparagon.com/keyword-density-checker', blurb: 'Check keyword usage across a page of text.' },
    ],
  },
  {
    slug: 'sql-vs-nosql-choosing-a-database', title: 'SQL vs NoSQL: How to Choose a Database Without Regretting It Later',
    description: 'Relational, document, key-value, wide-column and graph databases compared on consistency, scaling and query patterns.',
    category: 'Data & Databases', date: '2026-12-28', tags: ['SQL', 'NoSQL', 'Databases', 'ACID', 'System Design'],
    readTime: 12, author: 'AlgorithmHorizon Editorial Team', authorInitials: 'AH', image: '/images/sql-vs-nosql-choosing-a-database.jpg', popular: 95,
    tools: [
      { name: 'CSV to Excel', url: 'https://meridianparagon.com/csv-to-excel', blurb: 'Turn exported CSV data into a spreadsheet.' },
      { name: 'JSON to YAML', url: 'https://meridianparagon.com/json-to-yaml', blurb: 'Convert JSON documents into YAML.' },
      { name: 'JSON to XML', url: 'https://meridianparagon.com/json-to-xml', blurb: 'Convert JSON data into XML form.' },
      { name: 'XML Formatter', url: 'https://meridianparagon.com/xml-formatter', blurb: 'Format and inspect XML documents.' },
      { name: 'JSON to Code', url: 'https://meridianparagon.com/json-to-code', blurb: 'Generate code models from example JSON.' },
    ],
  },
  {
    slug: 'how-caching-works-from-cpu-to-cdn', title: 'How Caching Works: From CPU Caches to CDNs and the Hard Problem of Staleness',
    description: 'Cache hierarchy, eviction, HTTP headers, Redis and CDNs explained, with the invalidation trade-offs that make caching hard.',
    category: 'Systems & Networks', date: '2026-12-28', tags: ['Caching', 'CDN', 'Performance', 'Redis', 'HTTP'],
    readTime: 12, author: 'AlgorithmHorizon Editorial Team', authorInitials: 'AH', image: '/images/how-caching-works-from-cpu-to-cdn.jpg', popular: 93,
    tools: [
      { name: 'Website Status Checker', url: 'https://meridianparagon.com/website-status-checker', blurb: 'Check whether a website is up and responding.' },
      { name: 'Speed Test', url: 'https://meridianparagon.com/speed-test', blurb: 'Measure your connection speed in the browser.' },
      { name: 'Ping & Port Checker', url: 'https://meridianparagon.com/ping-port-checker', blurb: 'Test reachability and open ports on a host.' },
      { name: 'Redirect & Header Checker', url: 'https://meridianparagon.com/redirect-header-checker', blurb: 'Inspect redirects and HTTP response headers.' },
      { name: 'Broken Link Checker', url: 'https://meridianparagon.com/broken-link-checker', blurb: 'Find broken links before your visitors do.' },
    ],
  },
  {
    slug: 'how-large-language-models-work', title: 'How Large Language Models Work: Tokens, Transformers and the Limits of Prediction',
    description: 'How tokens, embeddings, attention and training turn next-token prediction into fluent text — and why hallucination is built in.',
    category: 'Artificial Intelligence', date: '2026-12-27', tags: ['LLM', 'Transformers', 'Machine Learning', 'NLP', 'Deep Learning'],
    readTime: 13, author: 'AlgorithmHorizon Editorial Team', authorInitials: 'AH', image: '/images/how-large-language-models-work.jpg', featured: true, popular: 100,
    tools: [
      { name: 'Text Summarizer', url: 'https://meridianparagon.com/text-summarizer', blurb: 'Condense a long article and compare what the summary keeps and drops.' },
      { name: 'Paraphrasing Tool', url: 'https://meridianparagon.com/paraphrasing-tool', blurb: 'Rewrite a passage and see how wording changes while meaning survives.' },
      { name: 'Grammar Checker', url: 'https://meridianparagon.com/grammar-checker', blurb: 'Check English grammar and clarity in your own writing.' },
      { name: 'Image Caption Generator', url: 'https://meridianparagon.com/image-caption-generator', blurb: 'Generate a caption for an image and judge how well it describes it.' },
      { name: 'Image to Text', url: 'https://meridianparagon.com/image-to-text', blurb: 'Extract text from an image with OCR, right in the browser.' },
    ],
  },
  {
    slug: 'how-the-internet-actually-works', title: 'How the Internet Actually Works: From Your Click to a Server Across the Ocean',
    description: 'Follow one click across DNS, TCP/IP, routing, TLS, HTTP and CDNs to see how the internet really moves your data.',
    category: 'Systems & Networks', date: '2026-12-26', tags: ['Internet', 'DNS', 'TCP/IP', 'Networking', 'HTTP'],
    readTime: 10, author: 'AlgorithmHorizon Editorial Team', authorInitials: 'AH', image: '/images/how-the-internet-actually-works.jpg', popular: 98,
    tools: [
      { name: 'DNS Lookup', url: 'https://meridianparagon.com/dns-lookup', blurb: 'Look up the DNS records behind any domain name.' },
      { name: 'IP Lookup', url: 'https://meridianparagon.com/ip-lookup', blurb: 'See what an IP address reveals about location and network.' },
      { name: 'SSL Checker', url: 'https://meridianparagon.com/ssl-checker', blurb: 'Inspect a site’s TLS certificate and its expiry.' },
      { name: 'URL Parser', url: 'https://meridianparagon.com/url-parser', blurb: 'Break any URL into protocol, host, path and parameters.' },
      { name: 'HTTP Status Code Reference', url: 'https://meridianparagon.com/http-status-code-reference', blurb: 'Every HTTP status code, explained in one place.' },
    ],
  },
  {
    slug: 'passwords-hashing-and-authentication', title: 'Passwords, Hashing and Authentication: How Systems Verify You Without Knowing Your Secret',
    description: 'How salted, deliberately slow hashing, MFA and passkeys let systems verify your password without ever storing it.',
    category: 'Cybersecurity', date: '2026-12-25', tags: ['Passwords', 'Hashing', 'Authentication', 'Passkeys', 'MFA'],
    readTime: 12, author: 'AlgorithmHorizon Editorial Team', authorInitials: 'AH', image: '/images/passwords-hashing-and-authentication.jpg', popular: 96,
    tools: [
      { name: 'Password Generator', url: 'https://meridianparagon.com/password-generator', blurb: 'Create long, random passwords that resist guessing.' },
      { name: 'Password Strength Checker', url: 'https://meridianparagon.com/password-strength-checker', blurb: 'Test how strong a password really is.' },
      { name: 'Bcrypt Generator', url: 'https://meridianparagon.com/bcrypt-generator', blurb: 'Hash a value with bcrypt and see salting in action.' },
      { name: 'SHA Hash Generator', url: 'https://meridianparagon.com/sha-hash-generator', blurb: 'Generate SHA hashes and watch one character change everything.' },
      { name: 'JWT Decoder', url: 'https://meridianparagon.com/jwt-decoder', blurb: 'Decode a JSON Web Token and inspect its claims.' },
    ],
  },
  {
    slug: 'how-computers-store-information', title: 'How Computers Store Information: Bits, Bytes and Everything Built on Them',
    description: 'How bits and bytes encode text, numbers, images and sound, why floating point is inexact, and how compression and error correction work.',
    category: 'Computer Science', date: '2026-12-24', tags: ['Binary', 'Data Representation', 'Unicode', 'Floating Point', 'Compression'],
    readTime: 13, author: 'AlgorithmHorizon Editorial Team', authorInitials: 'AH', image: '/images/how-computers-store-information.jpg', popular: 94,
    tools: [
      { name: 'Binary / Hex / Text Converter', url: 'https://meridianparagon.com/binary-hex-text-converter', blurb: 'Convert between binary, hexadecimal and plain text.' },
      { name: 'Number Base Converter', url: 'https://meridianparagon.com/number-base-converter', blurb: 'Move numbers between binary, octal, decimal and hex.' },
      { name: 'Text to Binary Converter', url: 'https://meridianparagon.com/text-to-binary-converter', blurb: 'See exactly how your text looks as bits.' },
      { name: 'Base64 Encoder', url: 'https://meridianparagon.com/base64-encoder', blurb: 'Encode data as Base64 and decode it back.' },
      { name: 'HTML Entity Encoder', url: 'https://meridianparagon.com/html-entity-encoder', blurb: 'Encode characters as HTML entities safely.' },
    ],
  },
  {
    slug: 'how-databases-index-data', title: 'How Databases Index Data: B-Trees, Hash Indexes and Why Queries Get Fast',
    description: 'B-trees, composite and covering indexes explained from pages up: why queries get fast, what writes pay, and when planners say no.',
    category: 'Data & Databases', date: '2026-12-23', tags: ['Databases', 'Indexing', 'B-Trees', 'SQL', 'Performance'],
    readTime: 10, author: 'AlgorithmHorizon Editorial Team', authorInitials: 'AH', image: '/images/how-databases-index-data.jpg', popular: 92,
    tools: [
      { name: 'SQL Formatter', url: 'https://meridianparagon.com/sql-formatter', blurb: 'Format messy SQL into readable queries.' },
      { name: 'Excel to CSV', url: 'https://meridianparagon.com/excel-to-csv', blurb: 'Convert a spreadsheet into clean CSV data.' },
      { name: 'JSON Validator', url: 'https://meridianparagon.com/json-validator', blurb: 'Validate JSON structure before it reaches your database.' },
      { name: 'JSONPath Tester', url: 'https://meridianparagon.com/jsonpath-tester', blurb: 'Test JSONPath expressions against real documents.' },
      { name: 'JSON Diff', url: 'https://meridianparagon.com/json-diff', blurb: 'Compare two JSON documents and spot every change.' },
    ],
  },
  {
    slug: 'api-design-rest-graphql-and-grpc', title: 'API Design Compared: REST, GraphQL and gRPC, and How to Choose Between Them',
    description: 'REST, GraphQL and gRPC compared on contracts, versioning, errors and caching, with a practical guide to choosing between them.',
    category: 'Programming', date: '2026-12-22', tags: ['APIs', 'REST', 'GraphQL', 'gRPC', 'System Design'],
    readTime: 10, author: 'AlgorithmHorizon Editorial Team', authorInitials: 'AH', image: '/images/api-design-rest-graphql-and-grpc.jpg', popular: 90,
    tools: [
      { name: 'API Tester', url: 'https://meridianparagon.com/api-tester', blurb: 'Send requests to an API and inspect the responses.' },
      { name: 'JSON Schema Generator', url: 'https://meridianparagon.com/json-schema-generator', blurb: 'Generate a JSON Schema from example data.' },
      { name: 'JSON to TypeScript', url: 'https://meridianparagon.com/json-to-typescript', blurb: 'Turn JSON into TypeScript interfaces instantly.' },
      { name: 'cURL to Code Converter', url: 'https://meridianparagon.com/curl-to-code-converter', blurb: 'Convert a cURL command into code in your language.' },
      { name: 'GraphQL Formatter', url: 'https://meridianparagon.com/graphql-formatter', blurb: 'Format and tidy GraphQL queries and schemas.' },
    ],
  },
  {
    slug: 'how-browsers-render-a-web-page', title: 'How Browsers Render a Web Page: Parsing, Layout, Paint and the Critical Path',
    description: 'DOM, CSSOM, layout, paint and compositing explained, with the practical rules that keep web pages fast and animations smooth.',
    category: 'Web Development', date: '2026-12-21', tags: ['Browsers', 'Rendering', 'Web Performance', 'CSS', 'JavaScript'],
    readTime: 10, author: 'AlgorithmHorizon Editorial Team', authorInitials: 'AH', image: '/images/how-browsers-render-a-web-page.jpg', popular: 88,
    tools: [
      { name: 'CSS Minifier', url: 'https://meridianparagon.com/css-minifier', blurb: 'Shrink CSS files for faster page loads.' },
      { name: 'HTML Minifier', url: 'https://meridianparagon.com/html-minifier', blurb: 'Minify HTML without breaking your markup.' },
      { name: 'JavaScript Minifier', url: 'https://meridianparagon.com/javascript-minifier', blurb: 'Compress JavaScript for production delivery.' },
      { name: 'CSS Grid & Flexbox Generator', url: 'https://meridianparagon.com/css-grid-flexbox-generator', blurb: 'Build grid and flexbox layouts visually.' },
      { name: 'Color Picker', url: 'https://meridianparagon.com/color-picker', blurb: 'Pick colours and copy them in any format.' },
    ],
  },
  {
    slug: 'big-o-notation-explained', title: 'Big O Notation Explained: How to Measure Whether Code Will Scale',
    description: 'Growth rates, time and space complexity, best, average and worst cases, amortised analysis, and how to measure whether your code will scale.',
    category: 'Computer Science', date: '2026-12-20', tags: ['Algorithms', 'Big O', 'Performance', 'Complexity', 'Programming'],
    readTime: 11, author: 'AlgorithmHorizon Editorial Team', authorInitials: 'AH', image: '/images/big-o-notation-explained.jpg', popular: 86,
    tools: [
      { name: 'Code Diff Checker', url: 'https://meridianparagon.com/code-diff-checker', blurb: 'Compare two versions of code side by side.' },
      { name: 'Regex Tester', url: 'https://meridianparagon.com/regex-tester', blurb: 'Test regular expressions against sample text.' },
      { name: 'Fake Data Generator', url: 'https://meridianparagon.com/fake-data-generator', blurb: 'Generate realistic test data at any scale.' },
      { name: 'Line Sorter', url: 'https://meridianparagon.com/line-sorter', blurb: 'Sort lines of text alphabetically or numerically.' },
      { name: 'Mean, Median & Mode Calculator', url: 'https://meridianparagon.com/average-mean-median-mode-calculator', blurb: 'Compute the statistics behind your measurements.' },
    ],
  },
  {
    slug: 'data-structures-every-programmer-should-know', title: 'The Data Structures Every Programmer Should Know, and When Each One Wins',
    description: 'Arrays, linked lists, hash tables, trees, heaps, graphs and tries compared: operation costs, trade-offs, and a practical guide to choosing.',
    category: 'Computer Science', date: '2026-12-19', tags: ['Data Structures', 'Algorithms', 'Hash Tables', 'Trees', 'Programming'],
    readTime: 13, author: 'AlgorithmHorizon Editorial Team', authorInitials: 'AH', image: '/images/data-structures-every-programmer-should-know.jpg', popular: 84,
    tools: [
      { name: 'JSON Formatter', url: 'https://meridianparagon.com/json-formatter', blurb: 'Format and inspect nested JSON structures.' },
      { name: 'CSV to JSON', url: 'https://meridianparagon.com/csv-to-json', blurb: 'Convert tabular CSV into structured JSON.' },
      { name: 'JSON to CSV', url: 'https://meridianparagon.com/json-to-csv', blurb: 'Flatten JSON back into rows and columns.' },
      { name: 'XML to JSON', url: 'https://meridianparagon.com/xml-to-json', blurb: 'Convert XML documents into JSON.' },
      { name: 'YAML to JSON', url: 'https://meridianparagon.com/yaml-to-json', blurb: 'Convert YAML configuration into JSON.' },
    ],
  },
  {
    slug: 'how-encryption-keeps-data-private', title: 'How Encryption Keeps Data Private: Symmetric Keys, Public Keys and TLS',
    description: 'Symmetric keys, public keys, TLS handshakes and end-to-end encryption explained: how mathematics keeps data private.',
    category: 'Cybersecurity', date: '2026-12-18', tags: ['Encryption', 'TLS', 'Public-Key Cryptography', 'Privacy', 'AES'],
    readTime: 12, author: 'AlgorithmHorizon Editorial Team', authorInitials: 'AH', image: '/images/how-encryption-keeps-data-private.jpg', popular: 82,
    tools: [
      { name: 'HMAC Generator', url: 'https://meridianparagon.com/hmac-generator', blurb: 'Generate HMAC signatures and verify integrity.' },
      { name: 'URL Encoder', url: 'https://meridianparagon.com/url-encoder', blurb: 'Encode URLs so special characters travel safely.' },
      { name: 'Basic Auth Header Generator', url: 'https://meridianparagon.com/basic-auth-header-generator', blurb: 'Build an HTTP Basic authentication header.' },
      { name: 'UUID Generator', url: 'https://meridianparagon.com/uuid-generator', blurb: 'Generate universally unique identifiers.' },
      { name: 'Base64 Image Decoder', url: 'https://meridianparagon.com/base64-image-decoder', blurb: 'Decode a Base64 string back into an image.' },
    ],
  },
  {
    slug: 'how-operating-systems-schedule-processes', title: 'How Operating Systems Schedule Processes: The Illusion of Doing Everything at Once',
    description: 'Processes, context switches, scheduling algorithms, priorities and multicore load balancing: how operating systems share one CPU fairly.',
    category: 'Systems & Networks', date: '2026-12-17', tags: ['Operating Systems', 'Scheduling', 'Processes', 'CPU', 'Concurrency'],
    readTime: 10, author: 'AlgorithmHorizon Editorial Team', authorInitials: 'AH', image: '/images/how-operating-systems-schedule-processes.jpg', popular: 80,
    tools: [
      { name: 'Cron Expression Generator', url: 'https://meridianparagon.com/cron-expression-generator', blurb: 'Build cron schedules for timed jobs.' },
      { name: 'Cron Expression Explainer', url: 'https://meridianparagon.com/cron-expression-explainer', blurb: 'Translate a cron expression into plain English.' },
      { name: 'Unix Timestamp Converter', url: 'https://meridianparagon.com/unix-timestamp-converter', blurb: 'Convert Unix timestamps to readable dates.' },
      { name: 'Focus Timer', url: 'https://meridianparagon.com/focus-timer', blurb: 'A timer for focused work sessions.' },
      { name: 'Keyboard Tester', url: 'https://meridianparagon.com/keyboard-tester', blurb: 'Test every key on your keyboard in the browser.' },
    ],
  },
  {
    slug: 'git-internals-how-version-control-works', title: 'Git Internals: Blobs, Trees, Commits and How Version Control Really Works',
    description: 'Blobs, trees, commits and branches as pointers: the simple object model that explains how Git really works.',
    category: 'Software Engineering', date: '2026-12-16', tags: ['Git', 'Version Control', 'Software Engineering', 'Developer Tools'],
    readTime: 12, author: 'AlgorithmHorizon Editorial Team', authorInitials: 'AH', image: '/images/git-internals-how-version-control-works.jpg', popular: 78,
    tools: [
      { name: '.gitignore Generator', url: 'https://meridianparagon.com/gitignore-generator', blurb: 'Generate a .gitignore for your stack.' },
      { name: 'Text Diff', url: 'https://meridianparagon.com/text-diff', blurb: 'Compare two blocks of text line by line.' },
      { name: 'Markdown Editor', url: 'https://meridianparagon.com/markdown-editor', blurb: 'Write Markdown with a live preview.' },
      { name: 'HTML to Markdown Converter', url: 'https://meridianparagon.com/html-markdown-converter', blurb: 'Convert HTML into clean Markdown.' },
      { name: 'Find and Replace', url: 'https://meridianparagon.com/find-and-replace', blurb: 'Find and replace text across a document.' },
    ],
  },
];

export function getPost(slug: string) {
  return posts.find((post) => post.slug === slug);
}

export function getRelatedPosts(current: Post, limit = 3) {
  return posts
    .filter((post) => post.slug !== current.slug)
    .sort((a, b) => Number(b.category === current.category) - Number(a.category === current.category) || b.popular - a.popular)
    .slice(0, limit);
}
