import Layout from "@/components/Layout";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Phone, MessageCircle, Mail, MapPin, Clock, Headphones } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const faqs = [
  { q: "How do I open a savings account?", a: "You can open a savings account online through our Apply page with just your PAN and Aadhaar. The process takes less than 10 minutes." },
  { q: "What is the minimum balance required?", a: "We offer zero-balance savings accounts. For premium accounts, a minimum quarterly average balance of ₹10,000 is required." },
  { q: "How do I reset my internet banking password?", a: "Visit the Internet Banking login page, click 'Forgot Password', and follow the OTP-based verification process to reset your password securely." },
  { q: "Are online transactions safe?", a: "Absolutely. All transactions are protected with 256-bit SSL encryption, two-factor authentication, and real-time fraud monitoring." },
  { q: "What are the fixed deposit interest rates?", a: "Our FD rates range from 6.5% to 8.25% p.a. depending on tenure. Senior citizens enjoy an additional 0.5% premium." },
  { q: "How do I report a lost or stolen card?", a: "Call our 24/7 helpline at 1800-123-4567 immediately, or block your card instantly through our mobile app." },
];

const channels = [
  { icon: Phone, title: "Call Us", desc: "1800-123-4567 (Toll Free)", sub: "Available 24/7" },
  { icon: MessageCircle, title: "Live Chat", desc: "Chat with our support team", sub: "Response in < 2 min" },
  { icon: Mail, title: "Email Us", desc: "support@evolvebank.com", sub: "Reply within 24 hours" },
  { icon: MapPin, title: "Visit Branch", desc: "Find nearest branch", sub: "500+ locations" },
];

const Support = () => {
  return (
    <Layout>
      <section className="gradient-hero text-primary-foreground section-padding">
        <div className="section-container text-center">
          <h1 className="heading-display text-4xl md:text-5xl font-bold animate-fade-up">Customer <span className="text-gold">Support</span></h1>
          <p className="mt-4 text-lg opacity-80 max-w-xl mx-auto animate-fade-up-delay-1">
            We're here to help. Reach out through any channel — anytime, anywhere.
          </p>
        </div>
      </section>

      {/* Contact Channels */}
      <section className="section-padding bg-background">
        <div className="section-container">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {channels.map((c, i) => (
              <div key={i} className="bg-card border border-border rounded-xl p-6 text-center card-hover">
                <div className="w-14 h-14 mx-auto rounded-full gradient-navy flex items-center justify-center mb-4">
                  <c.icon className="h-7 w-7 text-gold" />
                </div>
                <h3 className="font-semibold text-foreground">{c.title}</h3>
                <p className="text-sm text-foreground mt-1">{c.desc}</p>
                <p className="text-xs text-muted-foreground mt-1">{c.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section id="faq" className="section-padding bg-secondary">
        <div className="section-container max-w-3xl mx-auto">
          <h2 className="heading-display text-3xl font-bold text-foreground text-center mb-10">
            Frequently Asked <span className="text-gradient-gold">Questions</span>
          </h2>
          <Accordion type="single" collapsible className="space-y-3">
            {faqs.map((f, i) => (
              <AccordionItem key={i} value={`faq-${i}`} className="bg-card border border-border rounded-lg px-6">
                <AccordionTrigger className="text-sm font-medium text-foreground hover:no-underline">{f.q}</AccordionTrigger>
                <AccordionContent className="text-sm text-muted-foreground">{f.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* Branch Locator */}
      <section id="branches" className="section-padding bg-background">
        <div className="section-container text-center">
          <MapPin className="h-12 w-12 text-gold mx-auto mb-4" />
          <h2 className="heading-display text-3xl font-bold text-foreground mb-3">Find a Branch Near You</h2>
          <p className="text-muted-foreground max-w-lg mx-auto mb-6">
            With 500+ branches across India, banking is always within reach.
          </p>
          <div className="flex justify-center gap-4">
            <Link to="/support">
              <Button className="gradient-navy text-primary-foreground border-0 hover:opacity-90">
                Locate Branch
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Support;
