import Layout from "@/components/Layout";
import { Shield, Lock, Eye, Server, Fingerprint, ShieldCheck, CheckCircle2 } from "lucide-react";

const features = [
  { icon: Lock, title: "256-bit SSL Encryption", desc: "All data transmitted between your browser and our servers is encrypted using industry-standard SSL technology." },
  { icon: Fingerprint, title: "Two-Factor Authentication", desc: "An extra layer of security with OTP verification for all transactions and login attempts." },
  { icon: Eye, title: "Real-time Fraud Monitoring", desc: "Advanced AI systems monitor transactions 24/7 to detect and prevent unauthorized activities." },
  { icon: Server, title: "Secure Data Centers", desc: "Our data is hosted in Tier-4 certified data centers with redundant backups and disaster recovery." },
  { icon: ShieldCheck, title: "PCI DSS Compliance", desc: "We comply with the Payment Card Industry Data Security Standard for all card-related transactions." },
  { icon: Shield, title: "RBI Regulated", desc: "Fully regulated by the Reserve Bank of India, ensuring your deposits and data are protected under law." },
];

const policies = [
  "We never share your personal data with third parties without consent.",
  "All passwords are stored using one-way cryptographic hashing.",
  "Session timeouts automatically log you out after inactivity.",
  "Card details are tokenized and never stored on our servers.",
  "Regular third-party security audits ensure continuous compliance.",
  "Instant SMS and email alerts for all account activities.",
];

const Security = () => {
  return (
    <Layout>
      <section className="gradient-hero text-primary-foreground section-padding">
        <div className="section-container text-center">
          <h1 className="heading-display text-4xl md:text-5xl font-bold animate-fade-up">Security & <span className="text-gold">Trust</span></h1>
          <p className="mt-4 text-lg opacity-80 max-w-2xl mx-auto animate-fade-up-delay-1">
            Your security is our top priority. Learn how we protect your money and data.
          </p>
        </div>
      </section>

      <section className="section-padding bg-background">
        <div className="section-container">
          <h2 className="heading-display text-3xl font-bold text-foreground text-center mb-12">
            Security <span className="text-gradient-gold">Features</span>
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f, i) => (
              <div key={i} className="bg-card border border-border rounded-xl p-6 card-hover">
                <div className="w-12 h-12 rounded-lg gradient-navy flex items-center justify-center mb-4">
                  <f.icon className="h-6 w-6 text-gold" />
                </div>
                <h3 className="text-lg font-semibold text-foreground">{f.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding gradient-navy text-primary-foreground">
        <div className="section-container max-w-3xl mx-auto">
          <h2 className="heading-display text-3xl font-bold text-center mb-10">
            Data Protection <span className="text-gold">Policies</span>
          </h2>
          <div className="space-y-4">
            {policies.map((p, i) => (
              <div key={i} className="flex items-start gap-3 bg-primary-foreground/5 border border-primary-foreground/10 rounded-lg p-4">
                <CheckCircle2 className="h-5 w-5 text-gold mt-0.5 flex-shrink-0" />
                <p className="text-sm opacity-85">{p}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="section-padding bg-background">
        <div className="section-container text-center">
          <h2 className="heading-display text-3xl font-bold text-foreground mb-10">
            Trusted & <span className="text-gradient-gold">Certified</span>
          </h2>
          <div className="flex flex-wrap justify-center gap-8">
            {["RBI Regulated", "PCI DSS", "ISO 27001", "SOC 2 Type II"].map((badge, i) => (
              <div key={i} className="bg-card border border-border rounded-xl p-6 w-40 text-center card-hover">
                <Shield className="h-10 w-10 text-gold mx-auto mb-2" />
                <div className="text-sm font-semibold text-foreground">{badge}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Security;
