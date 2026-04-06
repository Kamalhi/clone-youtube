import { Poppins, Lora, Roboto } from "next/font/google";

export const fontPoppins = Poppins({
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
});

export const fontLora = Lora({
  subsets: ["latin"],
});

export const fontRoboto = Roboto({
  subsets: ["latin"],
});
