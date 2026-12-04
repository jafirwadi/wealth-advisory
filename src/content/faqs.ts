import type { FaqItem } from "@/components/site/Faq";

export const approachFaqs: FaqItem[] = [
  {
    q: "How are you compensated?",
    a: [
      "This is the right first question for any advisor. Across the industry, advisors may be paid through fees based on assets, flat or hourly fees, commissions on products, or a combination. Each model creates different incentives, and you are entitled to understand them in writing before you commit to anything.",
      "We believe compensation should be explained in plain language, in dollars as well as percentages, including any amounts received from third parties.",
    ],
    placeholder:
      "Firm to supply and verify: Meridian's compensation structure, fee schedule and any third-party compensation",
  },
  {
    q: "What happens in a market downturn?",
    a: [
      "Downturns are an expected part of investing, not an exception to it. The work that matters happens beforehand: holding enough in stable and liquid assets to cover near-term needs, and agreeing in writing how the portfolio will be managed when markets fall.",
      "During a decline, our role is to explain what is happening relative to your plan, rebalance where the plan calls for it, and help you avoid decisions that are hard to reverse. We cannot prevent losses, and no one can reliably predict when declines begin or end.",
    ],
  },
  {
    q: "Do I need to move my assets?",
    a: [
      "Not to have a conversation. We can review your situation and share our perspective without anything being transferred.",
      "Whether assets would need to move for an ongoing relationship depends on how accounts are held and administered.",
    ],
    placeholder:
      "Firm to supply and verify: custody arrangements and account transfer requirements",
  },
  {
    q: "How often will we speak?",
    a: [
      "As often as is useful, which varies from one family to the next and from one year to the next. We would rather agree a rhythm with you than impose one, and we expect to hear from you when something in your life changes.",
    ],
    placeholder: "Firm to supply: standard review frequency and service commitments",
  },
  {
    q: "What if I already work with an accountant or lawyer?",
    a: [
      "Good. Sound financial decisions usually touch tax and law, and we do not provide tax or legal advice. With your permission, we coordinate with your existing professionals so that investment, tax and estate decisions are made with the same facts.",
      "If you do not have these relationships, we can describe the kind of expertise your situation may call for.",
    ],
  },
  {
    q: "Are you a fiduciary?",
    a: [
      "It is worth asking precisely what any advisor means by this term. In Canada, the legal duties an advisor owes depend on their registration category, the nature of the relationship and the authority they hold over your accounts. The word is sometimes used loosely in marketing.",
      "Ask any advisor, including us, to state in writing the standard of care they are held to and how conflicts of interest are handled.",
    ],
    placeholder:
      "Firm to supply and verify: registration category, applicable standard of care and conflict-of-interest policy",
  },
];

export const homeFaqs: FaqItem[] = approachFaqs.slice(0, 3);
