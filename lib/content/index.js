import imagePdf from "./image-pdf";
import calculators from "./calculators";
import developerSeo from "./developer-seo";
import textDesignMedia from "./text-design-media";
import officeUtilitiesTyping from "./office-utilities-typing";
import moreImagePdf from "./more-image-pdf";
import moreCalculators from "./more-calculators";
import moreDeveloperSeo from "./more-developer-seo";
import moreTextDesignMedia from "./more-text-design-media";
import moreOfficeUtilitiesTyping from "./more-office-utilities-typing";

// Per-tool "About" text and FAQs shown on each /tools/[slug] page: { about, faq: [[question, answer], …] }
const content = { ...imagePdf, ...calculators, ...developerSeo, ...textDesignMedia, ...officeUtilitiesTyping };

// Tool-specific how-to steps, tips and extra FAQs: { steps: [...], tips: [...], faq: [[question, answer], …] }
const more = { ...moreImagePdf, ...moreCalculators, ...moreDeveloperSeo, ...moreTextDesignMedia, ...moreOfficeUtilitiesTyping };

export const getToolContent = (slug) => {
  const base = content[slug];
  const extra = more[slug];
  if (!base && !extra) return undefined;
  return {
    about: base?.about,
    steps: extra?.steps,
    tips: extra?.tips,
    guide: extra?.guide,
    faq: [...(base?.faq || []), ...(extra?.faq || [])],
  };
};
