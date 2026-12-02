import { MainLanding } from "@/components/MainLanding";
import { SeoLanding } from "@/components/SeoLanding";
import { siteVariant } from "@/lib/site";

export default function Home() {
  return siteVariant === "seo" ? <SeoLanding /> : <MainLanding />;
}
