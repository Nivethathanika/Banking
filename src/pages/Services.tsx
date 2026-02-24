import Layout from "@/components/Layout";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  User, Building2, Globe, Smartphone, Home, Car, GraduationCap,
  CreditCard, BarChart3, Umbrella, ChevronRight
} from "lucide-react";

const services = [
  { icon: User, title: "Personal Banking", desc: "Savings, current accounts, fixed deposits, and personalized financial planning for individuals.", id: "personal" },
  { icon: Building2, title: "Corporate Banking", desc: "Comprehensive business solutions including trade finance, cash management, and corporate lending.", id: "corporate" },
  { icon: Globe, title: "Internet Banking", desc: "Secure online banking with fund transfers, bill payments, and account management from anywhere.", id: "internet" },
  { icon: Smartphone, title: "Mobile Banking", desc: "Bank on the go with our feature-rich mobile app. UPI, QR payments, and instant transfers.", id: "mobile" },
  { icon: Home, title: "Home Loans", desc: "Flexible home loan options with competitive rates, quick approval, and minimal documentation.", id: "loans" },
  { icon: Car, title: "Auto Loans", desc: "Drive your dream car with easy financing, low EMIs, and fast disbursement.", id: "loans" },
  { icon: GraduationCap, title: "Education Loans", desc: "Invest in your future with education loans covering tuition, living expenses, and more.", id: "loans" },
  { icon: CreditCard, title: "Credit Cards", desc: "Premium credit cards with cashback, travel rewards, dining privileges, and global acceptance.", id: "cards" },
  { icon: BarChart3, title: "Wealth & Investments", desc: "Expert wealth management, mutual funds, SIPs, and portfolio advisory services.", id: "investments" },
  { icon: Umbrella, title: "Insurance", desc: "Life, health, and general insurance products to protect what matters most to you.", id: "insurance" },
];

const Services = () => {
  return (
    <Layout>
      <section className="gradient-hero text-primary-foreground section-padding">
        <div className="section-container text-center">
          <h1 className="heading-display text-4xl md:text-5xl font-bold animate-fade-up">Our <span className="text-gold">Services</span></h1>
          <p className="mt-4 text-lg opacity-80 max-w-2xl mx-auto animate-fade-up-delay-1">
            Comprehensive financial solutions designed to meet every need — personal or professional.
          </p>
        </div>
      </section>

      <section className="section-padding bg-background">
        <div className="section-container">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((s, i) => (
              <div
                key={i}
                id={s.id}
                className="group bg-card border border-border rounded-xl p-6 card-hover flex flex-col"
              >
                <div className="w-12 h-12 rounded-lg gradient-navy flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <s.icon className="h-6 w-6 text-gold" />
                </div>
                <h3 className="text-lg font-semibold text-foreground">{s.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground flex-1">{s.desc}</p>
                <Link to="/apply" className="mt-4 text-sm font-medium text-gold flex items-center gap-1 group-hover:gap-2 transition-all">
                  Get Started <ChevronRight className="h-4 w-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding gradient-gold">
        <div className="section-container text-center">
          <h2 className="heading-display text-3xl font-bold text-accent-foreground">Need Help Choosing?</h2>
          <p className="mt-3 text-accent-foreground/70">Our experts are ready to guide you to the right product.</p>
          <Link to="/support" className="inline-block mt-6">
            <Button size="lg" className="gradient-navy text-primary-foreground border-0 hover:opacity-90 px-8">
              Talk to an Expert
            </Button>
          </Link>
        </div>
      </section>
    </Layout>
  );
};

export default Services;
