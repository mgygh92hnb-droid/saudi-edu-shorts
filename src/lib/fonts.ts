import { loadFont } from "@remotion/fonts";
import { staticFile } from "remotion";

// Fonts are vendored in public/fonts (OFL) so renders never depend on the network.
const FACES: { family: string; file: string; weight?: string }[] = [
  { family: "Tajawal", file: "Tajawal-Regular.ttf", weight: "400" },
  { family: "Tajawal", file: "Tajawal-Bold.ttf", weight: "700" },
  { family: "Tajawal", file: "Tajawal-ExtraBold.ttf", weight: "800" },
  { family: "IBM Plex Sans Arabic", file: "IBMPlexSansArabic-Regular.ttf", weight: "400" },
  { family: "IBM Plex Sans Arabic", file: "IBMPlexSansArabic-Bold.ttf", weight: "700" },
  { family: "Cairo", file: "Cairo-Variable.ttf", weight: "200 1000" },
  { family: "Noto Naskh Arabic", file: "NotoNaskhArabic-Variable.ttf", weight: "400 700" },
];

let loaded: Promise<unknown> | null = null;
export const ensureFonts = () => {
  loaded ??= Promise.all(
    FACES.map((f) => loadFont({ family: f.family, url: staticFile(`fonts/${f.file}`), weight: f.weight })),
  );
  return loaded;
};
ensureFonts();
