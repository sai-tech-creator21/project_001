import AuthLayout from "../components/auth/AuthLayout";
import AuthCard from "../components/auth/AuthCard";
import AuthTabs from "../components/auth/AuthTabs";
import mail from "../assets/mail.png";
import { useNavigate } from "react-router-dom";

export default function ForgotPassword() {
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate("/change-password");
  };

  return (
    <AuthLayout>
      <AuthCard>
        {/* Heading */}
        <h1 className="text-center text-[24px] font-semibold text-white">
          Forgot Password?
        </h1>

        <p className="mt-4 text-center text-[15px] text-[#CFCFCF]">
          Choose a secure new password for your account.
        </p>

        {/* Tabs */}
        <AuthTabs active="forgot" />

        {/* Illustration */}
        <div className="mt-10 flex justify-center">
          <img
            src={mail}
            alt="Forgot Password"
            className="w-[95px] object-contain"
          />
        </div>

        {/* Text */}
        <h2 className="mt-6 text-center text-[22px] font-semibold text-white">
          Check Your Email
        </h2>

        <p className="mt-4 text-center text-[15px] leading-7 text-[#CFCFCF]">
          We sent an activation link to{" "}
          <span className="text-white">name@example.com</span>.
          <br />
          Please click the link in the email to set up your account
          <br />
          password and finish activating.
        </p>

        <form onSubmit={handleSubmit}>
          {/* Email */}
          <div className="mt-8">
            <label className="mb-2 block text-sm font-medium text-white">
              Email
            </label>

            <input
              type="email"
              placeholder="Enter your email"
              className="h-[50px] w-full rounded-lg border border-[#F8E58E]/70 bg-transparent px-4 text-white placeholder:text-[#7A8599] outline-none transition focus:border-[#F8E58E] focus:shadow-[0_0_18px_rgba(248,229,142,.25)]"
            />
          </div>

          {/* Button */}
          <button
            type="submit"
            className="mt-8 h-[50px] w-full rounded-lg bg-[#22A447] text-[16px] font-semibold text-white transition hover:bg-[#28B04F]"
          >
            Check Inbox →
          </button>
        </form>

        {/* Footer */}
        <p className="mt-6 text-center text-[14px] text-[#BEBEBE]">
          Didn't get an email?{" "}
          <span className="cursor-pointer text-[#F5DD79] hover:underline">
            Resend
          </span>
        </p>
      </AuthCard>
    </AuthLayout>
  );
}