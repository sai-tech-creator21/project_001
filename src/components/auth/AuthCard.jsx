export default function AuthCard({ children }) {
  return (
    <div
      className="
      w-[656px]
      rounded-xl
      border
      border-[#F8E58E]/20
      bg-[#08111F]/80
      backdrop-blur-md
      px-12
      py-10
      shadow-[0_0_60px_rgba(0,0,0,.35)]
    "
    >
      {children}
    </div>
  );
}