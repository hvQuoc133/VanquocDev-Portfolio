import type { Metadata } from 'next';
import { Inter, Space_Grotesk } from 'next/font/google';
import './globals.css';
import { ThemeProvider } from '@/components/theme-provider';
import { LanguageProvider } from '@/components/language-provider';

const inter = Inter({
  subsets: ['latin', 'vietnamese'],
  variable: '--font-sans',
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin', 'vietnamese'],
  variable: '--font-display',
});

export const metadata: Metadata = {
  title: 'VanquocDev - Frontend Developer',
  description: 'Portfolio of VanquocDev, a passionate Frontend Developer specializing in modern, visually stunning, and highly performant web applications.',
  keywords: ["Frontend Developer", "React", "Next.js", "Tailwind CSS", "Portfolio", "VanquocDev", "Web Development"],
  authors: [{ name: "VanquocDev" }],
  openGraph: {
    title: "VanquocDev | Frontend Developer",
    description: "Building modern, visually stunning, and highly performant web applications with cutting-edge technologies.",
    url: "https://quoc-portfolio.com", // Replace with actual URL
    siteName: "VanquocDev Portfolio",
    images: [
      {
        url: "https://picsum.photos/seed/portfolio/1200/630", // Placeholder for actual OG image
        width: 1200,
        height: 630,
        alt: "VanquocDev Portfolio",
      },
    ],
    locale: "vi_VN",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${spaceGrotesk.variable} font-sans antialiased bg-white dark:bg-[#0a0a0a] text-zinc-900 dark:text-zinc-50 transition-colors duration-300`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange
        >
          <LanguageProvider>
            {children}
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
