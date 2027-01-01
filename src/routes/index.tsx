import { createFileRoute } from "@tanstack/react-router";
import { AboutSection, FaqSection } from "#/px/components/about-faq";
import { Hero } from "#/px/components/hero";
import { ResourceList } from "#/px/components/resource";

export const Route = createFileRoute("/")({
	component: Home,
});

function Home() {
	return (
		<div className="px-wrap">
			<Hero />
			<ResourceList />
			<AboutSection />
			<FaqSection />
		</div>
	);
}
