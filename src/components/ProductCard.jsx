import Card from "./Card";

export default function ProductCard({
  title,
  description,
  icon: Icon,
  index,
  dark = false,
  iconClassName = "mb-8 text-tangerine",
  iconSize = 36,
  iconStrokeWidth = 1.35,
}) {
  return (
    <Card className={dark ? "dark-card" : ""}>
      {Icon && <Icon className={iconClassName} size={iconSize} strokeWidth={iconStrokeWidth} />}
      {index && <span className="index-mark">{index}</span>}
      <h3 className="card-title">{title}</h3>
      <p className="small-copy mt-5">{description}</p>
    </Card>
  );
}
