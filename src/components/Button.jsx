import { ArrowUpRight } from "lucide-react";

export default function Button({
  children,
  href = "#plans",
  variant = "primary",
  onClick,
  as = "link",
  type = "button",
  disabled = false,
}) {
  const className = `ghost-button ${variant}`;
  const content = (
    <>
      <span>{children}</span>
      <ArrowUpRight size={18} strokeWidth={1.6} />
    </>
  );

  if (as === "button") {
    return (
      <button className={className} type={type} onClick={onClick} disabled={disabled}>
        {content}
      </button>
    );
  }

  return (
    <a className={className} href={href} onClick={onClick}>
      {content}
    </a>
  );
}
