import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { Link } from "react-router-dom";
import AuthLayout from "../components/auth/AuthLayout";
import AuthCard from "../components/auth/AuthCard";
import AuthTabs from "../components/auth/AuthTabs";

export default function Login() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <AuthLayout>
      <AuthCard>
        {/* Heading */}
        <h1 className="text-center text-[24px] font-semibold text-white">
          Sign in to your account
        </h1>

        <p className="mt-4 text-center text-[15px] text-[#CFCFCF]">
          Enter your credentials below to continue
        </p>

        {/* Tabs */}
        <AuthTabs active="login" />

        {/* Email */}
        <div className="mt-8">
          <label className="mb-2 block text-sm font-medium text-white">
            Email Address
          </label>

          <input
            type="email"
            placeholder="Enter your email"
            className="h-[50px] w-full rounded-lg border border-[#F8E58E]/70 bg-transparent px-4 text-white placeholder:text-[#7A8599] outline-none transition focus:border-[#F8E58E] focus:shadow-[0_0_18px_rgba(248,229,142,.25)]"
          />
        </div>

        {/* Password */}
        <div className="mt-6">
          <label className="mb-2 block text-sm font-medium text-white">
            Password
          </label>

          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
              className="h-[50px] w-full rounded-lg border border-white/20 bg-transparent px-4 pr-12 text-white placeholder:text-[#7A8599] outline-none transition focus:border-[#F8E58E]"
            />

            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-[#9CA3AF]"
            >
              {showPassword ? (
                <EyeOff size={18} />
              ) : (
                <Eye size={18} />
              )}
            </button>
          </div>
        </div>

        {/* Remember & Forgot */}
        <div className="mt-5 flex items-center justify-between">
          <label className="flex items-center gap-2 text-sm text-[#D1D5DB]">
            <input
              type="checkbox"
              className="h-4 w-4 accent-[#22A447]"
            />
            Keep me signed in
          </label>

          {/* <button className="text-sm text-[#F5DD79] hover:underline">
            Forgot Password?
          </button> */}
          <Link
            to="/forgot-password"
            className="text-sm text-[#F5DD79] hover:underline"
          >
  Forgot Password?
</Link>
        </div>

        {/* Sign In Button */}
        <button
          className="mt-8 h-[50px] w-full rounded-lg bg-[#22A447] text-[16px] font-semibold text-white transition hover:bg-[#28B04F]"
        >
          Sign In →
        </button>

        {/* Footer */}
        <p className="mt-8 text-center text-[13px] leading-6 text-[#BEBEBE]">
          By signing in you agree to our{" "}
          <span className="cursor-pointer text-[#F5DD79] hover:underline">
            Terms of Service
          </span>{" "}
          and{" "}
          <span className="cursor-pointer text-[#F5DD79] hover:underline">
            Privacy Policy
          </span>
          .
        </p>
      </AuthCard>
    </AuthLayout>
  );
}