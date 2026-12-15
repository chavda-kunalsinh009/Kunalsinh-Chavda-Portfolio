import { FaWhatsapp } from "react-icons/fa6";
import { whatsappLink } from "@/lib/contact";

export default function FloatingWhatsApp() {
  return (
    <a
      href={whatsappLink("Hi Kunalsinh, I found your portfolio and I'm interested in your SEO services. Can we talk?")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="wa-float hidden max-md:flex items-center justify-center"
    >
      <FaWhatsapp className="w-7 h-7" />
    </a>
  );
}
