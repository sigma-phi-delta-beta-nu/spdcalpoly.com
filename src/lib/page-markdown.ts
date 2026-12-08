import { site } from "../data/site";
import { elected, appointed } from "../data/officers";
import { rush, rushEvents, eligibleMajors } from "../data/rush";
import { pledgeClasses } from "../data/pledge-classes";
import { brothers } from "../data/brothers";
import { recruitmentFaqs } from "../data/faq";

const frontmatter = (title: string, description: string, url: string) =>
  // Keys follow the agent-readability spec: canonical_url + last_updated.
  // last_updated is the hand-maintained site.lastUpdated, not the build date.
  `---\ntitle: "${title}"\ndescription: "${description}"\ncanonical_url: "${url}"\nlast_updated: "${site.lastUpdated}"\n---\n\n`;

export const pageMarkdown: Record<string, () => string> = {
  index: () =>
    frontmatter(
      `${site.fullName}`,
      site.description,
      `${site.url}/`,
    ) +
    `# ${site.fullName}\n\n${site.tagline}.\n\nThe ${site.chapter} of Sigma Phi Delta at ${site.shortUniversity}. The national fraternity was founded on ${site.founded} at the ${site.foundedAt}. The ${site.chapter} was chartered at Cal Poly in ${site.betaNuChartered}.\n\n**Motto.** *${site.motto}*, "${site.mottoTranslation}."\n\n## What is Sigma Phi Delta?\n\nSigma Phi Delta is the premier international professional-social fraternity for engineers, founded April 11, 1924 at the University of Southern California. It's professional because it admits only students working toward an engineering degree. It's social because members live together in chapter houses and run social and athletic programs. The Beta-Nu Chapter was chartered at Cal Poly San Luis Obispo in 1962 and works toward the same goals locally: advancing the engineering profession and engineering education, building cooperation among engineering students, and fostering brotherhood.\n\n## Why this chapter\n\nSigma Phi Delta is a fraternity of engineers devoted to bettering engineering education and industry, as well as its men in membership. Here in San Luis Obispo, the Beta-Nu Chapter keeps the traditions that each generation of brothers has passed to the next.\n\n## Rush\n\n${rush.name} runs ${rush.dateRange}. Open nights are ${rush.openRange}. ${rush.inviteRange} are invite-only.\n\n## Next steps\n\n- [About the chapter](${site.url}/about)\n- [${rush.name} schedule](${site.url}/recruitment)\n- [Meet our brothers](${site.url}/brothers)\n- [Contact our officers](${site.url}/contact)\n\n## Quick contact\n\n- General: ${site.email}\n- Recruitment: recruitment.spd.calpoly@gmail.com\n- Instagram: ${site.social.instagram}\n- Facebook: ${site.social.facebook}\n`,

  about: () =>
    frontmatter(
      `About | ${site.fullName}`,
      `Sigma Phi Delta's principles and history, and the Beta-Nu pledge classes.`,
      `${site.url}/about`,
    ) +
    `# About the Beta-Nu Chapter\n\n## Declaration of Principles\n\nFrom time to time the Fraternity, of the Greek system, is called upon to set forth the principles for which it stands. We stand steadfast in our belief that we serve as a necessary adjunct to our Colleges and Universities in the training of young engineers.\n\nOur Constitution states, without equivocation, that the Object of the Fraternity shall be to promote the advancement of the Engineering Profession; to foster the advancement of Engineering Education; to instill a greater spirit of cooperation among Engineering Students; to inculcate in its members the highest ideals of virtuous manhood, good citizenship, and brotherhood; and to encourage excellence in scholarship.\n\nWe are professional in that we admit only students enrolled in, or working toward, a degree in engineering. We are social in that we have houses where many of our members live together, and sponsor social and athletic programs for the active chapter and alumni.\n\n## History of the fraternity\n\nA small group of civil engineering students founded Sigma Phi Delta at the **${site.foundedAt}** in Los Angeles on **${site.founded}**. They wanted a brotherhood built around the engineering profession itself. Sigma Phi Delta now recognizes 36 chapters internationally.\n\n## Beta-Nu emphasis\n\nAt Cal Poly San Luis Obispo, Beta-Nu works toward the same goals as the national fraternity. We promote the engineering profession, back engineering education, get engineering students working together, and build brotherhood.\n\n## Pledge classes\n\n${pledgeClasses.map((p) => `- ${p.letter}: ${p.name}`).join("\n")}\n`,

  recruitment: () =>
    frontmatter(
      `${rush.name} | ${site.fullName}`,
      `${rush.name} (${rush.dateRange}), who can rush, and how to join Sigma Phi Delta at Cal Poly San Luis Obispo.`,
      `${site.url}/recruitment`,
    ) +
    `# ${rush.name}\n\n${rush.name} runs Monday, February 1 through Saturday, February 6, 2027. Monday through Thursday are open nights. Friday and Saturday are invite-only. Coming doesn't commit you to anything, so show up to whichever nights you can, meet the brothers, and decide for yourself. Times and places for each night will be posted once they're set.\n\n## Schedule\n\n${rushEvents.map((e) => `- **${e.day} ${e.dateLabel}: ${e.title}.** Time: ${e.time}. Location: ${e.location}. ${e.description}`).join("\n")}\n\n## Eligible majors\n\nYou can rush if you're in an ABET-accredited engineering major at Cal Poly, or in Computer Science. The full list:\n\n${eligibleMajors.map((m) => `- ${m}`).join("\n")}\n\n## Frequently asked questions\n\n${recruitmentFaqs.map((f) => `### ${f.question}\n\n${f.answer}`).join("\n\n")}\n\n## Recruitment contact\n\nCarlo Delanni and Luke Wade: recruitment.spd.calpoly@gmail.com, (206) 698-6998, (707) 227-4535.\n`,

  brothers: () =>
    frontmatter(
      `The Brotherhood | ${site.fullName}`,
      `The executive board and every pledge class of the Beta-Nu Chapter of Sigma Phi Delta.`,
      `${site.url}/brothers`,
    ) +
    `# The Brotherhood\n\nAll ${brothers.length} brothers of the ${site.chapter}, listed by pledge class, oldest first. Officer emails are on the [Contact page](${site.url}/contact).\n\n${pledgeClasses
      .map((p) => {
        const members = brothers.filter((b) => b.classLetter === p.letter);
        if (!members.length) return null;
        return `## ${p.name} (${p.letter})\n\n${members.map((b) => `- ${b.name}`).join("\n")}`;
      })
      .filter(Boolean)
      .join("\n\n")}\n`,

  contact: () =>
    frontmatter(
      `Contact | ${site.fullName}`,
      `Emails for the elected and appointed officers of the Beta-Nu Chapter of Sigma Phi Delta at Cal Poly San Luis Obispo.`,
      `${site.url}/contact`,
    ) +
    `# Contact\n\nGeneral questions: **${site.email}**.\n\n## Elected officials\n\n${elected.map((o) => `- **${o.position}:** ${o.name}, ${o.email}`).join("\n")}\n\n## Appointed officials\n\n${appointed.map((o) => `- **${o.position}:** ${o.name}, ${o.email}`).join("\n")}\n\n## Follow\n\n- Instagram: ${site.social.instagram}\n- Facebook: ${site.social.facebook}\n`,
};
