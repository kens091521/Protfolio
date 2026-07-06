interface TraitBoxProps {
  label: string;
  color: "yellow" | "blue" | "pink" | "green";
}

export default function ProjectTraitBox({ label, color }: TraitBoxProps) {

  const colorMap = {
    yellow: "bg-yellow-400 text-black",
    blue: "bg-blue-500 text-white",
    pink: "bg-pink-500 text-white",
    green: "bg-emerald-400 text-black",
  };

  return (
    <div
      className={`
        inline-block
        px-5 py-2
        mb-6
        font-bold
        tracking-widest
        text-xs
        ${colorMap[color]}
      `}
    >
      {label}
    </div>
  );
}