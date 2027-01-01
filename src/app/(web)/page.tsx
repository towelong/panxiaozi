import { AboutSection, FaqSection } from "@/components/about-faq";
import { Hero } from "@/components/hero";
import { ResourceList } from "@/components/resource";

export const revalidate = 60;
// export const dynamic = "force-dynamic";

export default function Home() {
  return (
    <>
      <Hero />
      <div className="px-wrap">
        <ResourceList />
        <AboutSection />
        <FaqSection />
      </div>
    </>
  );
}
