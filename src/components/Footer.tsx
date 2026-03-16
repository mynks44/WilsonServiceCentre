import { Phone, Mail, MapPin, Instagram, Facebook } from "lucide-react";
const Footer = () => {
  return (
    <footer className="bg-black border-t border-white/10">
      <div className="container mx-auto px-6 py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-12">

          {/* Brand */}
          <div>
            <div className="mb-5">
              <span className="font-heading font-black text-3xl text-white tracking-wide">
                WILSON
              </span>
              <div className="font-heading text-xs tracking-[0.35em] text-gray-400 uppercase">
                Service Centre
              </div>
            </div>

            <p className="text-sm text-gray-400 leading-relaxed max-w-xs">
              Toronto's trusted auto repair and maintenance facility for over
              35 years. Reliable service, expert mechanics, and honest pricing.
            </p>



          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading font-semibold text-white mb-5">
              Quick Links
            </h4>

            <ul className="space-y-3">
              {["Home", "About", "Services", "Book Service", "Contact"].map((link) => (
                <li key={link}>
                  <a
                    href={`#${link.toLowerCase().replace(" ", "-")}`}
                    className="text-sm text-gray-400 hover:text-red-500 transition-colors duration-300"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-heading font-semibold text-white mb-5">
              Services
            </h4>

            <ul className="space-y-3">
              {[
                "Oil Change",
                "Tire Services",
                "Diagnostics",
                "Safety Inspection",
                "A/C Recharge",
                "Fluid Flush",
              ].map((service) => (
                <li key={service}>
                  <a
                    href="#services"
                    className="text-sm text-gray-400 hover:text-red-500 transition-colors duration-300"
                  >
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading font-semibold text-white mb-5">
              Contact
            </h4>

            <ul className="space-y-4">

              <li className="flex items-start gap-3 text-sm text-gray-400">
                <MapPin className="h-4 w-4 text-red-500 mt-1 shrink-0" />
                453 Wilson Ave, Toronto, ON
              </li>

              <li>
                <a
                  href="tel:4167818355"
                  className="flex items-center gap-3 text-sm text-gray-400 hover:text-red-500 transition-colors"
                >
                  <Phone className="h-4 w-4 text-red-500 shrink-0" />
                  (416) 781-8355
                </a>
              </li>

              <li>
                <a
                  href="mailto:wilsonservicecentre@yahoo.ca"
                  className="flex items-center gap-3 text-sm text-gray-400 hover:text-red-500 transition-colors"
                >
                  <Mail className="h-4 w-4 text-red-500 shrink-0" />
                  wilsonservicecentre@yahoo.ca
                </a>
              </li>

            </ul>

<div className="flex items-center gap-4 mt-6">
  <a
    href="https://www.instagram.com/wilsonservicecentre/?hl=en"
    target="_blank"
    rel="noopener noreferrer"
    className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:border-red-500 hover:bg-red-500/10 transition-all"
  >
    <Instagram className="h-5 w-5" />
  </a>

  <a
    href="https://www.facebook.com/people/Wilson-Service-Centre/100066416533473/"
    target="_blank"
    rel="noopener noreferrer"
    className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:border-red-500 hover:bg-red-500/10 transition-all"
  >
    <Facebook className="h-5 w-5" />
  </a>
</div>

          </div>

        </div>
      </div>

      {/* Bottom */}
      <div className="border-t border-white/10 py-6">
        <div className="container mx-auto px-6 text-center">
          <p className="text-sm text-gray-500">
            © {new Date().getFullYear()} Wilson Service Centre. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;