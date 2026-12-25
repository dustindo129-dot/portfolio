import type { Metadata, Viewport } from "next";
import { config } from "./config";
import "./anna.css";

const title = `A gift for ${config.recipientName}`;
const description = "Something wrapped just for you.";

export const metadata: Metadata = {
  title,
  description,
  keywords: null,
  openGraph: { title, description },
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#2a0a12",
};

export default function AnnaLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      <link
        href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Montserrat:wght@300;400;500&family=Dancing+Script:wght@500;600;700&display=swap"
        rel="stylesheet"
      />
      <div className="anna-root">{children}</div>
    </>
  );
}
