import "../styles/WhyChooseUs.css";

const points = [
  { title: "Premium Fabric Quality", desc: "Only high-quality fabrics sourced from trusted suppliers." },
  { title: "Latest Fashion Designs", desc: "Trendy styles updated every season." },
  { title: "Affordable Pricing", desc: "Premium fashion at reasonable prices." },
  { title: "Trusted Store", desc: "Loved by hundreds of happy customers." }
];

export default function WhyChooseUs() {
  return (
    <section className="why">
      <h2>Why Choose Us</h2>
      <div className="why-grid">
        {points.map((p, i) => (
          <div className="why-card" key={i}>
            <h3>{p.title}</h3>
            <p>{p.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
