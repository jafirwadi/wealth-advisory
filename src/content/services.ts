import type { FaqItem } from "@/components/site/Faq";
import type { ImageKey } from "./images";

export type Service = {
  slug: string;
  name: string;
  summary: string;
  intro: string;
  image: ImageKey;
  whoItMayHelp: string[];
  questions: string[];
  process: Array<{ title: string; body: string }>;
  firstMeeting: string[];
  considerations: string[];
  faqs: FaqItem[];
  ctaTitle: string;
};

export const services: Service[] = [
  {
    slug: "investment-management",
    name: "Investment Management",
    summary:
      "Portfolios built around the purpose of your capital, with risk understood before return is discussed.",
    intro:
      "Investment management at Meridian begins with what your capital is for. Structure, diversification and ongoing oversight follow from that purpose, not from a model portfolio or a market forecast.",
    image: "glass",
    whoItMayHelp: [
      "Individuals and families whose investable assets have grown beyond what they can comfortably oversee alone",
      "People holding accounts across several institutions with no single view of the whole",
      "Investors who want to understand why they own what they own",
      "Those receiving new capital from a sale, inheritance or compensation event",
    ],
    questions: [
      "What is each portion of my capital meant to do, and by when?",
      "How much decline could I live through, financially and emotionally, without changing course?",
      "Am I diversified by intention, or have I simply accumulated holdings?",
      "What am I paying in total, and what am I receiving for it?",
      "How will decisions be made when markets are difficult?",
    ],
    process: [
      {
        title: "Listen",
        body: "We learn what the money is for, what you already hold, and how previous market declines actually felt.",
      },
      {
        title: "Understand",
        body: "We review existing holdings, costs, tax characteristics and concentration, and describe what we find in plain language.",
      },
      {
        title: "Build",
        body: "We set out a written investment policy: purposes, ranges, rebalancing rules and the reasoning behind each.",
      },
      {
        title: "Revisit",
        body: "We review against the plan rather than the headlines, and revise when your life changes, not when sentiment does.",
      },
    ],
    firstMeeting: [
      "A conversation, not a presentation. Expect more questions than answers at first.",
      "Helpful to bring: recent account statements and a rough sense of upcoming cash needs. Nothing is required.",
      "You will not be asked to move assets or make any decision in a first meeting.",
    ],
    considerations: [
      "All investing involves risk, including the possible loss of principal. Diversification does not guarantee a profit or protect against loss.",
      "No portfolio structure suits everyone. Suitable allocations depend on your circumstances, objectives and tolerance for risk.",
      "Changing existing holdings can have tax consequences that should be weighed before acting.",
    ],
    faqs: [
      {
        q: "Do you use model portfolios?",
        a: [
          "Our starting point is your circumstances rather than a pre-set model. In practice, well-built portfolios share common building blocks, and we will tell you plainly where yours is typical and where it is specific to you.",
        ],
      },
      {
        q: "Will I need to sell what I already own?",
        a: [
          "Not necessarily. Existing holdings are reviewed on their merits, including the tax cost of changing them. Sometimes the right decision is to leave a position alone, or to change it gradually.",
        ],
      },
      {
        q: "How do you think about performance?",
        a: [
          "We think performance is best judged against your own plan over meaningful periods, not against a headline index over a quarter. We do not publish or promise returns.",
        ],
      },
    ],
    ctaTitle: "Curious how your current portfolio maps to your purposes?",
  },
  {
    slug: "financial-planning",
    name: "Financial Planning",
    summary:
      "A clear, written picture of where you stand and what your decisions imply for the years ahead.",
    intro:
      "A financial plan is not a binder. It is a working picture of your resources, obligations and intentions, clear enough to make decisions with and flexible enough to change when life does.",
    image: "writing",
    whoItMayHelp: [
      "Families with competing priorities: education, property, philanthropy, supporting parents or children",
      "Professionals and executives with complex compensation",
      "People approaching a significant decision who want to see its long-term implications first",
      "Couples who want a shared understanding of their finances",
    ],
    questions: [
      "Are we on a path that supports the life we want, and how sensitive is it to things going wrong?",
      "Which of our goals compete with each other, and how do we choose?",
      "How much is enough, and what would we do differently if we knew?",
      "What would happen to the plan if one of us could no longer work, or died?",
      "Which decisions matter most this year, and which can wait?",
    ],
    process: [
      {
        title: "Listen",
        body: "We start with priorities and worries rather than spreadsheets. What matters, and what keeps you up at night.",
      },
      {
        title: "Understand",
        body: "We assemble a complete picture: assets, liabilities, income, spending, insurance and existing estate documents.",
      },
      {
        title: "Build",
        body: "We model a small number of realistic scenarios and write up what they suggest, with assumptions stated openly.",
      },
      {
        title: "Revisit",
        body: "The plan is updated on a regular rhythm and whenever something material changes.",
      },
    ],
    firstMeeting: [
      "We will ask about goals and concerns before numbers.",
      "Helpful to bring: a rough list of assets and debts, and any existing plan. Approximate figures are fine.",
      "You should leave with a clearer sense of the questions worth answering, whether or not you work with us.",
    ],
    considerations: [
      "Projections are estimates based on assumptions about returns, inflation, tax and longevity. They are not predictions and will differ from actual results.",
      "A plan is only as good as the information behind it; incomplete information limits its usefulness.",
      "Insurance, tax and legal elements of a plan should be confirmed with appropriately licensed professionals.",
    ],
    faqs: [
      {
        q: "Is a financial plan a one-time document?",
        a: [
          "It can be, but it is more useful as a living reference. Circumstances, markets and tax rules change, and a plan that is never revisited gradually stops describing your life.",
        ],
      },
      {
        q: "Do I need a plan if I only want investment advice?",
        a: [
          "Investment decisions are easier to make well when they rest on a plan, even a simple one. Without it, there is no way to know how much risk is necessary, or how much is too much.",
        ],
      },
      {
        q: "How detailed do my records need to be?",
        a: [
          "Less than most people expect. We begin with what you have and refine as needed. Precision matters most for the few assumptions that drive the outcome.",
        ],
      },
    ],
    ctaTitle: "Want a clearer picture before your next big decision?",
  },
  {
    slug: "retirement-estate",
    name: "Retirement & Estate Planning",
    summary:
      "Turning accumulated wealth into dependable income, and preparing thoughtfully for what you leave behind.",
    intro:
      "Retirement and estate questions are two halves of one conversation: how your wealth supports you, and how it eventually supports the people and causes you care about. We help you think through both, alongside your legal and tax advisors.",
    image: "books",
    whoItMayHelp: [
      "People within a decade or so of stepping back from full-time work",
      "Retirees who want confidence that their spending is sustainable",
      "Families thinking about how and when to pass wealth to the next generation",
      "Individuals whose wills, beneficiary designations or powers of attorney have not been reviewed in years",
    ],
    questions: [
      "How much can we spend each year without undue risk of running short?",
      "In what order should we draw on different accounts and income sources?",
      "When should government and employer pension benefits begin?",
      "Who should receive what, when, and with what preparation?",
      "Do our documents still reflect our wishes and our family as it is today?",
    ],
    process: [
      {
        title: "Listen",
        body: "We ask what retirement and legacy mean to you. The answers are rarely only financial.",
      },
      {
        title: "Understand",
        body: "We map income sources, account types, expected spending and your current estate arrangements.",
      },
      {
        title: "Build",
        body: "We outline an income approach and an estate summary to discuss with your lawyer and accountant.",
      },
      {
        title: "Revisit",
        body: "Spending, health, family and legislation change. We review regularly and after major life events.",
      },
    ],
    firstMeeting: [
      "We will talk about how you want to live, then what that requires.",
      "Helpful to bring: pension or benefit statements and the dates your will and powers of attorney were last updated.",
      "We do not draft legal documents. We help you prepare for a productive conversation with those who do.",
    ],
    considerations: [
      "Sustainable withdrawal estimates depend on assumptions about markets, inflation and longevity, and cannot be guaranteed.",
      "Estate planning involves legal and tax matters that require a qualified lawyer and accountant. We coordinate with them; we do not replace them.",
      "Rules governing registered accounts, pensions, probate and the taxation of estates change over time and vary by province.",
    ],
    faqs: [
      {
        q: "When should retirement planning begin?",
        a: [
          "Earlier than feels necessary. The most valuable decisions, such as how much to save, how to hold it and when to start drawing benefits, are easiest to shape years in advance.",
        ],
      },
      {
        q: "Do you prepare wills or trusts?",
        a: [
          "No. Wills, trusts and powers of attorney must be prepared by a qualified lawyer. Our role is to help clarify your intentions, flag questions, and keep your financial arrangements consistent with your legal documents.",
        ],
      },
      {
        q: "Should we tell our children about our plans?",
        a: [
          "That is a personal decision. Many families find that some communication, even without figures, reduces confusion and conflict later. We can help you think through what to share and when.",
        ],
      },
    ],
    ctaTitle: "Thinking about the next chapter, or the one after it?",
  },
  {
    slug: "tax-efficient-strategies",
    name: "Tax-Efficient Strategies",
    summary:
      "Keeping tax in view across investment, income and transfer decisions, in step with your accountant.",
    intro:
      "Tax is rarely the reason to make a decision, but it is almost always part of the cost. We help you see the tax dimension of financial choices early, and work with your accountant so that planning and filing tell the same story.",
    image: "plans",
    whoItMayHelp: [
      "Investors holding assets across registered, non-registered and corporate accounts",
      "Business owners and incorporated professionals deciding how to hold and draw wealth",
      "Individuals with large unrealized gains or a concentrated position",
      "Families planning gifts, charitable giving or intergenerational transfers",
    ],
    questions: [
      "Are the right kinds of assets held in the right kinds of accounts?",
      "What is the after-tax result of this decision, not just the headline figure?",
      "How should gains and losses be realized over time?",
      "How do personal, corporate and trust holdings fit together?",
      "Could charitable intentions be carried out more effectively?",
    ],
    process: [
      {
        title: "Listen",
        body: "We learn your priorities first, so that tax serves the plan rather than steering it.",
      },
      {
        title: "Understand",
        body: "We review account structures, cost bases and income sources, and identify questions for your accountant.",
      },
      {
        title: "Build",
        body: "We incorporate tax awareness into investment and withdrawal decisions, with your accountant confirming specifics.",
      },
      {
        title: "Revisit",
        body: "We check in ahead of year-end and when rules or circumstances change.",
      },
    ],
    firstMeeting: [
      "We will ask how your assets are held today and who else advises you.",
      "Helpful to bring: your most recent notice of assessment and, where relevant, your accountant's contact details.",
      "With your permission, we are glad to speak with your accountant directly.",
    ],
    considerations: [
      "We do not provide tax or legal advice. Tax matters should be confirmed with a qualified accountant or tax lawyer before acting.",
      "Tax rules, rates and limits change, and their effect depends on your specific situation.",
      "A strategy that reduces tax can also increase risk, cost or complexity. Tax efficiency is one consideration among several.",
    ],
    faqs: [
      {
        q: "Do you replace my accountant?",
        a: [
          "No. Your accountant remains responsible for tax advice and filings. We aim to make their work easier by bringing questions forward early and keeping investment decisions consistent with their guidance.",
        ],
      },
      {
        q: "Is minimizing tax always the goal?",
        a: [
          "Not always. The aim is the best outcome after tax, cost and risk. Occasionally that means paying some tax now to reduce concentration or simplify your affairs.",
        ],
      },
      {
        q: "Do you work with corporate and holding company accounts?",
        a: [
          "We can discuss how corporate, personal and trust holdings relate to one another within an overall plan. Structural decisions should be made with your accountant and lawyer.",
        ],
      },
    ],
    ctaTitle: "Want tax considered before the decision, not after?",
  },
];

export function getService(slug: string): Service | undefined {
  return services.find((service) => service.slug === slug);
}
