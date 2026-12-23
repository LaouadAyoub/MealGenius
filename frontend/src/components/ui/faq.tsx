"use client";

import { useState } from "react";
import { cn } from "~/lib/utils";

interface FAQItemProps {
  question: string;
  answer: string;
  isOpen?: boolean;
  onToggle: () => void;
}

const FAQItem = ({ question, answer, isOpen, onToggle }: FAQItemProps) => {
  return (
    <div className="border-b border-gray-200">
      <button
        className="flex w-full items-center justify-between py-6 text-left"
        onClick={onToggle}
      >
        <h3 className="text-lg font-medium text-[#1D283B]">{question}</h3>
        <span
          className={cn(
            "ml-6 flex h-7 w-7 shrink-0 items-center justify-center",
            isOpen ? "text-gray-600" : "text-[#1D283B]"
          )}
        >
          {isOpen ? "−" : "+"}
        </span>
      </button>
      {isOpen && (
        <div className="pb-6">
          <p className="text-gray-600">{answer}</p>
        </div>
      )}
    </div>
  );
};

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(1);

  const faqData = [
    {
      question: "Is this a subscription or one-time payment?",
      answer: "This is a one-time payment only! Pay once and get lifetime access to all features. No hidden fees, no subscriptions, no surprises.",
    },
    {
      question: "What's your refund policy?",
      answer: "We offer a hassle-free refund policy. Simply contact us at support@example.invalid and we'll process your refund - no questions asked!",
    },
    {
      question: "How do you select my recipes?",
      answer: "We've handpicked our most popular recipes that are both healthy and delicious. Based on your quiz answers, we match you with recipes that fit your preferences and goals - ensuring you'll love every meal.",
    },
    {
      question: "What makes your grocery lists special?",
      answer: "Our grocery lists are organized by store sections for efficient shopping, and include nutritional information and health benefits for each ingredient. It's like having a nutrition expert guide your shopping!",
    },
    {
      question: "What are the nutrition guides like?",
      answer: "Our nutrition guides are beginner-friendly and easy to follow. They help you understand the basics of healthy eating and how to make better food choices for your wellbeing. No complex terms - just practical knowledge you can use daily!",
    },
  ];

  return (
    <div className="mx-auto max-w-2xl px-4 py-8">
      <h2 className="mb-3 text-2xl font-semibold text-[#1D283B]">Common questions</h2>
      <div className="divide-y divide-gray-200">
        {faqData.map((faq, index) => (
          <FAQItem
            key={index}
            question={faq.question}
            answer={faq.answer}
            isOpen={openIndex === index}
            onToggle={() => setOpenIndex(openIndex === index ? null : index)}
          />
        ))}
      </div>
    </div>
  );
}