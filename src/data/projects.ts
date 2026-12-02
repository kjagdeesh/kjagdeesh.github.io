export interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: "dotnet" | "mobile" | "web" | "desktop" | "ai-tools";
  categoryLabel: string;
  type: "Open Source / GitHub" | "NuGet Package";
  summary: string;
  problem: string;
  solution: string;
  keyFeatures: string[];
  technologies: string[];
  responsibilities: string[];
  githubUrl?: string;
  demoUrl?: string;
  packageUrl?: string;
  featured: boolean;
  accentColor: string; // Hex for cards and tags
  badge?: string;
  anonymizedNote?: string;
}

export const projectsList: Project[] = [
  // Logic Loop (GitHub)
  {
    id: "logic-loop",
    title: "Logic Loop",
    subtitle: "Nine Logic, Word & Number Games in One .NET MAUI App",
    category: "mobile",
    categoryLabel: ".NET MAUI & Mobile",
    type: "Open Source / GitHub",
    summary:
      "A cross-platform puzzle app that brings nine logic, word, and number games together, with 500 levels per game, daily challenges, progress tracking, achievements, and on-device saved progress.",
    problem:
      "Puzzle players often need separate apps for different game styles, each with its own progress and settings, making it harder to enjoy a varied collection of challenges in one consistent experience.",
    solution:
      "Built a unified .NET MAUI game hub for Android and iOS with nine distinct puzzle experiences, shared progress tracking, daily challenges, customizable preferences, and local persistence.",
    keyFeatures: [
      "Nine games: Zip, Queens, Tango, Pinpoint, Crossclimb, Mini Sudoku, Patches, Wend, and Sumbreak",
      "4,500 total puzzles with 500 levels available for each game",
      "Daily challenges with challenge history and streak tracking",
      "Level progress, per-game statistics, achievements, hints, undo, and restart controls",
      "Light, dark, and automatic themes with configurable animations and haptic feedback",
      "Locally saved puzzle progress and preferences for offline-friendly play",
    ],
    technologies: [".NET MAUI", "C#", "Android", "iOS", "XAML", "Local Storage"],
    responsibilities: [
      "Designed and developed a unified cross-platform puzzle-game experience for Android and iOS",
      "Implemented game progression, daily challenge history, statistics, and achievement tracking",
      "Built customizable accessibility and experience preferences with persistent local storage",
    ],
    githubUrl: "https://github.com/kjagdeesh/LogicLoop",
    featured: true,
    accentColor: "#8B5CF6",
    badge: "Puzzle Games",
  },

  // 1. ChartNivra (GitHub / NuGet)
  {
    id: "chartnivra",
    title: "ChartNivra",
    subtitle: "Cross-Platform .NET MAUI Charting Library Powered by SkiaSharp",
    category: "dotnet",
    categoryLabel: ".NET MAUI & Libraries",
    type: "NuGet Package",
    summary:
      "A cross-platform .NET MAUI charting library that combines SkiaSharp rendering, a reusable ChartView control, and an interactive sample gallery for 2D and 3D data visualization.",
    problem:
      "MAUI developers need a flexible, native-feeling way to build expressive charts across mobile and desktop platforms without maintaining separate rendering implementations.",
    solution:
      "Built a unified charting library with shared models and SkiaSharp rendering, then paired it with a MAUI ChartView and gallery that demonstrates chart configurations and real-time examples.",
    keyFeatures: [
      "23 chart types spanning Cartesian, circular, statistical, financial, gauge, conversion, and 3D visualizations",
      "SkiaSharp-powered shared rendering layer hosted in a reusable .NET MAUI ChartView",
      "Interactive gallery with real-time data, annotations, multiple series, themes, and code examples",
      "Large-data utilities including LTTB decimation, streaming ring buffers, and numeric axis calculations",
      "Published NuGet package for .NET 10, Android, iOS, Mac Catalyst, and Windows targets",
    ],
    technologies: [".NET MAUI", "C#", ".NET 10", "SkiaSharp", "XAML", "NuGet"],
    responsibilities: [
      "Designed the chart models, series abstractions, and cross-platform rendering architecture",
      "Implemented the SkiaSharp rendering layer and MAUI ChartView control",
      "Built the interactive gallery, package-consumer smoke tests, and developer documentation",
    ],
    githubUrl: "https://github.com/kjagdeesh/ChartNivra",
    packageUrl: "https://www.nuget.org/packages/ChartNivra/1.0.0",
    featured: true,
    accentColor: "#00C096",
    badge: "NuGet Package · v1.0.0",
  },

  // 1. Sim SMS Gateway (GitHub)
  {
    id: "sim-sms-gateway",
    title: "Sim SMS Gateway",
    subtitle: "Turn Android SIM into a Local REST-Driven SMS Server",
    category: "mobile",
    categoryLabel: "Mobile & Backend",
    type: "Open Source / GitHub",
    summary:
      "A developer utility and local server that exposes an Android device's physical SIM card as a RESTful SMS gateway. Enables programmatic sending, receiving, and web-based dashboard tracking without third-party SMS API fees.",
    problem:
      "Sending transactional and test SMS in development or small business environments often relies on expensive SMS provider subscriptions, requiring complex external cloud credentials for simple local workflows.",
    solution:
      "Engineered an Android application hosting a local HTTP server that accepts REST requests, dispatches SMS via device hardware SIM, writes to SQLite, and provides a real-time web dashboard accessible over Wi-Fi.",
    keyFeatures: [
      "RESTful API endpoints for sending and querying SMS history",
      "Embedded lightweight HTTP server running directly on Android OS",
      "Persistent SQLite storage for all dispatched and incoming messages",
      "Browser dashboard for live SMS log inspection and test dispatches",
      "Bulk SMS queueing with delivery status tracking",
    ],
    technologies: ["Android", "Java/Kotlin", "REST API", "SQLite", "HTTP Server", "JSON"],
    responsibilities: [
      "Designed full system architecture bridging Android TelephonyManager with local HTTP listener",
      "Implemented asynchronous SQLite persistence layer for incoming and outgoing SMS buffers",
      "Built browser-based diagnostic web interface served directly from the mobile device",
    ],
    githubUrl: "https://github.com/kjagdeesh/Sim-SMS-Gateway",
    featured: true,
    accentColor: "#38BDF8",
    badge: "Open Source",
  },

  // 2. PrivacyLens (GitHub)
  {
    id: "privacylens",
    title: "PrivacyLens",
    subtitle: "Cross-Platform Android Permission & Security Auditor",
    category: "mobile",
    categoryLabel: ".NET MAUI & Mobile",
    type: "Open Source / GitHub",
    summary:
      "An Android security and privacy inspector built with .NET MAUI. Scans installed applications, reveals dangerous permissions, and evaluates potential security risks with 100% on-device SQLite caching.",
    problem:
      "Users and quality assurance testers lack granular, transparent visibility into which installed applications possess high-risk permissions such as background microphone, camera, or SMS access.",
    solution:
      "Developed a modern .NET MAUI mobile audit tool that queries package managers, computes permission threat levels, and provides an intuitive categorized UI with offline privacy scoring.",
    keyFeatures: [
      "Granular inspection of normal, dangerous, and signature-level permissions",
      "High-risk permission tagging (Location, Camera, Microphone, Storage)",
      "Zero-cloud offline architecture: 100% on-device SQLite analysis",
      "Interactive search, filtering by permission type, and app breakdown",
      "Clean Material-influenced dark theme optimized for handheld efficiency",
    ],
    technologies: [".NET MAUI", "C#", "Android SDK", "SQLite", "XAML", "MVVM"],
    responsibilities: [
      "Architected cross-platform .NET MAUI interface utilizing MVVM design pattern",
      "Constructed native Android platform binding to query PackageManager for manifest permissions",
      "Implemented fast SQLite caching mechanism to accelerate repeated app catalog lookups",
    ],
    githubUrl: "https://github.com/kjagdeesh/PrivacyLens",
    featured: true,
    accentColor: "#22D3EE",
    badge: "Featured App",
  },

  // 3. AIPneumoScan (GitHub)
  {
    id: "aipneumoscan",
    title: "AIPneumoScan",
    subtitle: "On-Device ONNX AI Pneumonia Screening Prototype",
    category: "ai-tools",
    categoryLabel: "AI & .NET MAUI",
    type: "Open Source / GitHub",
    summary:
      "An experimental cross-platform medical imaging research app built with .NET MAUI. Integrates an optimized ONNX machine learning model for chest X-ray image classification with real-time inference.",
    problem:
      "Deploying deep learning computer vision models on mobile edge devices often introduces complex multi-megabyte dependencies, platform incompatibilities, and slow inference latency.",
    solution:
      "Integrated Microsoft ONNX Runtime within a clean .NET MAUI client, allowing instant on-device tensor evaluation of grayscale chest X-rays without transmitting sensitive patient data to the cloud.",
    keyFeatures: [
      "Embedded ONNX computer vision model inference with zero cloud round-trips",
      "Local image preprocessing: normalization, resizing, and float tensor generation",
      "Confidence percentage scoring and classification outcome visualizer",
      "Strict research & experimental positioning with diagnostic disclaimer",
      "Cross-platform support targeting Android and desktop platforms",
    ],
    technologies: [".NET MAUI", "C#", "ONNX Runtime", "Computer Vision", "XAML", "Cross-Platform"],
    responsibilities: [
      "Embedded Microsoft.ML.OnnxRuntime into .NET MAUI mobile pipeline",
      "Implemented bitmap tensor transformations conforming to standard convolutional neural net inputs",
      "Constructed responsive UI with interactive classification metric gauges",
    ],
    githubUrl: "https://github.com/kjagdeesh/AIPneumoScan",
    featured: true,
    accentColor: "#818CF8",
    badge: "AI Research",
  },

  // 4. JStitch (GitHub)
  {
    id: "jstitch",
    title: "JStitch",
    subtitle: "Advanced JSON Visualizer, Schema Inspector & C# Model Generator",
    category: "ai-tools",
    categoryLabel: "Developer Tools",
    type: "Open Source / GitHub",
    summary:
      "A developer productivity tool crafted for inspecting, formatting, and navigating complex JSON payloads. Generates clean C# POCO classes and provides tree, tabular, and structural graph views.",
    problem:
      "Software engineers working with nested microservice payloads frequently struggle to quickly parse multi-megabyte JSON responses and manually author boilerplate C# domain models.",
    solution:
      "Built a high-performance desktop/web inspection utility featuring instant syntax validation, structural node hierarchy, dynamic schema analysis, and automatic C# model generation.",
    keyFeatures: [
      "Interactive collapsible JSON tree view and schema visualizer",
      "Tabular data view for arrays of uniform JSON records",
      "Instant 1-click C# POCO class generator with nullable typing support",
      "Payload size analytics, key-depth metrics, and duplicate key detection",
      "High-speed parsing resilient to large multi-MB payloads",
    ],
    technologies: ["C#", ".NET", "WPF / Web", "System.Text.Json", "AST Parsing", "C# Codegen"],
    responsibilities: [
      "Implemented resilient JSON token stream parsing using modern System.Text.Json",
      "Developed recursive type deduction engine converting raw JSON fields into strongly-typed C# models",
      "Designed clean, keyboard-accessible inspection UI with instant copy-to-clipboard functionality",
    ],
    githubUrl: "https://github.com/kjagdeesh/JStitch",
    featured: false,
    accentColor: "#A78BFA",
    badge: "Dev Tool",
  },

  // 5. TasklyDev (GitHub)
  {
    id: "tasklydev",
    title: "TasklyDev",
    subtitle: "Modern High-Performance Windows Developer Cockpit in .NET 10 & WPF",
    category: "desktop",
    categoryLabel: ".NET & Desktop",
    type: "Open Source / GitHub",
    summary:
      "A lightweight, blazingly fast Windows developer cockpit built with C#, modern WPF, and .NET 10. Centralizes developer workflows, local server process management, and snippet organization.",
    problem:
      "Developers constantly switch between heavy IDEs, terminal instances, note apps, and process monitors, creating context-switching fatigue and RAM overhead.",
    solution:
      "Engineered a dedicated desktop hub leveraging modern WPF hardware acceleration, clean MVVM architecture, and ultra-fast startup times in cutting-edge .NET.",
    keyFeatures: [
      "Modern Windows Presentation Foundation (WPF) with fluent styling",
      "Built on .NET 10 showcasing modern C# language features and AOT capabilities",
      "Task tracking, developer notes, and reusable snippet repository",
      "Local service quick-toggles and system tray integration",
      "Zero lag, instant startup, and tiny memory footprint",
    ],
    technologies: ["C#", ".NET 10", "WPF", "XAML", "MVVM", "Windows API"],
    responsibilities: [
      "Architected clean MVVM pattern separating business logic from modern XAML controls",
      "Utilized latest .NET 10 runtime optimizations for sub-second application launch",
      "Implemented local encrypted file persistence for developer settings and snippets",
    ],
    githubUrl: "https://github.com/kjagdeesh/TasklyDev",
    featured: false,
    accentColor: "#38BDF8",
    badge: "Cutting-Edge .NET",
  },

  // 6. EmailStudio (GitHub)
  {
    id: "emailstudio",
    title: "EmailStudio",
    subtitle: "Enterprise Email Template Generator & Delivery Testing Hub",
    category: "dotnet",
    categoryLabel: ".NET & Web",
    type: "Open Source / GitHub",
    summary:
      "A specialized email authoring and testing environment built in C# and .NET. Enables developers to preview responsive HTML emails across clients, inspect inline CSS, and test SMTP relays.",
    problem:
      "Authoring transactional emails that render reliably across Outlook, Gmail, and Apple Mail is notoriously error-prone, requiring painful test dispatches and CSS inlining tools.",
    solution:
      "Created EmailStudio to provide instant side-by-side HTML/text rendering, automated CSS inlining, variable placeholder substitution, and integrated SMTP dispatch testing.",
    keyFeatures: [
      "Live preview pane simulating desktop and mobile email viewports",
      "Automated CSS inliner ensuring maximum email client compatibility",
      "Variable placeholder binding with sample JSON mock data",
      "SMTP connection diagnostic tool with TLS handshake verification",
      "Template export to reusable C# Razor or raw HTML markup",
    ],
    technologies: ["C#", ".NET Core", "ASP.NET", "HTML/CSS", "SMTP", "JSON"],
    responsibilities: [
      "Engineered template rendering pipeline with dynamic placeholder token replacement",
      "Built SMTP client module with comprehensive connection logging and error diagnostics",
      "Designed responsive visual split-view interface for instant preview feedback",
    ],
    githubUrl: "https://github.com/kjagdeesh/EmailStudio",
    featured: false,
    accentColor: "#34D399",
    badge: "Productivity",
  },

];
