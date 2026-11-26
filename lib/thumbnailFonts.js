// Free, open-licensed fonts for the Thumbnail Maker. Every font here is released under the
// SIL Open Font License 1.1, which allows commercial use and embedding. next/font downloads them at
// build time and serves them from Toolsivo itself, so visitors never load fonts from a third party.
// preload: false — the files are only fetched when the Thumbnail Maker is opened.
import { Anton, Bebas_Neue, Oswald, Poppins, Montserrat, Merriweather, Pacifico, Caveat, Noto_Sans_Devanagari } from "next/font/google";

export const anton = Anton({ weight: "400", subsets: ["latin"], display: "swap", preload: false });
export const bebas = Bebas_Neue({ weight: "400", subsets: ["latin"], display: "swap", preload: false });
export const oswald = Oswald({ weight: ["400", "700"], subsets: ["latin"], display: "swap", preload: false });
export const poppins = Poppins({ weight: ["500", "800"], style: ["normal", "italic"], subsets: ["latin"], display: "swap", preload: false });
export const montserrat = Montserrat({ weight: ["500", "800"], style: ["normal", "italic"], subsets: ["latin"], display: "swap", preload: false });
export const merriweather = Merriweather({ weight: ["400", "800"], style: ["normal", "italic"], subsets: ["latin"], display: "swap", preload: false });
export const pacifico = Pacifico({ weight: "400", subsets: ["latin"], display: "swap", preload: false });
export const caveat = Caveat({ weight: ["400", "700"], subsets: ["latin"], display: "swap", preload: false });
export const notoDevanagari = Noto_Sans_Devanagari({ weight: ["500", "800"], subsets: ["devanagari", "latin"], display: "swap", preload: false });
