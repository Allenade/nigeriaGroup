"use client";

import { Button } from "@/components/ui/button";
import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function VerifyPage() {
  const router = useRouter();
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [isLoading, setIsLoading] = useState(false);
  const [resendTimer, setResendTimer] = useState(60);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  // Mock email - in real app, get from auth state/query params
  const email = "emmaE***@gmail.com";

  useEffect(() => {
    // Focus first input on mount
    inputRefs.current[0]?.focus();

    // Countdown timer for resend
    if (resendTimer > 0) {
      const timer = setTimeout(() => setResendTimer(resendTimer - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [resendTimer]);

  const handleChange = (index: number, value: string) => {
    // Only allow numbers and take the last character
    const digit = value.slice(-1);
    if (digit && !/^\d$/.test(digit)) return;

    const newOtp = [...otp];
    newOtp[index] = digit;
    setOtp(newOtp);

    // Auto-focus next input
    if (digit && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData("text").slice(0, 6);
    const digits = pastedData.match(/\d/g);

    if (digits) {
      const newOtp = [...otp];
      digits.forEach((digit, idx) => {
        if (idx < 6) newOtp[idx] = digit;
      });
      setOtp(newOtp);
      inputRefs.current[Math.min(digits.length, 5)]?.focus();
    }
  };

  const handleVerify = async () => {
    const code = otp.join("");
    if (code.length !== 6) return;

    setIsLoading(true);
    
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));
    
    // Navigate to dashboard after verification
    router.push("/dashboard");
  };

  const handleResend = () => {
    if (resendTimer === 0) {
      setResendTimer(60);
      // TODO: Call resend API
      console.log("Resending code...");
    }
  };

  const isComplete = otp.every((digit) => digit !== "");

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8 md:p-12"
      >
        {/* Header */}
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">
            Email Verification
          </h2>
          <p className="text-gray-600 text-sm">
            We sent a verification code to
          </p>
          <p className="text-[#061B47] font-semibold text-sm mt-1">{email}</p>
        </div>

        {/* OTP Input */}
        <div className="mb-6">
          <div className="flex gap-2 justify-center mb-4">
            {otp.map((digit, index) => (
              <input
                key={index}
                ref={(el) => {
                  inputRefs.current[index] = el;
                }}
                type="text"
                inputMode="numeric"
                pattern="\d*"
                maxLength={1}
                value={digit}
                onChange={(e) => handleChange(index, e.target.value)}
                onKeyDown={(e) => handleKeyDown(index, e)}
                onPaste={handlePaste}
                autoComplete="off"
                className={`w-12 h-14 text-center text-2xl font-bold border-2 rounded-lg outline-none transition ${
                  digit
                    ? "border-[#061B47] bg-blue-50"
                    : "border-gray-300 hover:border-gray-400"
                } focus:border-[#061B47] focus:ring-2 focus:ring-[#061B47]/20`}
              />
            ))}
          </div>

          {/* Resend Link */}
          <div className="text-center text-sm">
            <span className="text-gray-600">Didn&apos;t receive code? </span>
            {resendTimer > 0 ? (
              <span className="text-gray-400">
                Resend in {resendTimer}s
              </span>
            ) : (
              <button
                onClick={handleResend}
                className="text-[#061B47] font-semibold hover:underline"
              >
                Resend
              </button>
            )}
          </div>
        </div>

        {/* Verify Button */}
        <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
          <Button
            onClick={handleVerify}
            disabled={!isComplete || isLoading}
            className="w-full bg-[#061B47] hover:bg-[#0a2558] text-white py-3 rounded-lg font-semibold text-base disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? "Verifying..." : "Verify Account"}
          </Button>
        </motion.div>

        {/* Back to Sign In */}
        <div className="mt-6 text-center">
          <Link
            href="/auth/signin"
            className="text-sm text-gray-600 hover:text-[#061B47] transition"
          >
            ← Back to Sign In
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
