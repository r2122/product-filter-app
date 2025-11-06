import "./globals.css";

export const metadata = {
  title: "Product Explorer",
  description: "Interactive Product Filtering App by Mohan Ram",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gray-50">{children}</body>
    </html>
  );
}
