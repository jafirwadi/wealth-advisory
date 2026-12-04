import type { ImageKey } from "./images";

export const CATEGORIES = ["Markets", "Planning", "Wealth Transfer", "Business Owners"] as const;
export type Category = (typeof CATEGORIES)[number];

export type ArticleSection = { heading: string; paragraphs: string[]; bullets?: string[] };

export type Article = {
  slug: string;
  title: string;
  category: Category;
  excerpt: string;
  readingMinutes: number;
  image: ImageKey;
  takeaways: string[];
  sections: ArticleSection[];
};

export const AUTHOR = "Meridian Research";

export const articles: Article[] = [
  {
    slug: "what-volatility-asks-of-a-long-term-investor",
    title: "What volatility actually asks of a long-term investor",
    category: "Markets",
    excerpt:
      "Market declines are uncomfortable, but for a long-term investor the real risks usually lie elsewhere. A plain-language look at the difference.",
    readingMinutes: 6,
    image: "towers",
    takeaways: [
      "Volatility is movement in price; risk is the chance of not meeting your goals. They overlap, but they are not the same.",
      "The damage in a downturn usually comes from being forced, or tempted, to sell.",
      "Preparation happens before a decline: liquidity for near-term needs and a written plan for what you will do.",
    ],
    sections: [
      {
        heading: "Volatility and risk are different things",
        paragraphs: [
          "When markets fall sharply, the language of risk tends to take over: turmoil, fear, losses. It is natural to treat a falling portfolio value as the risk itself. For an investor with a long horizon, that is only partly right.",
          "Volatility describes how much prices move around. Risk, in the sense that matters to a family, is the possibility of not being able to do what the money was meant to do: fund a retirement, support children, sustain giving. A portfolio can be volatile without threatening those goals, and it can feel calm while quietly failing them, for example by growing too slowly to keep pace with inflation over decades.",
        ],
      },
      {
        heading: "Where the real damage tends to occur",
        paragraphs: [
          "Historically, broad equity markets have experienced significant declines many times, and diversified investors who were able to stay invested have generally seen values recover, though the time required has varied widely and the past does not guarantee the future. The lasting harm in downturns has more often come from two sources.",
        ],
        bullets: [
          "Forced selling: needing cash at a time when assets are depressed, because spending needs were funded from the same assets that fell.",
          "Chosen selling: abandoning a sound plan under stress, then facing the equally difficult decision of when to return.",
          "Concentration: a decline in one company, sector or asset that does not recover along with the wider market.",
        ],
      },
      {
        heading: "What volatility asks of you",
        paragraphs: [
          "Seen this way, volatility asks three things of a long-term investor. First, liquidity: enough stable, accessible assets to cover known needs over the next few years, so that long-term holdings are never sold out of necessity. Second, diversification with intention, so that no single disappointment can derail the plan. Third, temperament supported by process, because resolve is unreliable and rules agreed in advance are not.",
          "None of this prevents losses on paper. It aims to keep paper losses from becoming permanent ones.",
        ],
      },
      {
        heading: "Questions worth asking in calm markets",
        paragraphs: [
          "The best time to think about a downturn is when one is not underway. A few questions make the exercise concrete.",
        ],
        bullets: [
          "If my portfolio fell by a third, what would that be in dollars, and what would I actually do?",
          "How many years of spending could I fund without selling long-term investments?",
          "Is there any single holding whose failure would change my life?",
          "Have I written down how and when the portfolio will be rebalanced?",
        ],
      },
      {
        heading: "A note on headlines",
        paragraphs: [
          "Financial news is produced daily; financial plans are built for decades. The mismatch creates a steady pull toward action. Thinking in decades does not mean ignoring the world. It means asking of each headline whether it changes your goals, your time horizon or your capacity for risk. Most do not.",
        ],
      },
    ],
  },
  {
    slug: "risk-tolerance-versus-risk-capacity",
    title: "Risk tolerance, risk capacity and the difference that matters",
    category: "Planning",
    excerpt:
      "How much risk you can stomach and how much you can afford are separate questions. Good planning needs honest answers to both, plus a third.",
    readingMinutes: 6,
    image: "pen",
    takeaways: [
      "Tolerance is emotional, capacity is financial, and required risk is mathematical. A sound plan respects all three.",
      "Questionnaires capture tolerance on a calm day; lived experience is a better guide.",
      "When the three disagree, the plan, not the portfolio, usually needs to change.",
    ],
    sections: [
      {
        heading: "Three different questions",
        paragraphs: [
          "Most investors have completed a risk questionnaire at some point: a page of multiple-choice questions that produces a label such as conservative, balanced or growth. These tools have a purpose, but they often blend three distinct ideas into one score.",
        ],
        bullets: [
          "Risk tolerance: how much fluctuation you can live with emotionally without losing sleep or changing course.",
          "Risk capacity: how much loss your finances could absorb without compromising essential goals.",
          "Risk required: how much investment risk your goals actually demand, given your resources and time.",
        ],
      },
      {
        heading: "Risk as a lived experience",
        paragraphs: [
          "Tolerance is the hardest of the three to measure, because people answer hypothetical questions as the person they hope to be. A more reliable guide is memory. How did you feel, and what did you do, the last time markets fell sharply? Did you check your accounts more often, or less? Did you want to act?",
          "It also helps to translate percentages into dollars and consequences. A twenty percent decline is abstract. The same decline expressed as a specific sum, and as a delayed retirement date or a postponed gift, is something you can actually form a view on.",
        ],
      },
      {
        heading: "Capacity is about your whole balance sheet",
        paragraphs: [
          "Capacity depends on facts: the stability of your income, how soon you need to draw on your investments, how flexible your spending is, what other assets and obligations you have. A professional with decades of earnings ahead may have high capacity even if their tolerance is low. A recent retiree relying on a portfolio for income may have limited capacity however calm they feel.",
          "Business owners and executives should count their human capital too. If your income and your investments both depend on the same company or industry, your true exposure is larger than your statements show.",
        ],
      },
      {
        heading: "When the answers disagree",
        paragraphs: [
          "The interesting cases are the mismatches. If your goals require more risk than you can tolerate, the honest options are to save more, spend less, work longer or adjust the goal, rather than to accept a portfolio you will abandon at the worst moment. If you have more capacity than you need, you have a choice: you may take less risk than you could, simply because you do not have to.",
          "Many families with significant wealth find themselves in that second position without realizing it. The question shifts from how to grow the most to how much is enough, and what the rest is for.",
        ],
      },
      {
        heading: "Revisit when life changes",
        paragraphs: [
          "None of the three is fixed. Capacity changes with a sale, a retirement or an inheritance. Tolerance changes with experience and age. Required risk changes as goals are met or revised. A risk conversation held once, at account opening, will gradually stop describing you.",
        ],
      },
    ],
  },
  {
    slug: "talking-about-inheritance-before-it-is-urgent",
    title: "Talking about inheritance before it becomes urgent",
    category: "Wealth Transfer",
    excerpt:
      "Legal documents transfer assets. Conversations prepare people. Why families benefit from starting earlier, and some ways to begin.",
    readingMinutes: 7,
    image: "library",
    takeaways: [
      "An estate plan has two parts: the legal structure and the family's understanding of it.",
      "Sharing intentions and principles does not require sharing figures.",
      "Documents and beneficiary designations should be reviewed after major life events.",
    ],
    sections: [
      {
        heading: "Two kinds of preparation",
        paragraphs: [
          "When families think about passing on wealth, attention usually goes to documents: wills, powers of attorney, perhaps trusts. These are essential and must be prepared by a qualified lawyer. But documents only settle who receives what. They do not explain why, and they do not prepare anyone to receive it.",
          "Much of the difficulty families experience after a death comes not from the terms of a will but from surprise: decisions no one expected, explained by no one who can still be asked.",
        ],
      },
      {
        heading: "Why the conversation is postponed",
        paragraphs: [
          "The reasons for delay are understandable. Parents worry that knowledge of wealth will reduce their children's motivation. They may be undecided, or anxious about treating children differently. Talking about money can feel like talking about death. Adult children, for their part, rarely feel able to raise the subject without seeming presumptuous.",
          "The result is often silence on both sides, sustained by mutual courtesy, until events force the issue.",
        ],
      },
      {
        heading: "Principles before numbers",
        paragraphs: [
          "A useful insight is that openness is not all-or-nothing. A family can talk about intentions and values long before, or entirely without, discussing amounts. Possible starting points include:",
        ],
        bullets: [
          "What the wealth is meant to make possible: security, education, opportunity, generosity.",
          "How the senior generation thinks about fairness, especially where children's circumstances differ.",
          "Who has been asked to act as executor or attorney, and why.",
          "Where key documents are kept and which professionals to contact.",
          "Any assets with particular meaning, such as a family property or business, and hopes for their future.",
        ],
      },
      {
        heading: "Practical matters that are easy to miss",
        paragraphs: [
          "Alongside the conversation, a few practical points deserve periodic attention. Beneficiary designations on registered accounts and insurance policies generally operate separately from a will, and can fall out of step with it after a marriage, separation, birth or death. Assets held jointly, in a corporation or in another jurisdiction may be treated differently again.",
          "In Canada, a person is generally treated for tax purposes as having disposed of their capital property at death, which can create a tax liability for the estate, subject to available rollovers and exemptions. Provincial probate fees and procedures also vary. These are areas for your lawyer and accountant, and worth raising with them before, not after, plans are settled.",
        ],
      },
      {
        heading: "Starting small",
        paragraphs: [
          "A first conversation need not be a formal family meeting. It can be a single sentence over dinner: we have updated our wills, and we would like to tell you how we have thought about it. Some families write a short letter of wishes to accompany their legal documents, explaining decisions in their own words.",
          "What matters is that the next generation is not left to infer intentions from a document. Clarity offered in advance is one of the more valuable things a family can pass on.",
        ],
      },
    ],
  },
  {
    slug: "questions-to-ask-before-selling-a-business",
    title: "Before the sale: questions a business owner can ask early",
    category: "Business Owners",
    excerpt:
      "The most consequential personal financial decisions around a business sale are often made, or missed, well before a buyer appears.",
    readingMinutes: 7,
    image: "office",
    takeaways: [
      "Personal planning for a sale is most effective when it starts years ahead, not at the letter of intent.",
      "Knowing what you need from the proceeds changes how you negotiate and what you accept.",
      "Tax and structural planning must involve your accountant and lawyer early.",
    ],
    sections: [
      {
        heading: "Two transactions, not one",
        paragraphs: [
          "Selling a company is usually treated as a corporate event: valuation, due diligence, negotiation. For the owner it is also a personal financial event, and often the largest of a lifetime. The two run on different timelines. Corporate preparation intensifies as a deal approaches. Personal preparation is most valuable long before.",
        ],
      },
      {
        heading: "What do you need the sale to do?",
        paragraphs: [
          "It is surprisingly common for owners to enter a sale process with a price in mind but no clear sense of what they personally require. Working that out in advance, with realistic assumptions about spending, taxes and investment returns, is clarifying. It tells you the difference between an offer that is disappointing and one that is insufficient, and it helps in weighing terms such as earn-outs, vendor financing or retained equity, each of which exchanges certainty for potential.",
        ],
        bullets: [
          "What annual spending do we want to sustain, and for how long?",
          "What will replace the salary, dividends and benefits the business provides today?",
          "How much do we wish to set aside for family or philanthropy?",
          "What portion of the proceeds can we afford to have at risk or deferred?",
        ],
      },
      {
        heading: "Decisions with long lead times",
        paragraphs: [
          "Some planning opportunities depend on steps taken well ahead of a transaction. In Canada, for example, the tax treatment of a sale can differ substantially between selling shares and selling assets, and access to certain exemptions on the sale of qualifying small business shares depends on conditions that may need to be satisfied over a period of time. How shares are held within a family can also matter.",
          "These are technical areas where the rules are detailed and subject to change. The practical point is simply timing: raise the question with your accountant and lawyer early, while there is still room to act.",
        ],
      },
      {
        heading: "From concentration to diversification",
        paragraphs: [
          "Before a sale, an owner's wealth is concentrated in one asset they know intimately and control. Afterward, it is typically cash, which the owner neither controls in the same way nor has experience managing at that scale. The instincts that build a business, such as conviction, concentration and speed, are not the instincts that preserve liquid wealth.",
          "It is reasonable to move slowly. Holding proceeds conservatively for a period while a considered plan is developed is a legitimate choice, not a failure to act. Be prepared, too, for a notable increase in unsolicited investment proposals.",
        ],
      },
      {
        heading: "The part that is not financial",
        paragraphs: [
          "Finally, many former owners describe the period after a sale as harder than expected. A business provides identity, structure and community as well as income. Thinking ahead about what comes next, whether a new venture, board work, family or philanthropy, is part of preparing well, and it shapes the financial plan in turn.",
        ],
      },
    ],
  },
];

export function getArticle(slug: string): Article | undefined {
  return articles.find((article) => article.slug === slug);
}

export function isCategory(value: string): value is Category {
  return (CATEGORIES as readonly string[]).includes(value);
}

/** Journal filter: optional category plus a case-insensitive text match. */
export function filterArticles(list: Article[], query: string, category?: Category): Article[] {
  const q = query.trim().toLowerCase();
  return list.filter((article) => {
    if (category && article.category !== category) return false;
    if (!q) return true;
    const haystack = [article.title, article.excerpt, article.category, ...article.takeaways]
      .join(" ")
      .toLowerCase();
    return haystack.includes(q);
  });
}
