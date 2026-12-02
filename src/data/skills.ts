export interface SkillCategory {
  title: string;
  category: string;
  description: string;
  skills: {
    name: string;
    level?: string;
    featured?: boolean;
    tags?: string[];
  }[];
}

export const skillCategories: SkillCategory[] = [
  {
    title: "Backend Engineering",
    category: "backend",
    description: "Architecting high-performance server-side services, micro-APIs, and enterprise business logic.",
    skills: [
      { name: "C#", featured: true, tags: ["Core Language", "Async/Await", "LINQ"] },
      { name: ".NET Core", featured: true, tags: ["Microservices", "Dependency Injection", "High Performance"] },
      { name: "ASP.NET Core / MVC", featured: true, tags: ["Web Applications", "Routing", "Middleware"] },
      { name: "Web API / RESTful Services", featured: true, tags: ["HTTP Endpoints", "JSON Contracts", "OpenAPI"] },
      { name: "ADO.NET", featured: false, tags: ["Data Access", "Fast Querying"] },
      { name: "T-SQL / Stored Procedures", featured: true, tags: ["Database Logic", "Optimization"] },
      { name: "Object-Oriented Programming (OOP)", featured: false, tags: ["Design Patterns", "SOLID"] },
    ],
  },
  {
    title: "Mobile Application Development",
    category: "mobile",
    description: "Designing and deploying enterprise-grade cross-platform and native-feeling mobile applications.",
    skills: [
      { name: ".NET MAUI", featured: true, tags: ["Next-Gen Cross-Platform", "Multi-Target"] },
      { name: "Xamarin.Forms", featured: true, tags: ["Enterprise Apps", "Shared Codebases"] },
      { name: "Xamarin.iOS", featured: true, tags: ["Native iOS APIs", "Hardware Integrations"] },
      { name: "Android Native / Studio", featured: true, tags: ["App Lifecycle", "Services", "Permissions"] },
      { name: "App Store & TestFlight Deployment", featured: false, tags: ["Certificates", "Provisioning", "Release"] },
      { name: "Google Play Console Publishing", featured: false, tags: ["Store Listing", "Release Tracks"] },
    ],
  },
  {
    title: "Desktop Development",
    category: "desktop",
    description: "Modernizing legacy desktop clients and building high-productivity Windows enterprise tools.",
    skills: [
      { name: "WPF (Windows Presentation Foundation)", featured: true, tags: ["XAML", "MVVM Pattern", "Data Binding"] },
      { name: "Windows Desktop Apps (.NET 10 / 8)", featured: true, tags: ["High DPI", "Hardware Accelerated"] },
      { name: "Legacy VB 6.0 Modernization", featured: true, tags: ["Code Migration", "Architecture Replatforming"] },
      { name: "Desktop Performance Tuning", featured: false, tags: ["Memory Profiling", "Responsive UI"] },
    ],
  },
  {
    title: "Databases & API Integration",
    category: "data",
    description: "Reliable persistent storage, schema design, JSON data pipelines, and external hardware protocols.",
    skills: [
      { name: "Microsoft SQL Server", featured: true, tags: ["Schema Design", "Query Optimization", "T-SQL"] },
      { name: "SQLite", featured: true, tags: ["Embedded Mobile DB", "Offline Caching"] },
      { name: "JSON Serialization & Streaming", featured: true, tags: ["System.Text.Json", "Newtonsoft.Json"] },
      { name: "Hardware Protocols (RedPark / QingYun)", featured: true, tags: ["Cable Communication", "Industrial Diagnostics"] },
      { name: "Third-party APIs (Spotify, Apple Music)", featured: false, tags: ["OAuth", "Streaming APIs"] },
    ],
  },
  {
    title: "Frontend Development",
    category: "frontend",
    description: "Crafting structured, responsive, and functional web interfaces that interface with .NET backends.",
    skills: [
      { name: "HTML5", featured: true, tags: ["Semantic Layouts", "Accessibility"] },
      { name: "CSS3 & Modern Layouts", featured: true, tags: ["Flexbox", "Grid", "Animations"] },
      { name: "JavaScript (ES6+)", featured: true, tags: ["DOM", "Async Fetch", "Event Handling"] },
      { name: "Bootstrap", featured: false, tags: ["Responsive UI", "Enterprise Dashboards"] },
      { name: "Modern Responsive Web UI", featured: true, tags: ["Cross-browser Compatibility"] },
    ],
  },
  {
    title: "Tools & Development Environment",
    category: "tools",
    description: "Dev tooling, version control, diagnostics, debugging, and continuous delivery workflows.",
    skills: [
      { name: "Visual Studio 2022", featured: true, tags: ["Primary IDE", "Profiling", "Debugging"] },
      { name: "Visual Studio Code", featured: true, tags: ["Fast Scripting", "Extensions"] },
      { name: "Git & GitHub", featured: true, tags: ["Branching", "Code Reviews", "CI/CD"] },
      { name: "Android Studio", featured: false, tags: ["Android SDK", "Emulators"] },
      { name: "Postman / Swagger", featured: true, tags: ["API Testing", "Contract Verification"] },
      { name: "Application Modernization & Debugging", featured: true, tags: ["Production Incident Triage"] },
    ],
  },
];
