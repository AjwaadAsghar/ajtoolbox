import { ogSize, renderOg } from "@/lib/og";

export const alt = "AJ Toolbox: your academy's own LMS";
export const size = ogSize;
export const contentType = "image/png";

export default function OpengraphImage() {
  return renderOg({
    eyebrow: "ajtoolbox.com",
    title: "Your academy's own LMS.",
    subtitle: "Live classes, recordings, tests, fees and parents, under your own name and domain.",
  });
}
