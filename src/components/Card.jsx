export default function Card({ children, className = "" }) {
  return <article className={`gallery-card ${className}`}>{children}</article>;
}
