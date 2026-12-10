import "./globals.css";
import ClientShell from "../components/ClientShell";

export const metadata = {
  title: "Mr Mrs Panipuriwala & Chathouse | Authentic Street Food, Chaat & Café in Chittorgarh",
  description:
    "Chittorgarh's destination for crispy Pani Puri with 5 RO mineral waters, Royal Dahi Chaats, Jodhpur Pyaaz Kachori, artisan coffees & thick shakes. 100% Pure Veg.",
  keywords: [
    "Mr Mrs Panipuriwala",
    "Mr Mrs Panipuriwala and Chathouse",
    "Pani Puri Chittorgarh",
    "Best Chaat Chittorgarh",
    "Chathouse Chittorgarh",
    "Street Food Chittorgarh",
    "Fawwara Chowk Chittorgarh Cafe",
    "Pure Veg Restaurant Chittorgarh",
  ],
  icons: {
    icon: [
      { url: "/favicon.png", type: "image/png" },
      { url: "/logo.png", type: "image/png" },
    ],
    shortcut: "/favicon.png",
    apple: "/favicon.png",
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className="scroll-smooth overflow-x-hidden"
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@500;600;700;800&family=Manrope:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased font-sans bg-[#FDFBF7] text-[#1F1A18] overflow-x-hidden selection:bg-[#C4161C] selection:text-white">
        <noscript>
          <style>{`.reveal-item { opacity: 1 !important; transform: none !important; }`}</style>
        </noscript>
        <ClientShell>{children}</ClientShell>
      </body>
    </html>
  );
}
