import "./globals.css";
import { ThemeProvider } from "next-themes";

export const metadata = {
  title: "Portfolio",
  description: "Personal Portfolio",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
      <html lang="zh-HK" suppressHydrationWarning>
        <head>
          <link rel="icon" href="/favicon.png" sizes="32x32" type="image/png" />
        </head>
        <body className="transition-colors">
          <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
          >
            {children}
          </ThemeProvider>
        </body>
      </html>
  );
}