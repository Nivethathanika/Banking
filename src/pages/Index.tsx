import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Layout from "@/components/Layout";
import {
  Shield, Clock, Zap, TrendingUp, CreditCard, Home as HomeIcon,
  GraduationCap, PiggyBank, BarChart3, Umbrella, ChevronRight,
  Users, Award, Lock, Star, Quote
} from "lucide-react";
import heroBg from "@/assets/hero-banking.jpg";

const stats = [
  { value: "10M+", label: "Happy Customers" },
  { value: "500+", label: "Branches Nationwide" },
  { value: "25+", label: "Years of Trust" },
  { value: "99.9%", label: "Uptime Guarantee" },
];

const products = [
  { icon: PiggyBank, title: "Savings Account", desc: "Grow your wealth with competitive interest rates and zero hassle.", link: "/accounts" },
  { icon: CreditCard, title: "Credit Cards", desc: "Premium rewards, cashback, and global acceptance.", link: "/services#cards" },
  { icon: HomeIcon, title: "Home Loans", desc: "Make your dream home a reality with flexible EMIs.", link: "/services#loans" },
  { icon: BarChart3, title: "Investments", desc: "Expert-guided mutual funds, SIPs, and wealth management.", link: "/services#investments" },
  { icon: Umbrella, title: "Insurance", desc: "Comprehensive life, health, and asset protection plans.", link: "/services" },
];

const benefits = [
  { icon: Lock, title: "Secure Online Banking", desc: "Bank-grade encryption protects every transaction." },
  { icon: Clock, title: "24/7 Customer Support", desc: "Round-the-clock assistance whenever you need help." },
  { icon: Zap, title: "Quick Transactions", desc: "Instant fund transfers and real-time notifications." },
  { icon: TrendingUp, title: "Competitive Rates", desc: "Industry-leading interest rates on deposits and loans." },
];

const testimonials = [
  { name: "Priya Sharma", role: "Business Owner", text: "EvolveBank transformed how I manage my business finances. Their corporate banking tools are exceptional." },
  { name: "Rajesh Kumar", role: "IT Professional", text: "The mobile app is intuitive and secure. I can do everything from transfers to investments on the go." },
  { name: "Anita Desai", role: "Retired Teacher", text: "Fixed deposits with EvolveBank give me peace of mind. Great rates and reliable service for over 15 years." },
];

const Index = () => {
  return (
    <Layout>
      {/* Hero */}
      <section className="relative overflow-hidden min-h-[600px] flex items-center">
        <div className="absolute inset-0">
          <img src={heroBg} alt="Banking" className="w-full h-full object-cover" />
          <div className="absolute inset-0 gradient-hero opacity-85" />
        </div>
        <div className="relative section-container section-padding text-primary-foreground">
          <div className="max-w-2xl">
            <h1 className="heading-display text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight animate-fade-up">
              Banking You Trust.{" "}
              <span className="text-gradient-gold">Service You Deserve.</span>
            </h1>
            <p className="mt-6 text-lg sm:text-xl opacity-80 leading-relaxed animate-fade-up-delay-1">
              Smart Financial Solutions for Every Stage of Life. Experience secure, seamless, and modern banking.
            </p>
            <div className="mt-8 flex flex-wrap gap-4 animate-fade-up-delay-2">
              <Link to="/apply">
                <Button size="lg" className="gradient-gold text-accent-foreground font-semibold border-0 hover:opacity-90 px-8">
                  Open an Account
                </Button>
              </Link>
              <Link to="/services">
                <Button size="lg" variant="outline" className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 px-8">
                  Explore Services
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-card border-b border-border">
        <div className="section-container px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((s, i) => (
              <div key={i} className="text-center animate-count-up" style={{ animationDelay: `${i * 0.1}s` }}>
                <div className="text-3xl md:text-4xl font-bold text-foreground">{s.value}</div>
                <div className="text-sm text-muted-foreground mt-1">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Products */}
      <section className="section-padding bg-background">
        <div className="section-container">
          <div className="text-center mb-12">
            <h2 className="heading-display text-3xl md:text-4xl font-bold text-foreground">
              Our <span className="text-gradient-gold">Products</span>
            </h2>
            <p className="mt-3 text-muted-foreground max-w-xl mx-auto">
              Comprehensive financial solutions tailored to your needs
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((p, i) => (
              <Link
                key={i}
                to={p.link}
                className="group card-hover bg-card border border-border rounded-xl p-6 flex flex-col"
              >
                <div className="w-12 h-12 rounded-lg gradient-navy flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <p.icon className="h-6 w-6 text-gold" />
                </div>
                <h3 className="text-lg font-semibold text-foreground">{p.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground flex-1">{p.desc}</p>
                <div className="mt-4 text-sm font-medium text-gold flex items-center gap-1 group-hover:gap-2 transition-all">
                  Learn More <ChevronRight className="h-4 w-4" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="section-padding gradient-navy text-primary-foreground">
        <div className="section-container">
          <div className="text-center mb-12">
            <h2 className="heading-display text-3xl md:text-4xl font-bold">
              Why Choose <span className="text-gold">EvolveBank</span>
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((b, i) => (
              <div key={i} className="text-center">
                <div className="w-14 h-14 mx-auto rounded-full bg-gold/15 flex items-center justify-center mb-4">
                  <b.icon className="h-7 w-7 text-gold" />
                </div>
                <h3 className="font-semibold text-lg">{b.title}</h3>
                <p className="mt-2 text-sm opacity-70">{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section-padding bg-background">
        <div className="section-container">
          <div className="text-center mb-12">
            <h2 className="heading-display text-3xl md:text-4xl font-bold text-foreground">
              What Our <span className="text-gradient-gold">Customers Say</span>
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <div key={i} className="bg-card border border-border rounded-xl p-6 card-hover">
                <Quote className="h-8 w-8 text-gold/30 mb-4" />
                <p className="text-muted-foreground text-sm leading-relaxed">{t.text}</p>
                <div className="mt-6 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full gradient-navy flex items-center justify-center text-primary-foreground text-sm font-semibold">
                    {t.name[0]}
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-foreground">{t.name}</div>
                    <div className="text-xs text-muted-foreground">{t.role}</div>
                  </div>
                  <div className="ml-auto flex gap-0.5">
                    {[...Array(5)].map((_, j) => (
                      <Star key={j} className="h-3.5 w-3.5 fill-gold text-gold" />
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="section-padding gradient-gold">
        <div className="section-container text-center">
          <h2 className="heading-display text-3xl md:text-4xl font-bold text-accent-foreground">
            Start Your Financial Journey Today
          </h2>
          <p className="mt-3 text-accent-foreground/70 max-w-lg mx-auto">
            Join millions who trust EvolveBank for their banking needs.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link to="/apply">
              <Button size="lg" className="gradient-navy text-primary-foreground border-0 hover:opacity-90 px-8">
                Open an Account
              </Button>
            </Link>
            <Link to="/support">
              <Button size="lg" variant="outline" className="border-accent-foreground/30 text-accent-foreground hover:bg-accent-foreground/10 px-8">
                Contact Us
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
