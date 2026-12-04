import type { ImageKey } from "./images";

export type CaseStudy = {
  id: string;
  label: string;
  title: string;
  summary: string;
  image: ImageKey;
  situation: string[];
  questions: string[];
  approach: string[];
  considerations: string[];
};

export const caseStudies: CaseStudy[] = [
  {
    id: "business-sale",
    label: "Business owners",
    title: "A business owner preparing for a sale",
    summary:
      "How an owner might think about the years before a sale, when most of their wealth sits in one private company.",
    image: "corridor",
    situation: [
      "Imagine the founder of a privately held Ontario company who expects to sell within the next few years. The business represents the large majority of the family's net worth. Personal savings are modest by comparison, and day-to-day attention has always gone to the company rather than to personal finances.",
      "A sale would turn an illiquid asset the owner understands deeply into liquid capital that needs an entirely different kind of stewardship.",
    ],
    questions: [
      "What does the family actually need from the proceeds, and how much is surplus to that?",
      "Which decisions must be made before a sale closes rather than after?",
      "How will income be replaced once the business no longer provides it?",
      "Who should be at the table: accountant, lawyer, M&A advisor, wealth advisor?",
    ],
    approach: [
      "Start well before a transaction, by defining the life the proceeds are meant to support and estimating what that requires.",
      "Bring the accountant and lawyer in early. Structural and tax planning for a sale often has to be in place ahead of time, and eligibility for available exemptions depends on conditions being met in advance.",
      "Separate proceeds by purpose: near-term reserve, lifetime income, family and philanthropic intentions.",
      "Plan to invest gradually and deliberately after closing, rather than under the pressure of a large cash balance.",
    ],
    considerations: [
      "Sale timing, price and terms are uncertain and often change late in the process.",
      "Tax treatment of a business sale is complex and fact-specific; it requires qualified tax and legal advice.",
      "The emotional transition from operator to investor is real and is frequently underestimated.",
    ],
  },
  {
    id: "concentrated-equity",
    label: "Concentration & liquidity",
    title: "A family balancing concentrated equity and liquidity",
    summary:
      "Weighing loyalty to a single holding against the family's need for flexibility and resilience.",
    image: "angles",
    situation: [
      "Picture a family in which one partner has built up a substantial position in a single public company through years of equity compensation. The shares have done well and carry large unrealized gains. At the same time, the family is planning for a home renovation, education costs and the possibility of a career change.",
      "On paper they are wealthy. In practice, much of that wealth depends on one share price, and little of it is readily available.",
    ],
    questions: [
      "How much of our future depends on this one company, counting employment as well as shares?",
      "What would a severe decline in the position mean for our plans?",
      "How much liquidity do we need over the next few years, and where will it come from?",
      "What is the tax cost of diversifying, and over what period could it be spread?",
    ],
    approach: [
      "Quantify total exposure to the employer: shares, unvested awards, and income.",
      "Define a liquidity reserve for known commitments so that these never depend on selling at a poor moment.",
      "Consider a staged, rules-based reduction over time, coordinated with the accountant and subject to any trading restrictions that apply.",
      "Decide deliberately how much of the position to keep, and write down why.",
    ],
    considerations: [
      "Reducing a concentrated position may mean realizing taxable gains and giving up potential future upside.",
      "Insiders and employees may face trading windows, holding requirements or reporting obligations.",
      "There is no single correct level of concentration; the right balance depends on the family's goals and tolerance for risk.",
    ],
  },
  {
    id: "wealth-transfer",
    label: "Wealth transfer",
    title: "A multi-generational wealth transfer",
    summary:
      "Preparing both the assets and the people when wealth is intended to outlast the generation that built it.",
    image: "shelves",
    situation: [
      "Consider grandparents with more than they expect to need, adult children at different stages of life, and grandchildren still in school. The family holds investment accounts, a cottage with deep sentimental value, and a long-standing habit of charitable giving.",
      "The senior generation wants to be fair, to avoid conflict, and to see some of their giving happen during their lifetimes. They have not yet discussed any of this openly with their children.",
    ],
    questions: [
      "What do we want this wealth to make possible, and for whom?",
      "Is equal the same as fair in our family?",
      "How much should we give during our lifetimes, and how much through our estate?",
      "How do we prepare the next generation to receive wealth well?",
      "What happens to the cottage?",
    ],
    approach: [
      "Begin with intentions and values before structures. Write them down in plain words.",
      "Confirm that the senior generation's own security is protected first under conservative assumptions.",
      "Work with the family's lawyer and accountant on wills, beneficiary designations and any trusts, and on assets such as the cottage that are hard to divide.",
      "Introduce family conversations gradually, sharing principles before figures.",
    ],
    considerations: [
      "Gifts and transfers can have tax consequences for the giver, and estate and probate rules vary by province.",
      "Family dynamics matter as much as legal structure, and cannot be fully planned for.",
      "Plans should be reviewed as laws, relationships and circumstances change.",
    ],
  },
];
