import { faqItem } from "./documents/faqItem";
import { post } from "./documents/post";
import { priceItem } from "./documents/priceItem";
import { review } from "./documents/review";
import { service } from "./documents/service";
import { serviceArea } from "./documents/serviceArea";
import { siteSettings } from "./documents/siteSettings";
import { seo } from "./objects/seo";

export const schemaTypes = [
  seo,
  siteSettings,
  service,
  priceItem,
  serviceArea,
  review,
  faqItem,
  post,
];
