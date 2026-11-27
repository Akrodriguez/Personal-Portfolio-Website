import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { site } from "@/data/site";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

const siteUrl = "https://personal-portfolio-website-eta-two.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${site.name} — Software Engineer | Full-Stack, Systems & AI`,
    template: `%s | ${site.name}`,
  },
  description:
    "Portfolio of Ansh Kumar (B.Tech CSE, JIIT Noida 2023–2027). Systems-minded software engineer building full-stack products, AI-powered applications, and high-performance systems.",
  keywords: [
    "Ansh Kumar",
    "Software Engineer",
    "Full-Stack Developer",
    "JIIT Noida",
    "React",
    "TypeScript",
    "Next.js",
    "Node.js",
    "PostgreSQL",
    "CUDA",
    "OpenMP",
    "PyTorch",
    "SmartGym AI",
    "HPC-MedVision",
    "FraudLens",
  ],
  authors: [{ name: site.name, url: site.links.github }],
  creator: site.name,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: `${site.name} — Engineering Portfolio`,
    title: `${site.name} — Software Engineer | Full-Stack, Systems & AI`,
    description:
      "Systems-minded software engineer (B.Tech CSE, JIIT Noida 2023–2027) building full-stack products, AI-powered applications, and high-performance systems.",
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — Software Engineer | Full-Stack, Systems & AI`,
    description:
      "Systems-minded software engineer building full-stack products, AI-powered applications, and high-performance systems.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0a0d12" },
    { media: "(prefers-color-scheme: light)", color: "#f8fafc" },
  ],
  width: "device-width",
  initialScale: 1,
};

const themeInitScript = `
(function() {
  try {
    var stored = localStorage.getItem('theme');
    var useDark = stored ? stored === 'dark' : true;
    document.documentElement.classList.toggle('dark', useDark);
  } catch (e) {
    document.documentElement.classList.add('dark');
  }
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${jetbrainsMono.variable} dark h-full`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="relative flex min-h-full flex-col overflow-x-hidden bg-background text-foreground">
        <div
          aria-hidden="true"
          className="notebook-grid pointer-events-none fixed inset-0 -z-10 opacity-45 [mask-image:linear-gradient(to_bottom,black_10%,transparent_85%)]"
        />
        <div className="relative z-10 flex min-h-full flex-col">{children}</div>
      </body>
    </html>
  );
}
