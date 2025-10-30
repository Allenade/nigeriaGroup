"use client";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Link from "next/link";

export function ChangePasswordContent() {
  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-full overflow-x-hidden">
      {/* Page Header */}
      <div className="mb-6">
        <h1 className="text-xl sm:text-2xl font-bold text-gray-900">Change Password</h1>
        <p className="text-xs sm:text-sm text-gray-600 mt-1">
          <Link href="/" className="hover:text-[#061B47]">Home</Link> / 
          <Link href="/dashboard" className="hover:text-[#061B47]"> Dashboard</Link> / Change Password
        </p>
      </div>

      {/* Change Password Card */}
      <Card className="p-4 sm:p-6 lg:p-8">
        <form className="space-y-6">
          {/* Title */}
          <div className="text-center mb-8">
            <h2 className="text-xl font-semibold text-gray-900">Change Password</h2>
          </div>

          {/* Current Password */}
          <div>
            <Label htmlFor="currentPassword" className="text-sm font-medium text-gray-700">
              Current Password
            </Label>
            <Input
              id="currentPassword"
              type="password"
              placeholder="******"
              className="mt-1"
            />
          </div>

          {/* New Password */}
          <div>
            <Label htmlFor="newPassword" className="text-sm font-medium text-gray-700">
              New Password
            </Label>
            <Input
              id="newPassword"
              type="password"
              placeholder="******"
              className="mt-1"
            />
          </div>

          {/* Confirm New Password */}
          <div>
            <Label htmlFor="confirmPassword" className="text-sm font-medium text-gray-700">
              Confirm New Password
            </Label>
            <Input
              id="confirmPassword"
              type="password"
              placeholder="******"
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
