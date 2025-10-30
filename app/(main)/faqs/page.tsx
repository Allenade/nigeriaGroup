"use client";

import { SimpleSearchBar } from "@/components/features/SimpleSearchBar";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { ChevronDown, MessageCircle } from "lucide-react";

const faqs = [
  {
    id: 1,
    question: "How do I submit my group to be listed?",
    answer:
      "Ultrices tellus, Mauris sit elit pellentesque habitant. Fermentum velit fringilla et nequam eget risus vitae. Ipsum tellus ultrices nec nulla eu.Sed ac eget leo. Eget nibh suscipit lectus eros molestie. Lacus mollis massa adipiscing id orci quam pellentesque. Lectus ac justo ac id.Sed. Eget cras quis at mea. Mauris varius posuere mattis. Nunc sagittis metus socors moda.",
  },
  {
    id: 2,
    question: "Is there a cost to list my group on the directory?",
    answer:
      "No, listing your group on our directory is completely free. We believe in supporting Nigerian communities worldwide.",
  },
  {
    id: 3,
    question: "How can I find groups in my specific location?",
    answer:
      "Use the search bar at the top of the page and enter your city or location. You can also browse groups by category and filter by location.",
  },
  {
    id: 4,
    question: "Can non-Nigerians join these groups?",
    answer:
      "Yes! While our platform focuses on Nigerian communities, many groups welcome members from all backgrounds who are interested in Nigerian culture and community.",
  },
  {
    id: 5,
    question: "How can I find groups in my specific location?",
    answer:
      "Use the location filter on the search page to find groups near you. You can search by city, state, or country.",
  },
  {
    id: 6,
    question: "Is there a cost to list my group on the directory?",
    answer:
      "No, listing your group is free. We offer both free and premium listing options with additional features.",
  },
  {
    id: 7,
    question: "Can non-Nigerians join these groups?",
    answer:
      "Yes, most groups welcome anyone interested in Nigerian culture and community, regardless of background.",
  },
  {
    id: 8,
    question: "How can I find groups in my specific location?",
    answer:
      "Use our advanced search filters to narrow down groups by specific cities, regions, or countries.",
  },
];

export default function FAQsPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  
  const handleSearch = (query: string, location?: string) => {
    console.log("Search:", query, location);
  };

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="flex min-h-screen flex-col bg-white">
      {/* Header with Search */}
      <section className="bg-white border-b py-6">
        <div className="container max-w-5xl mx-auto px-4 sm:px-6">
          <SimpleSearchBar onSearch={handleSearch} />
        </div>
      </section>

      {/* Main Content */}
      <div className="container max-w-3xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        {/* Page Title */}
        <div className="text-center mb-12">
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3">
            Frequently Asked Questions
          </h1>
          <p className="text-base text-gray-600">
            Find answers to common questions about using our platform and
            finding Nigerian groups or receive any issues
          </p>
        </div>

        {/* FAQ Accordion */}
        <div className="space-y-4 mb-12">
          {faqs.map((faq, index) => (
            <div
              key={faq.id}
              className="border border-gray-200 rounded-lg overflow-hidden"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full flex items-center justify-between p-5 text-left hover:bg-gray-50 transition-colors"
              >
                <span className="font-semibold text-gray-900 pr-4">
                  {faq.question}
                </span>
                <ChevronDown
                  className={`h-5 w-5 text-red-500 flex-shrink-0 transition-transform ${
                    openIndex === index ? "rotate-180" : ""
                  }`}
                />
              </button>
              {openIndex === index && (
                <div className="px-5 pb-5">
                  <p className="text-sm text-gray-600 leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Still Have Questions Section */}
        <div className="bg-gray-50 border border-gray-200 rounded-lg p-8 text-center">
          <div className="flex justify-center mb-4">
            <div className="bg-white rounded-full p-4 border border-gray-200">
              <MessageCircle className="h-8 w-8 text-gray-600" />
            </div>
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            Still have questions?
          </h2>
          <p className="text-gray-600 mb-6 max-w-md mx-auto">
            Our community support team is here to help you find the right group
            or resolve any issues
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Button
              variant="outline"
              className="border-2 border-gray-300 font-semibold"
            >
              Submit a request
            </Button>
            <Button className="bg-[#061B47] hover:bg-[#0a2558] text-white font-semibold">
              Contact support
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
