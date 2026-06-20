export default function AuthCard({ children }) {
  return (
    <div
      className="
        w-full
        max-w-[520px]
        rounded-xl
        border
        border-[#F8E58E]/20
        bg-[#08111F]/80
        backdrop-blur-md
        px-8
        py-6
        shadow-[0_0_60px_rgba(0,0,0,.35)]
      "
    >
      {children}
    </div>
  );
}