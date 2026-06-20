import logo from "../../assets/logo.png";

export default function AuthLayout({ children }) {
  return (
    <div className="relative min-h-screen overflow-hidden bg-[#050C18]">

      {/* Background */}
      <div className="absolute inset-0">

        {/* Glow */}
        <div className="absolute left-1/2 top-1/2 h-[900px] w-[900px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#2748B4]/20 blur-[180px]" />

        {/* Grid */}
        <div
          className="absolute inset-0 opacity-[0.05]"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255,255,255,.12) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,.12) 1px, transparent 1px)
            `,
            backgroundSize: "70px 70px",
          }}
        />

        {/* Vignette */}
        <div className="absolute inset-0 shadow-[inset_0_0_180px_rgba(0,0,0,.8)]" />

      </div>

      <div className="relative flex min-h-screen flex-col items-center pt-14">

        <img
          src={logo}
          alt="Logo"
          className="mb-10 w-[240px] object-contain"
        />

        {children}

        <p className="mt-auto pb-5 text-sm text-[#9DA3AF]">
          © 2026 Full Impact Ireland. All rights reserved.
        </p>

      </div>

    </div>
  );
}