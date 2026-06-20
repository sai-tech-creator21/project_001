import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";

import AuthLayout from "../components/auth/AuthLayout";
import AuthCard from "../components/auth/AuthCard";
import AuthTabs from "../components/auth/AuthTabs";

export default function ChangePassword() {
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  return (
    <AuthLayout>
      <AuthCard>
        {/* Heading */}
        <h1 className="text-center text-[24px] font-semibold text-white">
          Change Password
        </h1>

        <p className="mt-4 text-center text-[15px] text-[#CFCFCF]">
          Update your password to keep your account secure.
        </p>

        {/* Tabs */}
        <AuthTabs active="forgot" />

        {/* Current Password */}
        <div className="mt-8">
          <label className="mb-2 block text-sm font-medium text-white">
            Current Password
          </label>

          <input
            type="password"
            placeholder="Enter your current password"
            className="h-[50px] w-full rounded-lg border border-[#F8E58E]/70 bg-transparent px-4 text-white placeholder:text-[#7A8599] outline-none transition focus:border-[#F8E58E] focus:shadow-[0_0_18px_rgba(248,229,142,.25)]"
          />

          <div className="mt-2 flex justify-end">
            <button className="text-xs text-[#BEBEBE] hover:text-[#F5DD79]">
              Forgot your current password?
            </button>
          </div>
        </div>

        {/* New Password */}
        <div className="mt-4">
          <label className="mb-2 block text-sm font-medium text-white">
            New Password
          </label>

          <div className="relative">
            <input
              type={showNewPassword ? "text" : "password"}
              placeholder="Enter new password"
              className="h-[50px] w-full rounded-lg border border-white/20 bg-transparent px-4 pr-12 text-white placeholder:text-[#7A8599] outline-none transition focus:border-[#F8E58E]"
            />

            <button
              type="button"
              onClick={() => setShowNewPassword(!showNewPassword)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-[#9CA3AF]"
            >
              {showNewPassword ? (
                <EyeOff size={18} />
              ) : (
                <Eye size={18} />
              )}
            </button>
          </div>

          <p className="mt-2 text-[12px] text-[#BEBEBE]">
            Password must include:
            <span className="ml-1">
              • At least 8 characters • 1 number • 1 special character
            </span>
          </p>
        </div>

        {/* Confirm Password */}
        <div className="mt-4">
          <label className="mb-2 block text-sm font-medium text-white">
            Confirm New Password
          </label>

          <div className="relative">
            <input
              type={showConfirmPassword ? "text" : "password"}
              placeholder="Confirm New Password"
              className="h-[50px] w-full rounded-lg border border-white/20 bg-transparent px-4 pr-12 text-white placeholder:text-[#7A8599] outline-none transition focus:border-[#F8E58E]"
            />

            <button
              type="button"
              onClick={() =>
                setShowConfirmPassword(!showConfirmPassword)
              }
              className="absolute right-4 top-1/2 -translate-y-1/2 text-[#9CA3AF]"
            >
              {showConfirmPassword ? (
                <EyeOff size={18} />
              ) : (
                <Eye size={18} />
              )}
            </button>
          </div>
        </div>

        {/* Buttons */}
        <div className="mt-8 grid grid-cols-2 gap-4">
          <button className="h-[50px] rounded-lg bg-[#22A447] text-[16px] font-semibold text-white transition hover:bg-[#28B04F]">
            Save Changes
          </button>

          <button className="h-[50px] rounded-lg border border-white/20 bg-transparent text-[16px] font-medium text-white transition hover:border-[#F5DD79]">
            Cancel
          </button>
        </div>
      </AuthCard>
    </AuthLayout>
  );
}