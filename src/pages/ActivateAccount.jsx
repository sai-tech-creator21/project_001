import AuthLayout from "../components/auth/AuthLayout";
import AuthCard from "../components/auth/AuthCard";
import AuthTabs from "../components/auth/AuthTabs";
import { Link } from "react-router-dom";

export default function ActivateAccount() {
  return (
    <AuthLayout>
      <AuthCard>
        {/* Heading */}
        <h1 className="text-center text-[24px] font-semibold text-white">
          Activate Your Account
        </h1>

        <p className="mt-4 text-center text-[15px] text-[#CFCFCF]">
          Please enter your details below to activate your account.
        </p>

        {/* Tabs */}
        <AuthTabs active="activate" />

        {/* Reference Number */}
        <div className="mt-8">
          <label className="mb-2 block text-sm font-medium text-white">
            Reference Number / Invitation Code
          </label>

          <input
            type="text"
            placeholder="Reference number"
            className="h-[50px] w-full rounded-lg border border-[#F8E58E]/70 bg-transparent px-4 text-white placeholder:text-[#7A8599] outline-none transition focus:border-[#F8E58E] focus:shadow-[0_0_18px_rgba(248,229,142,.25)]"
          />
        </div>

        {/* Email */}
        <div className="mt-6">
          <label className="mb-2 block text-sm font-medium text-white">
            Email
          </label>

          <input
            type="email"
            placeholder="Enter your email"
            className="h-[50px] w-full rounded-lg border border-white/20 bg-transparent px-4 text-white placeholder:text-[#7A8599] outline-none transition focus:border-[#F8E58E]"
          />
        </div>

        {/* Date of Birth */}
        <div className="mt-6">
          <label className="mb-2 block text-sm font-medium text-white">
            
            Date of Birth
          </label>

          <input
            type="date"
            className="h-[50px] w-full rounded-lg border border-white/20 bg-transparent px-4 text-white outline-none transition focus:border-[#F8E58E]"
          />
        </div>

        {/* Activate Button */}
        <button
          className="mt-8 h-[50px] w-full rounded-lg bg-[#22A447] text-[16px] font-semibold text-white transition hover:bg-[#28B04F]"
        >
          Activate Account →
        </button>

        {/* Footer */}
        <p className="mt-8 text-center text-[13px] text-[#BEBEBE]">
          Already active? {" "}
          {/* <span className="cursor-pointer text-[#F5DD79] hover:underline">
            Sign In
          </span> */}
          <Link
            to="/login"
            className="cursor-pointer text-[#F5DD79] hover:underline"
          >
            Sign In
          </Link>
        </p>
      </AuthCard>
    </AuthLayout>
  );
}