import Card from "./Card";

export default function InfoCard({ title, description }) {
  return (
    <Card>
      <h3 className="card-title">{title}</h3>
      <p className="small-copy mt-5">{description}</p>
    </Card>
  );
}
