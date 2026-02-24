import { Link } from "react-router-dom";
import { Shield, Phone, Mail, MapPin, Facebook, Twitter, Linkedin, Instagram } from "lucide-react";

const Footer = () => {
  return (
    <footer className="gradient-navy text-primary-foreground">
      <div className="section-container section-padding">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gold/20">
                <Shield className="h-5 w-5 text-gold" />
              </div>
              <span className="text-xl font-bold">
                Evolve<span className="text-gold">Bank</span>
              </span>
            </div>
            <p className="text-sm opacity-70 leading-relaxed mb-6">
              Trusted banking solutions for individuals and businesses. Building financial futures since 1998.
            </p>
            <div className="flex gap-3">
              {[Facebook, Twitter, Linkedin, Instagram].map((Icon, i) => (
                <a key={i} href="#" className="p-2 rounded-lg bg-primary-foreground/10 hover:bg-gold/20 transition-colors">
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4 text-gold">Quick Links</h4>
            <ul className="space-y-3 text-sm opacity-70">
              {[
                { label: "About Us", path: "/about" },
                { label: "Services", path: "/services" },
                { label: "Accounts", path: "/accounts" },
                { label: "Apply Online", path: "/apply" },
                { label: "Security", path: "/security" },
              ].map((l) => (
                <li key={l.label}>
                  <Link to={l.path} className="hover:text-gold transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-semibold mb-4 text-gold">Support</h4>
            <ul className="space-y-3 text-sm opacity-70">
              {[
                { label: "Help Center", path: "/support" },
                { label: "FAQs", path: "/support#faq" },
                { label: "Branch Locator", path: "/support#branches" },
                { label: "Grievance Redressal", path: "/support" },
              ].map((l) => (
                <li key={l.label}>
                  <Link to={l.path} className="hover:text-gold transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4 text-gold">Contact Us</h4>
            <ul className="space-y-3 text-sm opacity-70">
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-gold" />
                1800-123-4567 (Toll Free)
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-gold" />
                support@evolvebank.com
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="h-4 w-4 text-gold mt-0.5" />
                EvolveBank Tower, Financial District, Mumbai 400001
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-primary-foreground/10 flex flex-col md:flex-row justify-between items-center gap-4 text-sm opacity-60">
          <p>© 2026 EvolveBank. All rights reserved.</p>
          <div className="flex gap-6">
            <Link to="/security" className="hover:text-gold transition-colors">Privacy Policy</Link>
            <Link to="/security" className="hover:text-gold transition-colors">Terms of Service</Link>
            <Link to="/security" className="hover:text-gold transition-colors">Cookie Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
