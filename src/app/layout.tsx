import "./globals.css";

export const metadata = {
  metadataBase: new URL("https://rupamkumar.vercel.app"),
  title: "Rupam Kumar – Data & AI Engineer",
  description:
    "Personal portfolio showcasing software, data, and AI projects, experience, and leadership.",
  openGraph: {
    title: "Rupam Kumar – Data & AI Engineer",
    description: "Interactive projects in machine learning, data and full-stack development.",
    url: "/",
    type: "website",
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
