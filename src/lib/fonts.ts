import localFont from "next/font/local";

export const outfit = localFont({
  src: [
    { path: "../../public/fonts/outfit-light.ttf", weight: "300", style: "normal" },
    { path: "../../public/fonts/outfit-regular.ttf", weight: "400", style: "normal" },
    { path: "../../public/fonts/outfit-medium.ttf", weight: "500", style: "normal" },
    { path: "../../public/fonts/outfit-semibold.ttf", weight: "600", style: "normal" },
    { path: "../../public/fonts/outfit-bold.ttf", weight: "700", style: "normal" },
    { path: "../../public/fonts/outfit-extrabold.ttf", weight: "800", style: "normal" },
    { path: "../../public/fonts/outfit-black.ttf", weight: "900", style: "normal" },
  ],
  variable: "--font-outfit",
  display: "swap",
  preload: true,
});
