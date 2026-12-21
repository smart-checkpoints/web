import GraphMark from "@/components/LogoMark";
import Card from "@/components/ui/Card";
import Reveal from "@/components/ui/Reveal";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";

/** The team, by name. `href` is a member's own site, where they have one. */
const members: { name: string; href?: string }[] = [
  { name: "Ahmed Khalifa" },
  { name: "Mohanad Tarek", href: "https://mohanadtarek.com" },
  { name: "Nour Mohamed" },
  { name: "Yassen Mohamed", href: "https://yassen.dev" },
];

export default function Team() {
  return (
    <Section id="team" tone="subtle">
      <SectionHeading eyebrow="Team" title="Team Traverse" lead="Alexandria STEM School." />

      <ul className="mt-14 grid gap-4 sm:mt-16 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
        {members.map(({ name, href }, index) => (
          <li key={name}>
            <Reveal delay={index * 0.06}>
              <Card elevation="flat" padding="sm" className="flex items-center gap-4">
                <GraphMark className="h-6 w-auto shrink-0 text-cyan" />
                <span className="font-display text-lg font-bold text-text">
                  {href ? (
                    <a
                      href={href}
                      className="underline decoration-border underline-offset-4 transition-colors duration-200 hover:text-cyan-dark"
                    >
                      {name}
                    </a>
                  ) : (
                    name
                  )}
                </span>
              </Card>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}
