// Recruitment FAQ — rendered as a visible Q&A block on /recruitment and
// emitted as schema.org/FAQPage JSON-LD. Answers are written as self-contained
// passages (~40-160 words) so AI assistants can quote them without context.
export type Faq = { question: string; answer: string };

export const recruitmentFaqs: Faq[] = [
  {
    question: "When is Sigma Phi Delta rush at Cal Poly San Luis Obispo?",
    answer:
      "Winter Rush 2027 for the Beta-Nu Chapter of Sigma Phi Delta runs Monday, February 1 through Saturday, February 6, 2027. The open nights are Monday through Thursday, 6 to 8 PM: BBQ at NOMO (Mon), Sports Night at Doerr Field (Tue), Game Night at the fraternity house (Wed, meet at the PAC for rides), and Professional Night at The Castle (Thu, meet at the PAC). Friday and Saturday are invite-only. Coming to a rush event doesn't commit you to anything, so come to as many nights as you like and decide for yourself.",
  },
  {
    question: "Who can join Sigma Phi Delta? What majors are eligible?",
    answer:
      "Sigma Phi Delta is a professional-social fraternity for engineers. At Cal Poly San Luis Obispo that means students in an ABET-accredited engineering major, plus Computer Science. The chapter lists 16 eligible majors: Aerospace, Architectural, Biomedical, Bioresource and Agricultural, Civil, Computer, Electrical, Environmental, General, Industrial, Manufacturing, Materials, Mechanical, and Software Engineering, plus Liberal Arts and Engineering Studies and Computer Science.",
  },
  {
    question: "Is Sigma Phi Delta a professional fraternity or a social fraternity?",
    answer:
      "Both. It's professional because only students enrolled in, or working toward, an engineering degree can join. It's social because members live together in chapter houses, and the chapter runs social and athletic programs for actives and alumni. The fraternity's stated object is to advance the engineering profession and engineering education, build cooperation among engineering students, and foster brotherhood.",
  },
  {
    question: "How do I contact Sigma Phi Delta about rushing?",
    answer:
      "Email the Beta-Nu Chapter's recruitment chairmen, Carlo Delanni and Luke Wade, at recruitment.spd.calpoly@gmail.com, or call (206) 698-6998 or (707) 227-4535. Anything else about the chapter goes to spd.calpoly@gmail.com. We're also on Instagram (@spd_slo) and Facebook (facebook.com/spdslo).",
  },
];
