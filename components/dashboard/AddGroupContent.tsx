"use client";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import Link from "next/link";

export function AddGroupContent() {
  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-full overflow-x-hidden">
      {/* Page Header */}
      <div className="mb-6">
        <h1 className="text-xl sm:text-2xl font-bold text-gray-900">Add Group</h1>
        <p className="text-xs sm:text-sm text-gray-600 mt-1">
          <Link href="/" className="hover:text-[#061B47]">Home</Link> / 
          <Link href="/dashboard" className="hover:text-[#061B47]"> Dashboard</Link> / Add Group
        </p>
      </div>

      {/* Form Card */}
      <Card className="p-4 sm:p-6 lg:p-8">
        <div className="mb-6">
          <h2 className="text-lg sm:text-xl font-bold text-gray-900">Create New Group</h2>
          <p className="text-xs sm:text-sm text-gray-600 mt-1">
            Fill the form below to create a new group
          </p>
        </div>

        <form className="space-y-6">
          {/* Information Section */}
          <div>
            <h3 className="text-base font-semibold text-gray-900 mb-4">Information</h3>
            
            {/* Name */}
            <div className="mb-4">
              <Label htmlFor="name" className="text-sm font-medium text-gray-700">
                Name
              </Label>
              <Input
                id="name"
                type="text"
                placeholder="Enter group name"
                className="mt-1"
              />
            </div>

            {/* Description */}
            <div className="mb-4">
              <Label htmlFor="description" className="text-sm font-medium text-gray-700">
                Description
              </Label>
              <Textarea
                id="description"
                rows={4}
                placeholder="Enter group description"
                className="mt-1"
              />
            </div>

            {/* Email and Website */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <Label htmlFor="email" className="text-sm font-medium text-gray-700">
                  Email
                </Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="Enter email"
                  className="mt-1"
                />
              </div>
              <div>
                <Label htmlFor="website" className="text-sm font-medium text-gray-700">
                  Website
                </Label>
                <Input
                  id="website"
                  type="url"
                  placeholder="Enter website URL"
                  className="mt-1"
                />
              </div>
            </div>

            {/* Founded and Members */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <Label htmlFor="founded" className="text-sm font-medium text-gray-700">
                  Founded
                </Label>
                <Input
                  id="founded"
                  type="text"
                  placeholder="Enter founded year"
                  className="mt-1"
                />
              </div>
              <div>
                <Label htmlFor="members" className="text-sm font-medium text-gray-700">
                  Members
                </Label>
                <Input
                  id="members"
                  type="text"
                  placeholder="Enter number of members"
                  className="mt-1"
                />
              </div>
            </div>

            {/* Telephone Fields */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <Label htmlFor="telephone1" className="text-sm font-medium text-gray-700">
                  Telephone 1
                </Label>
                <div className="flex gap-2 mt-1">
                  <select className="w-24 rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#061B47] focus:border-transparent">
                    <option>+234</option>
                    <option>+1</option>
                    <option>+44</option>
                    <option>+91</option>
                  </select>
                  <Input
                    id="telephone1"
                    type="tel"
                    placeholder="Enter phone number"
                    className="flex-1"
                  />
                </div>
              </div>
              <div>
                <Label htmlFor="telephone2" className="text-sm font-medium text-gray-700">
                  Telephone 2
                </Label>
                <div className="flex gap-2 mt-1">
                  <select className="w-24 rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#061B47] focus:border-transparent">
                    <option>+234</option>
                    <option>+1</option>
                    <option>+44</option>
                    <option>+91</option>
                  </select>
                  <Input
                    id="telephone2"
                    type="tel"
                    placeholder="Enter phone number"
                    className="flex-1"
                  />
                </div>
              </div>
            </div>

            {/* Telephone 3 & 4 */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <Label htmlFor="telephone3" className="text-sm font-medium text-gray-700">
                  Telephone 3
                </Label>
                <div className="flex gap-2 mt-1">
                  <select className="w-24 rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#061B47] focus:border-transparent">
                    <option>+234</option>
                    <option>+1</option>
                    <option>+44</option>
                    <option>+91</option>
                  </select>
                  <Input
                    id="telephone3"
                    type="tel"
                    placeholder="Enter phone number"
                    className="flex-1"
                  />
                </div>
              </div>
              <div>
                <Label htmlFor="telephone4" className="text-sm font-medium text-gray-700">
                  Telephone 4
                </Label>
                <div className="flex gap-2 mt-1">
                  <select className="w-24 rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#061B47] focus:border-transparent">
                    <option>+234</option>
                    <option>+1</option>
                    <option>+44</option>
                    <option>+91</option>
                  </select>
                  <Input
                    id="telephone4"
                    type="tel"
                    placeholder="Enter phone number"
                    className="flex-1"
                  />
                </div>
              </div>
            </div>

            {/* Keywords */}
            <div className="mb-4">
              <Label htmlFor="keywords" className="text-sm font-medium text-gray-700">
                Keywords
              </Label>
              <Input
                id="keywords"
                type="text"
                placeholder="Separated by comma (,)"
                className="mt-1"
              />
            </div>
          </div>

          {/* Location Section */}
          <div>
            <h3 className="text-base font-semibold text-gray-900 mb-4">Location</h3>
            
            {/* Address 1 & 2 */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <Label htmlFor="address1" className="text-sm font-medium text-gray-700">
                  Address 1
                </Label>
                <Input
                  id="address1"
                  type="text"
                  placeholder=""
                  className="mt-1"
                />
              </div>
              <div>
                <Label htmlFor="address2" className="text-sm font-medium text-gray-700">
                  Address 2
                </Label>
                <Input
                  id="address2"
                  type="text"
                  placeholder=""
                  className="mt-1"
                />
              </div>
            </div>

            {/* Building Name & Area */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <Label htmlFor="building" className="text-sm font-medium text-gray-700">
                  Building Name
                </Label>
                <Input
                  id="building"
                  type="text"
                  placeholder=""
                  className="mt-1"
                />
              </div>
              <div>
                <Label htmlFor="area" className="text-sm font-medium text-gray-700">
                  Area
                </Label>
                <Input
                  id="area"
                  type="text"
                  placeholder=""
                  className="mt-1"
                />
              </div>
            </div>

            {/* City & Nearest Bus Stop */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <Label htmlFor="city" className="text-sm font-medium text-gray-700">
                  City
                </Label>
                <Input
                  id="city"
                  type="text"
                  placeholder=""
                  className="mt-1"
                />
              </div>
              <div>
                <Label htmlFor="busStop" className="text-sm font-medium text-gray-700">
                  Nearest Bus Stop
                </Label>
                <Input
                  id="busStop"
                  type="text"
                  placeholder=""
                  className="mt-1"
                />
              </div>
            </div>

            {/* Zip/Post Code, State, Country */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
              <div>
                <Label htmlFor="zipCode" className="text-sm font-medium text-gray-700">
                  Zip/Post Code
                </Label>
                <Input
                  id="zipCode"
                  type="text"
                  placeholder=""
                  className="mt-1"
                />
              </div>
              <div>
                <Label htmlFor="state" className="text-sm font-medium text-gray-700">
                  State
                </Label>
                <Input
                  id="state"
                  type="text"
                  placeholder=""
                  className="mt-1"
                />
              </div>
              <div>
                <Label htmlFor="country" className="text-sm font-medium text-gray-700">
                  Country
                </Label>
                <select 
                  id="country"
                  className="mt-1 w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#061B47] focus:border-transparent"
                >
                  <option value="">Select</option>
                  <option value="nigeria">Nigeria</option>
                  <option value="usa">United States</option>
                  <option value="uk">United Kingdom</option>
                  <option value="canada">Canada</option>
                </select>
              </div>
            </div>
          </div>

          {/* Contact Person Section */}
          <div>
            <h3 className="text-base font-semibold text-gray-900 mb-4">Contact Person</h3>
            
            {/* Firstname & Lastname */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <Label htmlFor="firstname" className="text-sm font-medium text-gray-700">
                  Firstname
                </Label>
                <Input
                  id="firstname"
                  type="text"
                  placeholder=""
                  className="mt-1"
                />
              </div>
              <div>
                <Label htmlFor="lastname" className="text-sm font-medium text-gray-700">
                  Lastname
                </Label>
                <Input
                  id="lastname"
                  type="text"
                  placeholder=""
                  className="mt-1"
                />
              </div>
            </div>

            {/* Email & Phone */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <Label htmlFor="contactEmail" className="text-sm font-medium text-gray-700">
                  Email
                </Label>
                <Input
                  id="contactEmail"
                  type="email"
                  placeholder=""
                  className="mt-1"
                />
              </div>
              <div>
                <Label htmlFor="phone" className="text-sm font-medium text-gray-700">
                  Phone
                </Label>
                <div className="flex gap-2 mt-1">
                  <select className="w-24 rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#061B47] focus:border-transparent">
                    <option>+234</option>
                    <option>+1</option>
                    <option>+44</option>
                    <option>+91</option>
                  </select>
                  <Input
                    id="phone"
                    type="tel"
                    placeholder=""
                    className="flex-1"
                  />
                </div>
              </div>
            </div>

            {/* City, State, Country */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
              <div>
                <Label htmlFor="contactCity" className="text-sm font-medium text-gray-700">
                  City
                </Label>
                <Input
                  id="contactCity"
                  type="text"
                  placeholder=""
                  className="mt-1"
                />
              </div>
              <div>
                <Label htmlFor="contactState" className="text-sm font-medium text-gray-700">
                  State
                </Label>
                <Input
                  id="contactState"
                  type="text"
                  placeholder=""
                  className="mt-1"
                />
              </div>
              <div>
                <Label htmlFor="contactCountry" className="text-sm font-medium text-gray-700">
                  Country
                </Label>
                <select 
                  id="contactCountry"
                  className="mt-1 w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#061B47] focus:border-transparent"
                >
                  <option value="">Select</option>
                  <option value="nigeria">Nigeria</option>
                  <option value="usa">United States</option>
                  <option value="uk">United Kingdom</option>
                  <option value="canada">Canada</option>
                </select>
              </div>
            </div>
          </div>

          {/* Category Section */}
          <div>
            <h3 className="text-base font-semibold text-gray-900 mb-4">Category</h3>
            <div className="mb-4">
              <Label htmlFor="category" className="text-sm font-medium text-gray-700">
                Category
              </Label>
              <select 
                id="category"
                className="mt-1 w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#061B47] focus:border-transparent"
              >
                <option value="">select</option>
                <option value="business">Business</option>
                <option value="education">Education</option>
                <option value="healthcare">Healthcare</option>
                <option value="technology">Technology</option>
                <option value="other">Other</option>
              </select>
            </div>
          </div>

          {/* Social Links Section */}
          <div>
            <h3 className="text-base font-semibold text-gray-900 mb-4">Social Links</h3>
            
            {/* Facebook & Instagram */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <Label htmlFor="facebook" className="text-sm font-medium text-gray-700">
                  Facebook
                </Label>
                <Input
                  id="facebook"
                  type="url"
                  placeholder="http://m.facebook.com"
                  className="mt-1"
                />
              </div>
              <div>
                <Label htmlFor="instagram" className="text-sm font-medium text-gray-700">
                  Instagram
                </Label>
                <Input
                  id="instagram"
                  type="url"
                  placeholder="http://instagram.com"
                  className="mt-1"
                />
              </div>
            </div>

            {/* X (twitter) & LinkedIn */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <Label htmlFor="twitter" className="text-sm font-medium text-gray-700">
                  X (twitter)
                </Label>
                <Input
                  id="twitter"
                  type="url"
                  placeholder=""
                  className="mt-1"
                />
              </div>
              <div>
                <Label htmlFor="linkedin" className="text-sm font-medium text-gray-700">
                  LinkedIn
                </Label>
                <Input
                  id="linkedin"
                  type="url"
                  placeholder=""
                  className="mt-1"
                />
              </div>
            </div>
          </div>

          {/* Meetings Section */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-base font-semibold text-gray-900">Meetings</h3>
              <Button
                type="button"
                variant="link"
                className="text-[#061B47] text-sm"
              >
                ➕ Add Meeting
              </Button>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
              <div>
                <Label htmlFor="date" className="text-sm font-medium text-gray-700">
                  Date
                </Label>
                <select
                  id="date"
                  className="mt-1 w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#061B47] focus:border-transparent"
                >
                  <option>First</option>
                  <option>Second</option>
                  <option>Third</option>
                  <option>Fourth</option>
                  <option>Last</option>
                </select>
              </div>
              <div>
                <Label htmlFor="day" className="text-sm font-medium text-gray-700">
                  Day
                </Label>
                <select
                  id="day"
                  className="mt-1 w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#061B47] focus:border-transparent"
                >
                  <option>Sunday</option>
                  <option>Monday</option>
                  <option>Tuesday</option>
                  <option>Wednesday</option>
                  <option>Thursday</option>
                  <option>Friday</option>
                  <option>Saturday</option>
                </select>
              </div>
              <div>
                <Label htmlFor="period" className="text-sm font-medium text-gray-700">
                  Period
                </Label>
                <select
                  id="period"
                  className="mt-1 w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#061B47] focus:border-transparent"
                >
                  <option>Every Week</option>
                  <option>Every Month</option>
                  <option>Every Year</option>
                </select>
              </div>
              <div>
                <Label htmlFor="time" className="text-sm font-medium text-gray-700">
                  Time
                </Label>
                <select
                  id="time"
                  className="mt-1 w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#061B47] focus:border-transparent"
                >
                  <option>1:00 am</option>
                  <option>2:00 am</option>
                  <option>3:00 am</option>
                  <option>4:00 am</option>
                  <option>5:00 am</option>
                  <option>6:00 am</option>
                  <option>7:00 am</option>
                  <option>8:00 am</option>
                  <option>9:00 am</option>
                  <option>10:00 am</option>
                  <option>11:00 am</option>
                  <option>12:00 pm</option>
                  <option>1:00 pm</option>
                  <option>2:00 pm</option>
                  <option>3:00 pm</option>
                  <option>4:00 pm</option>
                  <option>5:00 pm</option>
                  <option>6:00 pm</option>
                  <option>7:00 pm</option>
                  <option>8:00 pm</option>
                  <option>9:00 pm</option>
                  <option>10:00 pm</option>
                  <option>11:00 pm</option>
                  <option>12:00 am</option>
                </select>
              </div>
            </div>
          </div>

          {/* Pictures Section */}
          <div>
            <h3 className="text-base font-semibold text-gray-900 mb-4">Pictures</h3>
            
            {/* Logo */}
            <div className="mb-4">
              <Label htmlFor="logo" className="text-sm font-medium text-gray-700">
                Logo
              </Label>
              <div className="mt-1 flex items-center gap-3">
                <Button
                  type="button"
                  variant="outline"
                  className="text-sm"
                >
                  Choose File
                </Button>
                <span className="text-sm text-gray-500">No file chosen</span>
              </div>
            </div>

            {/* Gallery */}
            <div className="mb-4">
              <Label className="text-sm font-medium text-gray-700">
                Gallery
              </Label>
              <div className="mt-2 border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-[#061B47] transition-colors">
                <div className="flex flex-col items-center justify-center">
                  <div className="w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center mb-3">
                    <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <p className="text-sm text-gray-600">
                    Drag and drop images here or click to browse
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Officers Section */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-base font-semibold text-gray-900">Officers</h3>
              <Button
                type="button"
                variant="link"
                className="text-[#061B47] text-sm"
              >
                ➕ Add Officer
              </Button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
              <div>
                <Label htmlFor="officerName" className="text-sm font-medium text-gray-700">
                  Name
                </Label>
                <Input
                  id="officerName"
                  type="text"
                  placeholder=""
                  className="mt-1"
                />
              </div>
              <div>
                <Label htmlFor="officerTitle" className="text-sm font-medium text-gray-700">
                  Title
                </Label>
                <Input
                  id="officerTitle"
                  type="text"
                  placeholder=""
                  className="mt-1"
                />
              </div>
              <div>
                <Label htmlFor="officerImage" className="text-sm font-medium text-gray-700">
                  Image
                </Label>
                <div className="mt-1 flex items-center gap-3">
                  <Button
                    type="button"
                    variant="outline"
                    className="text-sm"
                  >
                    Choose File
                  </Button>
                  <span className="text-sm text-gray-500">No file chosen</span>
                </div>
              </div>
            </div>
          </div>

          {/* Submit Buttons */}
          <div className="flex flex-col sm:flex-row justify-end gap-3 pt-6 border-t">
            <Button
              type="button"
              variant="outline"
              className="w-full sm:w-auto"
              asChild
            >
              <Link href="/dashboard">Close</Link>
            </Button>
            <Button
              type="submit"
              className="bg-[#061B47] hover:bg-[#0a2558] w-full sm:w-auto"
            >
              Submit
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
}
