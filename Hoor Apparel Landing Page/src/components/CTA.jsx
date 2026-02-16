import "../styles/CTA.css";

export default function CTA() {
  const phoneNumber = "+919876543210"; // replace with your number
  const whatsappNumber = "919876543210"; // without + symbol
  const shopLocation =
    "https://www.google.com/maps/dir//Hoor+apparel,+ground+floor,+B-344,+main+road,+Mehboob+Nagar,+Jogabai+Extension,+Zakir+Nagar,+Okhla,+New+Delhi,+Delhi+110025/@28.5704192,77.2800512,14z/data=!4m8!4m7!1m0!1m5!1m1!1s0x390ce31d4ed4e2b7:0x7b350553a3d6ea86!2m2!1d77.2817561!2d28.5669602?entry=ttu&g_ep=EgoyMDI2MDIxMS4wIKXMDSoASAFQAw%3D%3D"; // replace with your location

  return (
    <section className="cta">
      <h2>Visit Our Store or Order Now</h2>

      <div className="cta-buttons">
        {/* Call Button */}
        <a href={`tel:${phoneNumber}`}>
          <button>Call Now</button>
        </a>

        {/* WhatsApp Button */}
        <a
          href={`https://wa.me/${whatsappNumber}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          <button className="whatsapp">WhatsApp</button>
        </a>

        {/* Visit Shop (Google Maps) */}
        <a href={shopLocation} target="_blank" rel="noopener noreferrer">
          <button className="outline">Visit Shop</button>
        </a>
      </div>
    </section>
  );
}
