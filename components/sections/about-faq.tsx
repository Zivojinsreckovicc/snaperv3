import { ServicesFaq } from "@/components/sections/services-faq";
import { siteConfig } from "@/lib/site";

// Exported so the page can feed the same Q&A into FAQPage JSON-LD.
export const aboutFaqs = [
  {
    question: "What is Snaper Digital and what does the team specialize in?",
    answer:
      "Snaper Digital is a small, hands-on studio that designs and builds conversion-focused websites and practical AI automation systems. We specialize in custom web design and development, automation, branding and consulting for businesses that want measurable results.",
  },
  {
    question:
      "Where is Snaper Digital based and do you work with clients outside Serbia?",
    answer:
      "We're based in Serbia and work remotely with clients across Europe and beyond. Good work speaks every language, so location is never a barrier to a great project.",
  },
  {
    question: "How is Snaper Digital different from a typical web design agency?",
    answer:
      "You talk directly to the people building your project, with no layers of project managers. We focus on results over features, move fast without cutting corners, and stay involved long after launch.",
  },
  {
    question: "What types of businesses do you work with?",
    answer:
      "We work with founders and small to mid-sized businesses across industries, from local services to international B2B and SaaS. If you have a real goal and care about the outcome, you're a fit.",
  },
  {
    question: "When was Snaper Digital founded?",
    answer:
      "Snaper Digital was founded in 2021. Since then we have focused on iterative delivery, transparent communication, and partnerships that extend beyond a single launch.",
  },
  {
    question: "How can I contact Snaper Digital to discuss a project?",
    answer: `Send us a message through the contact form or email ${siteConfig.email}. You can also call us at ${siteConfig.phone}. We reply within one business day with clear next steps.`,
  },
];

export function AboutFaq() {
  return (
    <ServicesFaq
      items={aboutFaqs}
      heading="About Snaper Digital."
      intro="Quick answers about who we are, how we work, and whether we're a fit for your project."
    />
  );
}
