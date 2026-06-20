import { Link } from "react-router-dom";

export default function AuthTabs({ active }) {
  const tabClass = "h-[44px] rounded-lg border text-[15px] transition flex items-center justify-center";
  const activeClass = "bg-[#F5DD79] text-[#08111F] border-[#F5DD79]";
  const inactiveClass = "border-white/20 text-white hover:border-[#F5DD79]";

  return (
    <div className="mt-8">
      <p className="mb-4 text-lg text-white">Sign in as</p>

      <div className="grid grid-cols-3 gap-3">
        <Link
          to="/login"
          className={`${tabClass} ${
            active === "login" ? activeClass : inactiveClass
          }`}
        >
          Sign In
        </Link>

        <Link
          to="/activate"
          className={`${tabClass} ${
            active === "activate" ? activeClass : inactiveClass
          }`}
        >
          Activate Account
        </Link>

        <Link
          to="/forgot-password"
          className={`${tabClass} ${
            active === "forgot" ? activeClass : inactiveClass
          }`}
        >
          Forgot Password
        </Link>
      </div>
    </div>
  );
}