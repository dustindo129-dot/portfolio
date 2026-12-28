import type { Metadata, Viewport } from "next";
import { config } from "./config";
import "./snowman.css";

const title = `A Christmas surprise for ${config.recipientName}`;
const description = "A snowman is hiding something in the snow...";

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
  themeColor: "#87ceeb",
};

export default function SnowmanLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      <link
        href="https://fonts.googleapis.com/css2?family=Fredoka:wght@400;500;600;700&family=Mountains+of+Christmas:wght@700&family=Nunito:wght@400;600;700;800&display=swap"
        rel="stylesheet"
      />
      <div className="snow-root">{children}</div>
    </>
  );
}
