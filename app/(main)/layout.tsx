// app/layout.tsx
import { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    default: "Main Layout",
    template: "%s | Main Layout",
  },
  description: "This is the main layout for the application.",
};

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <header style={{ padding: "20px", backgroundColor: "lightblue" }}>
        <p>Header content</p>
      </header>
      {children}
      <footer style={{ padding: "20px", backgroundColor: "ghostwhite" }}>
        Footer content
      </footer>
    </>
  );
}
