import Link from "next/link";

interface ButtonProps {
  href?: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "outline";
  className?: string;
  onClick?: () => void;
  type?: "button" | "submit";
}

export default function Button({
  href,
  children,
  variant = "primary",
  className = "",
  onClick,
  type = "button",
}: ButtonProps) {
  const baseStyles =
    "inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2";

  const variants = {
    primary:
      "bg-[var(--bleu-roi)] text-white hover:bg-[var(--bleu-roi-dark)] focus:ring-[var(--bleu-roi)]",
    secondary:
      "bg-[var(--brun-pain)] text-white hover:bg-[var(--caramel)] focus:ring-[var(--brun-pain)]",
    outline:
      "border-2 border-[var(--bleu-roi)] text-[var(--bleu-roi)] hover:bg-[var(--bleu-roi)] hover:text-white focus:ring-[var(--bleu-roi)]",
  };

  const combinedClassName = `${baseStyles} ${variants[variant]} ${className}`;

  if (href) {
    return (
      <Link href={href} className={combinedClassName}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} className={combinedClassName}>
      {children}
    </button>
  );
}
