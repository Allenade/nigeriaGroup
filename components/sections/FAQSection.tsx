"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ChevronDown, MessageCircle } from "lucide-react";

interface FAQItem {
  question: string;
  answer: string;
}

const faqData: FAQItem[] = [
  {
    question: "How do I submit my group to be listed?",
    answer:
      "To submit your group, click on the 'List Your Group' button in the navigation menu. Fill out the registration form with your group details, including name, description, location, and contact information. Once submitted, our team will review your application within 2-3 business days.",
  },
  {
    question: "Is there a cost to list my group on the directory?",
    answer:
      "Basic group listings are completely free. We offer premium features for groups that want enhanced visibility, including featured placement, priority support, and advanced analytics. Contact our team to learn more about premium options.",
  },
  {
    question: "How can I find groups in my specific location?",
    answer:
      "Use our search bar at the top of the page to search by location. You can filter results by city, state, or country. You can also browse groups by category and then filter by location to find exactly what you're looking for in your area.",
  },
  {
    question: "Can non-Nigerians run these groups?",
    answer:
      "While our directory focuses on Nigerian diaspora communities, we welcome groups that serve Nigerian communities regardless of the founder's nationality. The key requirement is that your group actively serves and engages with Nigerian community members.",
  },
];

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-8 sm:py-12 md:py-16 bg-white">
      <div className="container max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8 sm:mb-10 md:mb-12">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2 sm:mb-3">
            Frequently Asked Questions
          </h2>
          <p className="text-sm sm:text-base text-gray-600 px-4 sm:px-0">
            Find answers to common questions about using our directory
          </p>
        </div>

        {/* FAQ Items */}
        <div className="space-y-3 sm:space-y-4 mb-8 sm:mb-10 md:mb-12">
          {faqData.map((faq, index) => (
            <div
              key={index}
              className="border border-gray-200 rounded-lg overflow-hidden"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full flex items-center justify-between p-4 sm:p-5 text-left hover:bg-gray-50 transition-colors"
              >
                <span className="font-medium text-sm sm:text-base text-gray-900 pr-3 sm:pr-4">
                  {faq.question}
                </span>
                <ChevronDown
                  className={`h-4 w-4 sm:h-5 sm:w-5 text-gray-500 flex-shrink-0 transition-transform duration-200 ${
                    openIndex === index ? "transform rotate-180" : ""
                  }`}
                />
              </button>
              {openIndex === index && (
                <div className="px-4 sm:px-5 pb-4 sm:pb-5 pt-0">
                  <p className="text-sm sm:text-base text-gray-600 leading-relaxed">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Still Have Questions Section */}
        <div className="border-2 border-[#E8E8E8] rounded-lg p-6 sm:p-8 text-center">
          <div className="flex justify-center mb-3 sm:mb-4">
            <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gray-100 rounded-full flex items-center justify-center">
              <MessageCircle className="h-5 w-5 sm:h-6 sm:w-6 text-gray-600" />
            </div>
          </div>
          <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2">
            Still have questions?
          </h3>
          <p className="text-sm sm:text-base text-gray-600 mb-5 sm:mb-6 max-w-md mx-auto px-4 sm:px-0">
            Our community support team is here to help you with any queries or concerns you may
            have.
          </p>
          <div className="flex flex-col sm:flex-row flex-wrap gap-3 justify-center">
            <Button className="bg-[#061B47] hover:bg-[#0a2558] px-6 w-full sm:w-auto">
              Contact Support
            </Button>
            <Button variant="outline" className="border-gray-300 px-6 w-full sm:w-auto">
              Send Feedback
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
