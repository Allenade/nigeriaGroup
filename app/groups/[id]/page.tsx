"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import { SimpleSearchBar } from "@/components/features/SimpleSearchBar";
import { Button } from "@/components/ui/button";
import {
  MapPin,
  Calendar,
  Phone,
  Globe,
  ChevronDown,
} from "lucide-react";

export default function GroupProfilePage() {
  const params = useParams();
  const groupId = params.id as string;
  
  const [showFullDescription, setShowFullDescription] = useState(false);

  const handleSearch = (query: string, location?: string) => {
    console.log("Search query:", query);
    console.log("Location:", location);
  };

  // For now, using static data. Later you can fetch based on groupId
  // const groupData = await fetchGroupData(groupId);

  return (
    <div className="flex min-h-screen flex-col">
      {/* Search Section */}
      <section className="bg-white border-b py-4 sm:py-5">
        <div className="container max-w-6xl mx-auto px-4 sm:px-6">
          <SimpleSearchBar onSearch={handleSearch} />
        </div>
      </section>

      {/* Hero Section - Group Header with Stats */}
      <section className="relative text-white py-12 sm:py-16 overflow-hidden">
        {/* Background Image */}
        <div
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: 'url("/Image/Image (20).svg")',
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
          }}
        />
        
        {/* Dark Teal/Green Overlay */}
        <div className="absolute inset-0 z-10 bg-gradient-to-br from-[#0a3d3d]/90 via-[#0d4d4d]/85 to-[#0a3d3d]/90" />
        
        <div className="container max-w-6xl mx-auto px-4 sm:px-6 relative z-20">
          <div className="flex flex-col md:flex-row gap-6 sm:gap-8 items-center justify-center md:justify-start">
            {/* Group Logo */}
            <div className="shrink-0">
              <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-2xl bg-white flex items-center justify-center overflow-hidden shadow-lg">
                <img
                  src="/Image/professionals.svg"
                  alt="Nigerian Medical Association International"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Group Info */}
            <div className="flex-1 text-center md:text-left">
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-6">
                Nigerian Medical Association International
              </h1>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 text-sm sm:text-base">
                <div>
                  <div className="text-gray-300 mb-1">Founded:</div>
                  <div className="font-semibold">1985</div>
                </div>
                <div>
                  <div className="text-gray-300 mb-1">Members</div>
                  <div className="font-semibold">1985</div>
                </div>
                <div>
                  <div className="text-gray-300 mb-1">Type</div>
                  <div className="font-semibold">Professional Members Only</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-8 sm:py-12 bg-white">
        <div className="container max-w-4xl mx-auto px-4 sm:px-6">
          <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4">
            About Nigerian Medical Association International
          </h2>

          <div className="text-sm sm:text-base">
            <p className="text-gray-700 leading-relaxed mb-4">
              The Nigerian Medical Association International (NMAI) is a globally
              recognized network of Nigerian healthcare professionals dedicated to advancing
              medical practice, research, and healthcare delivery...
            </p>

            {!showFullDescription && (
              <button
                onClick={() => setShowFullDescription(true)}
                className="text-[#061B47] font-medium hover:underline flex items-center gap-1"
              >
                Show More <ChevronDown className="h-4 w-4" />
              </button>
            )}

            {showFullDescription && (
              <>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Our mission is to foster excellence in medical education, promote professional
                  development, and create opportunities for collaboration among Nigerian healthcare
                  practitioners globally.
                </p>
              </>
            )}
          </div>
        </div>
      </section>

      {/* Ads Section */}
      <section className="py-6 sm:py-8 bg-gray-50">
        <div className="container max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {[1, 2, 3].map((num) => (
              <div
                key={num}
                className="aspect-[336/280] border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center bg-white"
              >
                <span className="text-gray-400 text-xs sm:text-sm">
                  Ads Preview (336 × 280)
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-8 sm:py-12 bg-white">
        <div className="container max-w-4xl mx-auto px-4 sm:px-6">
          <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-6">
            Contact Information
          </h2>

          <div className="space-y-4">
            {/* Address */}
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 shrink-0 rounded-full bg-gray-100 flex items-center justify-center">
                <MapPin className="h-5 w-5 text-gray-700" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-1">Address</h3>
                <p className="text-sm text-gray-600">
                  123 Medical Centre Drive, Lagos, Nigeria
                </p>
              </div>
            </div>

            {/* Phone */}
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 shrink-0 rounded-full bg-gray-100 flex items-center justify-center">
                <Phone className="h-5 w-5 text-gray-700" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-1">Phone</h3>
                <a href="tel:+2341234567890" className="text-sm text-gray-600 hover:text-[#061B47]">
                  +234 (1) 234-567-890
                </a>
              </div>
            </div>

            {/* Website */}
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 shrink-0 rounded-full bg-gray-100 flex items-center justify-center">
                <Globe className="h-5 w-5 text-gray-700" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-1">Website</h3>
                <a
                  href="https://www.nmai.org"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-gray-600 hover:text-[#061B47]"
                >
                  Visit Website
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Meeting Schedule */}
      <section className="py-8 sm:py-12 bg-gray-50">
        <div className="container max-w-4xl mx-auto px-4 sm:px-6">
          <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-6">
            <Calendar className="inline h-6 w-6 mr-2" />
            Meeting Schedule
          </h2>

          <div className="space-y-3">
            <div className="flex items-center gap-3 text-sm sm:text-base">
              <div className="w-2 h-2 rounded-full bg-[#061B47]"></div>
              <span className="text-gray-700">
                1st Sunday of every month at 3:00 PM PST
              </span>
            </div>
            <div className="flex items-center gap-3 text-sm sm:text-base">
              <div className="w-2 h-2 rounded-full bg-[#061B47]"></div>
              <span className="text-gray-700">
                2nd Sunday of every month at 4:00 PM PST
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Location Map */}
      <section className="py-8 sm:py-12 bg-white">
        <div className="container max-w-4xl mx-auto px-4 sm:px-6">
          <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-6">
            <MapPin className="inline h-6 w-6 mr-2" />
            Location
          </h2>

          <div className="aspect-video w-full bg-gray-200 rounded-lg overflow-hidden mb-3">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3964.7230868896756!2d3.3792057!3d6.4281231!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x103b8b2ae68280c1%3A0xdc9e87a367c3d9cb!2sLagos%2C%20Nigeria!5e0!3m2!1sen!2sus!4v1234567890"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
          
          <p className="text-sm text-gray-600">
            123 Medical Centre Drive, Lagos, Nigeria
          </p>
        </div>
      </section>

      {/* Contact Group Button */}
      <section className="py-8 sm:py-12 bg-white">
        <div className="container max-w-4xl mx-auto px-4 sm:px-6">
          <Button className="w-full bg-[#061B47] hover:bg-[#0a2558] text-white h-12 sm:h-14 text-base font-semibold rounded-lg">
            Contact Group
          </Button>
        </div>
      </section>

      {/* Own This Group Card */}
      <section className="py-8 sm:py-12 bg-white">
        <div className="container max-w-4xl mx-auto px-4 sm:px-6">
          <div className="border-2 border-gray-200 rounded-xl p-8 sm:p-10 text-center bg-white">
            <div className="flex justify-center mb-4">
              <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-gray-100 flex items-center justify-center">
                <svg
                  className="w-6 h-6 sm:w-7 sm:h-7 text-gray-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 21v-4m0 0V5a2 2 0 012-2h6.5l1 1H21l-3 6 3 6h-8.5l-1-1H5a2 2 0 00-2 2zm9-13.5V9"
                  />
                </svg>
              </div>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2">
              Own this group?
            </h2>
            <p className="text-gray-600 text-sm sm:text-base mb-6 max-w-md mx-auto">
              Claim your group to manage events, update information, and connect with more members
            </p>
            <Button className="bg-white border-2 border-gray-300 text-gray-900 hover:bg-gray-50 font-semibold px-8 h-11 rounded-lg">
              Claim This Group
            </Button>
          </div>
        </div>
      </section>

      {/* Follow Us */}
      <section className="py-10 sm:py-12 bg-white">
        <div className="container max-w-4xl mx-auto px-4 sm:px-6">
          <div className="border-2 border-gray-200 rounded-xl p-6 sm:p-8 bg-white">
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-6">
              Follow Us
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Instagram */}
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 p-4 border-2 border-gray-300 rounded-lg hover:border-[#061B47] transition-colors"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
              </svg>
              <span className="font-medium">Instagram</span>
            </a>

            {/* Facebook */}
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 p-4 border-2 border-gray-300 rounded-lg hover:border-[#061B47] transition-colors"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
              </svg>
              <span className="font-medium">Facebook</span>
            </a>

            {/* LinkedIn */}
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 p-4 border-2 border-gray-300 rounded-lg hover:border-[#061B47] transition-colors"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
              </svg>
              <span className="font-medium">LinkedIn</span>
            </a>

            {/* Twitter */}
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 p-4 border-2 border-gray-300 rounded-lg hover:border-[#061B47] transition-colors"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
              </svg>
              <span className="font-medium">Twitter</span>
            </a>
          </div>
          </div>
        </div>
      </section>

      {/* Photo Gallery */}
      <section className="py-10 sm:py-12 bg-white">
        <div className="container max-w-5xl mx-auto px-4 sm:px-6">
          <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-6">
            Photo Gallery
          </h2>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 sm:gap-4">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((num) => (
              <div
                key={num}
                className="aspect-square bg-gray-200 rounded-xl overflow-hidden hover:opacity-90 transition-opacity cursor-pointer"
              >
                <img
                  src={`/Image/professionals.svg`}
                  alt={`Gallery ${num}`}
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Executive Team */}
      <section className="py-10 sm:py-12 bg-white">
        <div className="container max-w-5xl mx-auto px-4 sm:px-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-10 text-center">
            Executive Team
          </h2>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-8 sm:gap-10 md:gap-12">
            {/* Team Member 1 */}
            <div className="flex flex-col items-center text-center">
              <div className="w-28 h-28 sm:w-32 sm:h-32 md:w-36 md:h-36 rounded-full overflow-hidden mb-3 sm:mb-4 bg-gray-200 border-4 border-white shadow-md">
                <img
                  src="/Image/professionals.svg"
                  alt="Dr. Adaora Okafor"
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="font-bold text-base sm:text-lg text-gray-900 mb-1">Dr. Adaora Okafor</h3>
              <p className="text-xs sm:text-sm text-gray-600">President</p>
            </div>

            {/* Team Member 2 */}
            <div className="flex flex-col items-center text-center">
              <div className="w-28 h-28 sm:w-32 sm:h-32 md:w-36 md:h-36 rounded-full overflow-hidden mb-3 sm:mb-4 bg-gray-200 border-4 border-white shadow-md">
                <img
                  src="/Image/professionals.svg"
                  alt="Dr. Emeka Nwachukwu"
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="font-bold text-base sm:text-lg text-gray-900 mb-1">Dr. Emeka Nwachukwu</h3>
              <p className="text-xs sm:text-sm text-gray-600">Vice President</p>
            </div>

            {/* Team Member 3 */}
            <div className="flex flex-col items-center text-center">
              <div className="w-28 h-28 sm:w-32 sm:h-32 md:w-36 md:h-36 rounded-full overflow-hidden mb-3 sm:mb-4 bg-gray-200 border-4 border-white shadow-md">
                <img
                  src="/Image/professionals.svg"
                  alt="Dr. Fatima Aliyu"
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="font-bold text-base sm:text-lg text-gray-900 mb-1">Dr. Fatima Aliyu</h3>
              <p className="text-xs sm:text-sm text-gray-600">Secretary General</p>
            </div>

            {/* Team Member 4 */}
            <div className="flex flex-col items-center text-center">
              <div className="w-28 h-28 sm:w-32 sm:h-32 md:w-36 md:h-36 rounded-full overflow-hidden mb-3 sm:mb-4 bg-gray-200 border-4 border-white shadow-md">
                <img
                  src="/Image/professionals.svg"
                  alt="Dr. Oluwaseun Adebayo"
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="font-bold text-base sm:text-lg text-gray-900 mb-1">Dr. Oluwaseun Adebayo</h3>
              <p className="text-xs sm:text-sm text-gray-600">Treasurer</p>
            </div>

            {/* Team Member 5 */}
            <div className="flex flex-col items-center text-center">
              <div className="w-28 h-28 sm:w-32 sm:h-32 md:w-36 md:h-36 rounded-full overflow-hidden mb-3 sm:mb-4 bg-gray-200 border-4 border-white shadow-md">
                <img
                  src="/Image/professionals.svg"
                  alt="Dr. Chioma Ugwu"
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="font-bold text-base sm:text-lg text-gray-900 mb-1">Dr. Chioma Ugwu</h3>
              <p className="text-xs sm:text-sm text-gray-600">Public Relations Officer</p>
            </div>

            {/* Team Member 6 */}
            <div className="flex flex-col items-center text-center">
              <div className="w-28 h-28 sm:w-32 sm:h-32 md:w-36 md:h-36 rounded-full overflow-hidden mb-3 sm:mb-4 bg-gray-200 border-4 border-white shadow-md">
                <img
                  src="/Image/professionals.svg"
                  alt="Dr. Ibrahim Musa"
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="font-bold text-base sm:text-lg text-gray-900 mb-1">Dr. Ibrahim Musa</h3>
              <p className="text-xs sm:text-sm text-gray-600">Events Coordinator</p>
            </div>
          </div>
        </div>
      </section>

      {/* Upcoming Events */}
      <section className="py-10 sm:py-12 bg-gray-50">
        <div className="container max-w-5xl mx-auto px-4 sm:px-6">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3">
              <Calendar className="h-6 w-6 text-gray-900" />
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">
                Upcoming Events
              </h2>
            </div>
            <Button variant="outline" className="border-2 border-gray-300 hover:bg-gray-50 text-sm">
              View All Events
            </Button>
          </div>

          {/* Events Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Event 1 */}
            <div className="bg-white rounded-xl overflow-hidden shadow-sm border border-gray-200">
              <div className="relative w-full h-48 sm:h-56 m-0 p-0">
                <img
                  src="/Image/professionals.svg"
                  alt="Annual Tech Innovation Summit"
                  className="w-full h-full object-cover block"
                />
                <div className="absolute top-3 left-3">
                  <span className="bg-[#061B47] text-white text-xs font-semibold px-3 py-1 rounded-full">
                    Public
                  </span>
                </div>
              </div>
              <div className="p-5">
                <h3 className="font-bold text-lg text-gray-900 mb-2">
                  Annual Tech Innovation Summit
                </h3>
                <p className="text-sm text-gray-600 mb-4 line-clamp-3">
                  Join us for a comprehensive exploration of emerging technologies that are
                  reshaping our industry. Network with thought leaders and gain insights from
                  keynote speakers.
                </p>

                <div className="space-y-2 mb-4">
                  <div className="flex items-center gap-2 text-sm text-gray-700">
                    <Calendar className="h-4 w-4" />
                    <span className="font-medium">Date</span>
                  </div>
                  <p className="text-sm text-gray-600 ml-6">Mar 14, 2024 - Mar 16, 2024</p>

                  <div className="flex items-center gap-2 text-sm text-gray-700 mt-2">
                    <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span className="font-medium">Time</span>
                  </div>
                  <p className="text-sm text-gray-600 ml-6">9:00 AM - 5:00 PM</p>

                  <div className="flex items-center gap-2 text-sm text-gray-700 mt-2">
                    <MapPin className="h-4 w-4" />
                    <span className="font-medium">Location</span>
                  </div>
                  <p className="text-sm text-gray-600 ml-6">Convention Center West, San Francisco, CA, USA</p>
                </div>

                <div className="flex flex-wrap gap-2 mb-4">
                  <span className="text-xs bg-gray-100 text-gray-700 px-3 py-1 rounded-full">
                    Technology
                  </span>
                  <span className="text-xs bg-gray-100 text-gray-700 px-3 py-1 rounded-full">
                    Innovation
                  </span>
                  <span className="text-xs bg-gray-100 text-gray-700 px-3 py-1 rounded-full">
                    Networking
                  </span>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3 pt-2 border-t">
                  <Button variant="outline" className="flex-1 border-2 border-gray-300 text-sm">
                    Save
                  </Button>
                  <Button className="flex-1 bg-[#061B47] hover:bg-[#0a2558] text-white text-sm">
                    Register
                  </Button>
                </div>
              </div>
            </div>

            {/* Event 2 */}
            <div className="bg-white rounded-xl overflow-hidden shadow-sm border border-gray-200">
              <div className="relative w-full h-48 sm:h-56 m-0 p-0">
                <img
                  src="/Image/professionals.svg"
                  alt="Annual Tech Innovation Summit"
                  className="w-full h-full object-cover block"
                />
                <div className="absolute top-3 left-3">
                  <span className="bg-green-600 text-white text-xs font-semibold px-3 py-1 rounded-full">
                    Free
                  </span>
                </div>
              </div>
              <div className="p-5">
                <h3 className="font-bold text-lg text-gray-900 mb-2">
                  Annual Tech Innovation Summit
                </h3>
                <p className="text-sm text-gray-600 mb-4 line-clamp-3">
                  Join us for a comprehensive exploration of emerging technologies that are
                  reshaping our industry. Network with thought leaders and gain insights from
                  keynote speakers.
                </p>

                <div className="space-y-2 mb-4">
                  <div className="flex items-center gap-2 text-sm text-gray-700">
                    <Calendar className="h-4 w-4" />
                    <span className="font-medium">Date</span>
                  </div>
                  <p className="text-sm text-gray-600 ml-6">Mar 14, 2024 - Mar 16, 2024</p>

                  <div className="flex items-center gap-2 text-sm text-gray-700 mt-2">
                    <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span className="font-medium">Time</span>
                  </div>
                  <p className="text-sm text-gray-600 ml-6">9:00 AM - 5:00 PM</p>

                  <div className="flex items-center gap-2 text-sm text-gray-700 mt-2">
                    <MapPin className="h-4 w-4" />
                    <span className="font-medium">Location</span>
                  </div>
                  <p className="text-sm text-gray-600 ml-6">Convention Center West, San Francisco, CA, USA</p>
                </div>

                <div className="flex flex-wrap gap-2 mb-4">
                  <span className="text-xs bg-gray-100 text-gray-700 px-3 py-1 rounded-full">
                    Technology
                  </span>
                  <span className="text-xs bg-gray-100 text-gray-700 px-3 py-1 rounded-full">
                    Innovation
                  </span>
                  <span className="text-xs bg-gray-100 text-gray-700 px-3 py-1 rounded-full">
                    Networking
                  </span>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3 pt-2 border-t">
                  <Button variant="outline" className="flex-1 border-2 border-gray-300 text-sm">
                    Save
                  </Button>
                  <Button className="flex-1 bg-[#061B47] hover:bg-[#0a2558] text-white text-sm">
                    Register
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Ads Preview */}
      <section className="py-8 bg-white">
        <div className="container max-w-5xl mx-auto px-4 sm:px-6">
          <div className="aspect-[728/90] border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center bg-gray-50">
            <span className="text-gray-400 text-xs sm:text-sm">Ads Preview (728×90)</span>
          </div>
        </div>
      </section>

      {/* Deals & Opportunities */}
      <section className="py-12 sm:py-16 bg-white">
        <div className="container max-w-5xl mx-auto px-4 sm:px-6">
          {/* Header */}
          <div className="text-center mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3">
              Deals & Opportunities
            </h2>
            <p className="text-sm sm:text-base text-gray-600">
              Exclusive offers, events, and opportunities for our community members
            </p>
          </div>

          {/* Deals Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Deal 1 */}
            <div className="bg-white rounded-xl overflow-hidden shadow-sm border border-gray-200">
              <div className="relative w-full h-48 sm:h-56 m-0 p-0">
                <img
                  src="/Image/professionals.svg"
                  alt="Nigerian Tech Conference 2024"
                  className="w-full h-full object-cover block"
                />
                <div className="absolute top-3 left-3">
                  <span className="bg-red-600 text-white text-xs font-semibold px-3 py-1 rounded">
                    Early Bird 30% Off
                  </span>
                </div>
              </div>
              <div className="p-5">
                <div className="flex items-center gap-2 mb-3">
                  <Calendar className="h-4 w-4 text-gray-600" />
                  <span className="text-xs font-medium text-gray-700">Event</span>
                  <span className="ml-auto bg-[#061B47] text-white text-xs font-semibold px-3 py-1 rounded-full">
                    Featured
                  </span>
                </div>

                <h3 className="font-bold text-lg text-gray-900 mb-2">
                  Nigerian Tech Conference 2024
                </h3>
                <p className="text-sm text-gray-600 mb-4">
                  Join 500+ Nigerian tech professionals for networking, workshops, and keynote sessions.
                </p>

                <div className="space-y-2 mb-4">
                  <div className="flex items-center gap-2 text-sm text-gray-700">
                    <Calendar className="h-4 w-4" />
                    <span>March 15-17, 2024</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-700">
                    <MapPin className="h-4 w-4" />
                    <span>Lagos, Nigeria</span>
                  </div>
                </div>

                <Button className="w-full bg-[#061B47] hover:bg-[#0a2558] text-white">
                  Register Now
                </Button>
              </div>
            </div>

            {/* Deal 2 */}
            <div className="bg-white rounded-xl overflow-hidden shadow-sm border border-gray-200">
              <div className="relative w-full h-48 sm:h-56 m-0 p-0">
                <img
                  src="/Image/professionals.svg"
                  alt="Mentorship Program - Free"
                  className="w-full h-full object-cover block"
                />
                <div className="absolute top-3 left-3">
                  <span className="bg-red-600 text-white text-xs font-semibold px-3 py-1 rounded">
                    100% Free
                  </span>
                </div>
              </div>
              <div className="p-5">
                <div className="flex items-center gap-2 mb-3">
                  <svg className="h-4 w-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                  </svg>
                  <span className="text-xs font-medium text-gray-700">Program</span>
                  <span className="ml-auto bg-green-600 text-white text-xs font-semibold px-3 py-1 rounded-full">
                    New
                  </span>
                </div>

                <h3 className="font-bold text-lg text-gray-900 mb-2">
                  Mentorship Program - Free
                </h3>
                <p className="text-sm text-gray-600 mb-4">
                  Connect with experienced Nigerian professionals in your field for career guidance.
                </p>

                <div className="space-y-2 mb-4">
                  <div className="flex items-center gap-2 text-sm text-gray-700">
                    <Calendar className="h-4 w-4" />
                    <span>Ongoing</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-700">
                    <Globe className="h-4 w-4" />
                    <span>Virtual</span>
                  </div>
                </div>

                <Button className="w-full bg-[#061B47] hover:bg-[#0a2558] text-white">
                  Apply Now
                </Button>
              </div>
            </div>

            {/* Deal 3 */}
            <div className="bg-white rounded-xl overflow-hidden shadow-sm border border-gray-200">
              <div className="relative w-full h-48 sm:h-56 m-0 p-0">
                <img
                  src="/Image/professionals.svg"
                  alt="Professional Development Workshop"
                  className="w-full h-full object-cover block"
                />
                <div className="absolute top-3 left-3">
                  <span className="bg-red-600 text-white text-xs font-semibold px-3 py-1 rounded">
                    Members Only
                  </span>
                </div>
              </div>
              <div className="p-5">
                <div className="flex items-center gap-2 mb-3">
                  <Calendar className="h-4 w-4 text-gray-600" />
                  <span className="text-xs font-medium text-gray-700">Event</span>
                  <span className="ml-auto bg-[#061B47] text-white text-xs font-semibold px-3 py-1 rounded-full">
                    Featured
                  </span>
                </div>

                <h3 className="font-bold text-lg text-gray-900 mb-2">
                  Professional Development Workshop
                </h3>
                <p className="text-sm text-gray-600 mb-4">
                  Exclusive workshop for members focusing on leadership and career advancement.
                </p>

                <div className="space-y-2 mb-4">
                  <div className="flex items-center gap-2 text-sm text-gray-700">
                    <Calendar className="h-4 w-4" />
                    <span>April 5, 2024</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-700">
                    <MapPin className="h-4 w-4" />
                    <span>London, UK</span>
                  </div>
                </div>

                <Button className="w-full bg-[#061B47] hover:bg-[#0a2558] text-white">
                  Register Now
                </Button>
              </div>
            </div>

            {/* Deal 4 */}
            <div className="bg-white rounded-xl overflow-hidden shadow-sm border border-gray-200">
              <div className="relative w-full h-48 sm:h-56 m-0 p-0">
                <img
                  src="/Image/professionals.svg"
                  alt="Business Grant Opportunity"
                  className="w-full h-full object-cover block"
                />
                <div className="absolute top-3 left-3">
                  <span className="bg-red-600 text-white text-xs font-semibold px-3 py-1 rounded">
                    Up to $50,000
                  </span>
                </div>
              </div>
              <div className="p-5">
                <div className="flex items-center gap-2 mb-3">
                  <svg className="h-4 w-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span className="text-xs font-medium text-gray-700">Opportunity</span>
                  <span className="ml-auto bg-green-600 text-white text-xs font-semibold px-3 py-1 rounded-full">
                    New
                  </span>
                </div>

                <h3 className="font-bold text-lg text-gray-900 mb-2">
                  Business Grant Opportunity
                </h3>
                <p className="text-sm text-gray-600 mb-4">
                  Apply for grants up to $50,000 for Nigerian-owned businesses and startups.
                </p>

                <div className="space-y-2 mb-4">
                  <div className="flex items-center gap-2 text-sm text-gray-700">
                    <Calendar className="h-4 w-4" />
                    <span>Deadline: May 31, 2024</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-700">
                    <Globe className="h-4 w-4" />
                    <span>Global</span>
                  </div>
                </div>

                <Button className="w-full bg-[#061B47] hover:bg-[#0a2558] text-white">
                  Apply Now
                </Button>
              </div>
            </div>
          </div>

          {/* View All Opportunities Button */}
          <div className="flex justify-center mt-8">
            <Button variant="outline" className="border-2 border-gray-300 hover:bg-gray-50 px-8">
              View All Opportunities
            </Button>
          </div>
        </div>
      </section>

      {/* Ad Previews - Two Large Ads */}
      <section className="py-8 bg-white">
        <div className="container max-w-5xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {/* Ad 1 */}
            <div className="aspect-[300/600] border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center bg-gray-50">
              <span className="text-gray-400 text-xs sm:text-sm">Ads Preview (300 × 600)</span>
            </div>
            {/* Ad 2 */}
            <div className="aspect-[300/600] border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center bg-gray-50">
              <span className="text-gray-400 text-xs sm:text-sm">Ads Preview (300 × 600)</span>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
