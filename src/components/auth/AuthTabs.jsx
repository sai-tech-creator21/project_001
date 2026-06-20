export default function AuthTabs({ active }) {
  const tabClass =
    "h-[44px] rounded-lg border text-[15px] transition";

  const activeClass =
    "bg-[#F5DD79] text-[#08111F] border-[#F5DD79]";

  const inactiveClass =
    "border-white/20 text-white hover:border-[#F5DD79]";

  return (
    <div className="mt-8">

      <p className="mb-4 text-lg text-white">
        Sign in as
      </p>

      <div className="grid grid-cols-3 gap-3">

        <button
          className={`${tabClass} ${
            active === "login"
              ? activeClass
              : inactiveClass
          }`}
        >
          Sign In
        </button>

        <button
          className={`${tabClass} ${
            active === "activate"
              ? activeClass
              : inactiveClass
          }`}
        >
          Activate Account
        </button>

        <button
          className={`${tabClass} ${
            active === "forgot"
              ? activeClass
              : inactiveClass
          }`}
        >
          Forgot Password
        </button>

      </div>

    </div>
  );
}