export const homeContent = {
  heroIntro:
    "CoPTaS is an independent, practitioner-focused, not-for-profit organisation dedicated to applied scholarship.",
  standFor: {
    title: "What we stand for",
    vision: {
      title: "Our Vision",
      text: "A future in which complex systems are designed and operated with a deeper understanding of how people, technology and work interact.",
    },
    mission: {
      title: "Our Mission",
      text: "CoPTaS brings practitioners and researchers together to produce independent, applied scholarship and turn it into learning and insight that informs practice in complex, high-consequence systems.",
    },
    principles: {
      title: "Our Principles",
      items: [
        {
          lead: "We think independently",
          text: "We question assumptions, test ideas rigorously and speak plainly, even when doing so is uncomfortable or inconvenient.",
        },
        {
          lead: "We connect theory to real work",
          text: "We ground our research and learning in how people, technology and systems behave in practice.",
        },
        {
          lead: "We work as peers",
          text: "We respect experience in all its forms and share knowledge to strengthen collective understanding.",
        },
        {
          lead: "We aim for practical effect",
          text: "We focus on insights that can improve professional judgement and system performance.",
        },
        {
          lead: "We act as stewards",
          text: "We protect the College’s integrity, independence and long-term sustainability.",
        },
      ],
    },
  },
  whatWeDo: {
    title: "What we do",
    objectives: {
      title: "Our Objectives",
      items: [
        "Bring practitioners and researchers together to examine complex systems and the realities of work;",
        "Conduct and publish independent research grounded in practice and focused on significant professional problems;",
        "Turn research into learning, guidance and discussion that practitioners can use;",
        "Encourage better professional judgement and the design of safer, more effective systems, and",
        "Govern the College in a way that protects its independence, integrity and long-term sustainability.",
      ],
    },
    work: {
      title: "Our Work",
      text: "We pursue these objectives through research, learning and thought leadership. Our work connects evidence and experience to the decisions people make in complex systems.",
    },
  },
} as const;

export type HomeContent = typeof homeContent;
