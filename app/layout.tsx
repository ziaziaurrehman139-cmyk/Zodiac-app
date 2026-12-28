import "./globals.css";

export const metadata = {
  title: "Zodiac",
  description: "Your daily zodiac reflections",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
