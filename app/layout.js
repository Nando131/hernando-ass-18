// app/layout.js
import "./globals.css";

export const metadata = {
  title: "Tabs & Collapse Example",
  description: "Made by Hernando - SMK 1 RPL",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
