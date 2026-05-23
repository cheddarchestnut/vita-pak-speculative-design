export default function Badge({ children, tone = "light" }) {
  return <p className={`label ${tone === "dark" ? "text-gallery" : "text-midnight"}`}>{children}</p>;
}
