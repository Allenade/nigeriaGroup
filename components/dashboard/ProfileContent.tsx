"use client";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import Link from "next/link";
import { User } from "lucide-react";

export function ProfileContent() {
  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-full overflow-x-hidden">
      {/* Page Header */}
      <div className="mb-6">
        <h1 className="text-xl sm:text-2xl font-bold text-gray-900">My Profile</h1>
        <p className="text-xs sm:text-sm text-gray-600 mt-1">
          <Link href="/" className="hover:text-[#061B47]">Home</Link> / 
          <Link href="/dashboard" className="hover:text-[#061B47]"> Dashboard</Link> / Profile
        </p>
      </div>

      {/* Profile Card */}
      <Card className="p-4 sm:p-6 lg:p-8">
        <form className="space-y-6">
          {/* Profile Image Section */}
          <div className="flex flex-col items-center mb-8">
            <h3 className="text-base font-semibold text-gray-900 mb-4">Profile</h3>
            <div className="flex items-center gap-4">
              <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-full bg-gray-100 flex items-center justify-center border-4 border-gray-200">
                <User className="w-12 h-12 sm:w-16 sm:h-16 text-gray-400" />
              </div>
              <Button
                type="button"
                size="sm"
                className="bg-green-500 hover:bg-green-600 text-white"
              >
                Change
              </Button>
            </div>
          </div>

          {/* Firstname & Lastname */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="firstname" className="text-sm font-medium text-gray-700">
                Firstname
              </Label>
              <Input
                id="firstname"
                type="text"
                defaultValue="John"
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
                defaultValue="Doe"
                className="mt-1"
              />
            </div>
          </div>

          {/* Email & Phone Number */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="email" className="text-sm font-medium text-gray-700">
                Email
              </Label>
              <Input
                id="email"
                type="email"
                defaultValue="johndoe@gmail.com"
                className="mt-1"
              />
            </div>
            <div>
              <Label htmlFor="phone" className="text-sm font-medium text-gray-700">
                Phone Number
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
                  defaultValue="4902484426"
                  className="flex-1"
                />
              </div>
            </div>
          </div>

          {/* City, State, Country */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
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

          {/* Bio */}
          <div>
            <Label htmlFor="bio" className="text-sm font-medium text-gray-700">
              Bio
            </Label>
            <Textarea
              id="bio"
              rows={6}
              placeholder=""
              className="mt-1"
            />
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
              Update
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
}
