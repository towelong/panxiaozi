import { AboutSection, FaqSection } from "@/components/about-faq";
import { Hero } from "@/components/hero";
import { ResourceList } from "@/components/resource";

export const revalidate = 60;
// export const dynamic = "force-dynamic";

export default function Home() {
  return (
    <div className="px-wrap">
      <Hero />
      <ResourceList />
      <AboutSection />
      <FaqSection />
    </div>
  );
}
