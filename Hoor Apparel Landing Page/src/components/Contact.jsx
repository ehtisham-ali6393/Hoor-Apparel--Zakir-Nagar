import "../styles/Contact.css";

export default function Contact() {
  return (
    <section className="contact">
      <h2>Contact Us</h2>

      <div className="contact-grid">
        <div>
          <p>
            <strong>Address:</strong> B-344, Main Road, Mehboob Nagar,
            <br /> Jogabai Extension, Zakir Nagar, Okhla,
            <br /> New Delhi
          </p>

          <p>
            <strong>Phone:</strong>{" "}
            <a href="tel:+919876543210">+91 98765 43210</a>
          </p>

          <p>
            <strong>WhatsApp:</strong>{" "}
            <a
              href="https://wa.me/919876543210"
              target="_blank"
              rel="noopener noreferrer"
            >
              +91 98765 43210
            </a>
          </p>

          <p>
            <strong>Hours:</strong> 10 AM – 9 PM
          </p>
        </div>

        <div className="map">
          <iframe
            src="https://www.google.com/maps?q=B-344,Main+Road,Mehboob+Nagar,Jogabai+Extension,Zakir+Nagar,Okhla,New+Delhi&output=embed"
            width="100%"
            height="300"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            title="Shop Location"
          ></iframe>
        </div>
      </div>
    </section>
  );
}
