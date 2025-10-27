'use client';

import React from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { MessageCircle } from 'lucide-react';

export function NewsAndBlogSection() {
  return (
    <section className="py-16">
      <div className="container max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Stay Connected + Blog */}
          <div className="lg:col-span-2 space-y-8">
            {/* Stay Connected - Newsletter */}
            <div className="bg-gray-100 rounded-2xl p-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Left Side - Info */}
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="bg-yellow-400 rounded-full p-3">
                      <MessageCircle className="h-6 w-6 text-gray-900" />
                    </div>
                    <h2 className="text-2xl font-bold text-[#061B47]">
                      Stay Connected
                    </h2>
                  </div>

                  <p className="text-gray-700 mb-6">
                    Join 10,000+ community members receiving our weekly
                    newsletter
                  </p>

                  <div className="space-y-3">
                    <div className="flex items-start gap-2">
                      <div className="mt-1 text-yellow-600">✓</div>
                      <p className="text-sm text-gray-700">
                        Weekly digest of new groups and opportunities
                      </p>
                    </div>
                    <div className="flex items-start gap-2">
                      <div className="mt-1 text-yellow-600">✓</div>
                      <p className="text-sm text-gray-700">
                        Exclusive event invitations and early bird discounts
                      </p>
                    </div>
                    <div className="flex items-start gap-2">
                      <div className="mt-1 text-yellow-600">✓</div>
                      <p className="text-sm text-gray-700">
                        Community spotlights and success stories
                      </p>
                    </div>
                    <div className="flex items-start gap-2">
                      <div className="mt-1 text-yellow-600">✓</div>
                      <p className="text-sm text-gray-700">
                        Professional networking tips and resources
                      </p>
                    </div>
                  </div>
                </div>

                {/* Right Side - Subscribe Form Card */}
                <div className="bg-white rounded-xl p-6 shadow-sm">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    Subscribe Now
                  </h3>
                  <p className="text-sm text-gray-600 mb-6">
                    Get the latest updates delivered to your inbox
                  </p>

                  <div className="space-y-3">
                    <input
                      type="email"
                      placeholder="Enter your email address"
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#061B47] text-sm"
                    />
                    <input
                      type="text"
                      placeholder="Your location (optional)"
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#061B47] text-sm"
                    />
                    <Button className="w-full bg-[#061B47] hover:bg-[#0a2558] h-12">
                      Subscribe to Newsletter
                    </Button>
                    <p className="text-xs text-gray-600 text-center">
                      No spam, unsubscribe at any time.{" "}
                      <a href="#" className="underline">
                        Read our Privacy Policy
                      </a>
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* From Our Blog */}
            <div>
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-2">
                    From Our Blog
                  </h2>
                  <p className="text-gray-600">
                    Insights, tips, and stories from the Nigerian diaspora
                    community
                  </p>
                </div>
                <Button variant="outline" className="border-gray-300">
                  View All Posts →
                </Button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                  <img
                    src="/blog/blog-1.jpg"
                    alt="Blog"
                    className="w-full h-48 object-cover"
                  />
                  <div className="p-6 space-y-3">
                    <div className="flex items-center gap-3">
                      <Badge className="bg-orange-100 text-orange-700 hover:bg-orange-100">
                        Professional Development
                      </Badge>
                      <span className="text-sm text-gray-500">5 min read</span>
                    </div>
                    <h3 className="text-xl font-bold text-gray-900">
                      Building Professional Networks in the Diaspora
                    </h3>
                    <p className="text-gray-600 text-sm">
                      Discover practical strategies for Nigerian professionals to
                      build meaningful connections and advance their careers abroad
                    </p>
                    <div className="flex items-center gap-3 pt-2">
                      <img
                        src="/avatars/author-1.jpg"
                        alt="Author"
                        className="w-8 h-8 rounded-full"
                      />
                      <div className="text-sm">
                        <p className="font-medium text-gray-900">
                          Dr. Folake Olomo
                        </p>
                        <p className="text-gray-500">March 15, 2025</p>
                      </div>
                    </div>
                    <Button variant="outline" className="w-full mt-4">
                      Read More
                    </Button>
                  </div>
                </div>

                <div className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                  <img
                    src="/blog/blog-2.jpg"
                    alt="Blog"
                    className="w-full h-48 object-cover"
                  />
                  <div className="p-6 space-y-3">
                    <div className="flex items-center gap-3">
                      <Badge className="bg-green-100 text-green-700 hover:bg-green-100">
                        Culture
                      </Badge>
                      <span className="text-sm text-gray-500">7 min read</span>
                    </div>
                    <h3 className="text-xl font-bold text-gray-900">
                      Preserving Culture While Embracing Change
                    </h3>
                    <p className="text-gray-600 text-sm">
                      How Nigerian communities worldwide maintain cultural
                      tradition with adaptation to their new environments
                    </p>
                    <div className="flex items-center gap-3 pt-2">
                      <img
                        src="/avatars/author-2.jpg"
                        alt="Author"
                        className="w-8 h-8 rounded-full"
                      />
                      <div className="text-sm">
                        <p className="font-medium text-gray-900">Chisom Nkemka</p>
                        <p className="text-gray-500">March 8, 2025</p>
                      </div>
                    </div>
                    <Button variant="outline" className="w-full mt-4">
                      Read More
                    </Button>
                  </div>
                </div>
              </div>

              {/* Ad Preview */}
              <div className="mt-8 aspect-[728/90] border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center bg-gray-50">
                <span className="text-gray-400 text-sm">Ads Preview (728×90)</span>
              </div>
            </div>
          </div>

          {/* Right Column - Latest News */}
          <div className="lg:col-span-1">
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">
                Latest News
              </h2>
              <p className="text-gray-600 text-sm">
                Stay updated on Nigerian diaspora community news and events
              </p>
            </div>

            <div className="space-y-4">
              {[1, 2, 3, 4].map((item) => (
                <div
                  key={item}
                  className="flex gap-4 p-4 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <img
                    src={`/news/news-${item}.jpg`}
                    alt="News"
                    className="w-16 h-16 rounded-lg object-cover flex-shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <Badge variant="secondary" className="text-xs">
                        Governance
                      </Badge>
                      <span className="text-xs text-gray-500">4 days ago</span>
                    </div>
                    <h3 className="font-semibold text-sm text-gray-900 line-clamp-2 mb-1">
                      Tech Innovation Apps Opens in London
                    </h3>
                    <p className="text-xs text-gray-600 line-clamp-2">
                      World class solution products or infrastructure built around
                      Nigeria groups
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex justify-center mt-6">
              <button className="text-sm font-semibold text-[#061B47] hover:underline flex items-center gap-1">
                More News
                <span>→</span>
              </button>
            </div>

            {/* Ad Preview */}
            <div className="mt-8 aspect-[336/280] border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center bg-gray-50">
              <span className="text-gray-400 text-sm">Ads Preview (336 × 280)</span>
            </div>

            {/* Submit Your News */}
            <div className="mt-8 text-center p-6 border-2 border-gray-200 rounded-xl bg-white">
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                Submit Your News
              </h3>
              <p className="text-sm text-gray-600 mb-4">
                Share community events and achievements
              </p>
              <Button variant="outline" className="w-full border-gray-300">
                Submit Story
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
