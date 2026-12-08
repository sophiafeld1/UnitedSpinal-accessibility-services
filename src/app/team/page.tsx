import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import Container from "@/components/Container";
import TeamFilter from "@/components/TeamFilter";

export const metadata: Metadata = {
  title: "Meet the Team",
  description:
    "Meet the Accessibility Services team of certified accessibility specialists, plan examiners, attorneys, architects, and code enforcement officials.",
};

export default function TeamPage() {
  return (
    <>
      <PageHeader
        title="Meet the Team"
        subtitle="Our team of certified accessibility specialists, code enforcement officials, architects, plan examiners, and attorneys are ready to help you navigate city, state, and federal accessibility requirements with confidence."
        subtitleClassName="max-w-none"
        titleClassName="text-2xl md:text-3xl"
        className="py-6"
      />

      <section className="bg-[#ececec] pt-4 pb-16">
        <Container>
          <TeamFilter />
        </Container>
      </section>
    </>
  );
}
