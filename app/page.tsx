import { SiteFrame } from "@/components/site-chrome";
import { BentoHome } from "@/components/bento-home";

export default function Home() {
  return (
    <SiteFrame>
      <main id="main" className="mx-auto w-full max-w-[1200px] px-4 sm:px-10">
        <BentoHome />
      </main>
    </SiteFrame>
  );
}
