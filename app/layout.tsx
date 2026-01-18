import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { ClerkProvider } from "@clerk/nextjs";
import { Navigation } from "@/components/navigation";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ClerkProvider>
      <html lang="en">
        <ThemeProvider isDarkMode={true}>
          <body>
            <Navigation></Navigation>
            {children}
          </body>
        </ThemeProvider>
      </html>
    </ClerkProvider>
  );
}
