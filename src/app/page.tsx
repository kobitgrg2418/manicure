import { existsSync } from "node:fs";
import { join } from "node:path";
import HomePage from "@/components/home-page";

const publicImages = join(process.cwd(), "public", "images");
const heroMedia = {
  desktopWebm: existsSync(join(publicImages, "hero-desktop.webm")),
  desktopMp4: existsSync(join(publicImages, "hero-desktop.mp4")),
  mobileWebm: existsSync(join(publicImages, "hero-mobile.webm")),
  mobileMp4: existsSync(join(publicImages, "hero-mobile.mp4")),
};

export default function Home() {
  return <HomePage heroMedia={heroMedia} />;
}
