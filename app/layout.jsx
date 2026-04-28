import "@fontsource-variable/inter";
import "./globals.css";

export const metadata = {
  title: "Deviathon 2.0 | Innovate. Build. Disrupt.",
  description:
    "A premium, futuristic landing page for Deviathon 2.0, a high-energy technology hackathon.",
  openGraph: {
    title: "Deviathon 2.0",
    description: "Innovate. Build. Disrupt.",
    type: "website"
  }
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
