import Card from "./Card";
import { Quote } from "../utils/iconMap";

export default function TestimonialCard({ quote, text }) {
  return (
    <Card className="dark-card">
      <Quote className="mb-8 text-tangerine" strokeWidth={1.2} />
      <h3 className="card-title">“{quote}”</h3>
      <p className="small-copy mt-5">{text}</p>
    </Card>
  );
}
