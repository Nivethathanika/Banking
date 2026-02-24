import Layout from "@/components/Layout";
import { Target, Eye, Heart, Users, Shield, Award, TrendingUp, Building } from "lucide-react";

const values = [
  { icon: Shield, title: "Security", desc: "Your financial data is protected with the highest standards of encryption and compliance." },
  { icon: Eye, title: "Transparency", desc: "No hidden charges. Clear communication on all products, fees, and policies." },
  { icon: Heart, title: "Customer-Centric", desc: "Every decision we make starts with our customers' best interests at heart." },
  { icon: TrendingUp, title: "Innovation", desc: "Continuously evolving our technology to deliver seamless banking experiences." },
];

const leaders = [
  { name: "Vikram Mehta", role: "CEO & Managing Director", initials: "VM" },
  { name: "Sonia Kapoor", role: "Chief Financial Officer", initials: "SK" },
  { name: "Arjun Patel", role: "Chief Technology Officer", initials: "AP" },
  { name: "Deepa Nair", role: "Head of Retail Banking", initials: "DN" },
];

const About = () => {
  return (
    <Layout>
      {/* Hero */}
      <section className="gradient-hero text-primary-foreground section-padding">
        <div className="section-container text-center">
          <h1 className="heading-display text-4xl md:text-5xl font-bold animate-fade-up">About <span className="text-gold">EvolveBank</span></h1>
          <p className="mt-4 text-lg opacity-80 max-w-2xl mx-auto animate-fade-up-delay-1">
            Building trust and transforming lives through responsible banking since 1998.
          </p>
        </div>
      </section>

      {/* Who We Are */}
      <section className="section-padding bg-background">
        <div className="section-container grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="heading-display text-3xl font-bold text-foreground">Who <span className="text-gradient-gold">We Are</span></h2>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              EvolveBank is one of India's leading private sector banks, providing a wide range of financial products and services to individuals, businesses, and corporations. With over 500 branches and a robust digital platform, we serve over 10 million customers nationwide.
            </p>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              Our commitment to innovation, transparency, and customer satisfaction has earned us numerous accolades, making us a trusted name in Indian banking.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[
              { icon: Users, val: "10M+", label: "Customers" },
              { icon: Building, val: "500+", label: "Branches" },
              { icon: Award, val: "50+", label: "Awards" },
              { icon: TrendingUp, val: "₹5T+", label: "Assets Managed" },
            ].map((s, i) => (
              <div key={i} className="bg-card border border-border rounded-xl p-6 text-center card-hover">
                <s.icon className="h-8 w-8 text-gold mx-auto mb-2" />
                <div className="text-2xl font-bold text-foreground">{s.val}</div>
                <div className="text-sm text-muted-foreground">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="section-padding gradient-navy text-primary-foreground">
        <div className="section-container grid md:grid-cols-2 gap-12">
          <div className="bg-primary-foreground/5 border border-primary-foreground/10 rounded-xl p-8">
            <Target className="h-10 w-10 text-gold mb-4" />
            <h3 className="text-2xl font-bold mb-3">Our Vision</h3>
            <p className="opacity-80 leading-relaxed">
              To be the most trusted and preferred financial institution, empowering every individual and business to achieve their financial aspirations through innovative and inclusive banking solutions.
            </p>
          </div>
          <div className="bg-primary-foreground/5 border border-primary-foreground/10 rounded-xl p-8">
            <Eye className="h-10 w-10 text-gold mb-4" />
            <h3 className="text-2xl font-bold mb-3">Our Mission</h3>
            <p className="opacity-80 leading-relaxed">
              To deliver world-class banking services with unwavering integrity, cutting-edge technology, and a customer-first approach, while fostering sustainable growth and social responsibility.
            </p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding bg-background">
        <div className="section-container">
          <h2 className="heading-display text-3xl font-bold text-foreground text-center mb-12">
            Our Core <span className="text-gradient-gold">Values</span>
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v, i) => (
              <div key={i} className="bg-card border border-border rounded-xl p-6 text-center card-hover">
                <div className="w-14 h-14 mx-auto rounded-full gradient-navy flex items-center justify-center mb-4">
                  <v.icon className="h-7 w-7 text-gold" />
                </div>
                <h3 className="font-semibold text-foreground text-lg">{v.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="section-padding bg-secondary">
        <div className="section-container">
          <h2 className="heading-display text-3xl font-bold text-foreground text-center mb-12">
            Our <span className="text-gradient-gold">Leadership</span>
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {leaders.map((l, i) => (
              <div key={i} className="bg-card border border-border rounded-xl p-6 text-center card-hover">
                <div className="w-20 h-20 mx-auto rounded-full gradient-navy flex items-center justify-center mb-4 text-primary-foreground text-xl font-bold">
                  {l.initials}
                </div>
                <h3 className="font-semibold text-foreground">{l.name}</h3>
                <p className="text-sm text-muted-foreground">{l.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default About;
