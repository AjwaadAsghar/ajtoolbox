import { ogSize, renderOg } from "@/lib/og";

export const alt = "Chembridge LMS case study, by AJ Toolbox";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return renderOg({
    eyebrow: "Case study",
    title: "Chembridge runs on its own LMS.",
    subtitle: "Zoom classes with automatic attendance, recordings, past papers, tests, fees and a parent portal for a Cambridge chemistry academy.",
  });
}
