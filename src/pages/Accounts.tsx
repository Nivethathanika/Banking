import Layout from "@/components/Layout";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";

const accounts = [
  {
    title: "Savings Account",
    subtitle: "For Individuals",
    rate: "7.5%",
    rateLabel: "p.a. Interest Rate",
    features: [
      "Zero balance option available",
      "Free debit card & internet banking",
      "Auto-sweep facility",
      "Instant account opening",
      "Cashback on transactions",
    ],
    highlight: true,
  },
  {
    title: "Current Account",
    subtitle: "For Businesses",
    rate: "₹0",
    rateLabel: "Min. Balance Option",
    features: [
      "Unlimited transactions",
      "Overdraft facility",
      "Free NEFT/RTGS transfers",
      "Dedicated relationship manager",
      "Business analytics dashboard",
    ],
    highlight: false,
  },
  {
    title: "Fixed Deposits",
    subtitle: "Guaranteed Returns",
    rate: "8.25%",
    rateLabel: "p.a. Interest Rate",
    features: [
      "Flexible tenure: 7 days to 10 years",
      "Monthly/quarterly interest payout",
      "Loan against FD available",
      "Auto-renewal option",
      "Senior citizen bonus rate",
    ],
    highlight: false,
  },
  {
    title: "Recurring Deposits",
    subtitle: "Systematic Savings",
    rate: "7.8%",
    rateLabel: "p.a. Interest Rate",
    features: [
      "Start with ₹500/month",
      "Flexible tenure: 6 months to 10 years",
      "Standing instruction facility",
      "Premature withdrawal allowed",
      "Nomination facility",
    ],
    highlight: false,
  },
];

const Accounts = () => {
  return (
    <Layout>
      <section className="gradient-hero text-primary-foreground section-padding">
        <div className="section-container text-center">
          <h1 className="heading-display text-4xl md:text-5xl font-bold animate-fade-up">Accounts & <span className="text-gold">Products</span></h1>
          <p className="mt-4 text-lg opacity-80 max-w-2xl mx-auto animate-fade-up-delay-1">
            Choose from a range of accounts designed to grow your money and simplify your finances.
          </p>
        </div>
      </section>

      <section className="section-padding bg-background">
        <div className="section-container">
          <div className="grid md:grid-cols-2 gap-6">
            {accounts.map((a, i) => (
              <div
                key={i}
                className={`rounded-xl border p-8 card-hover flex flex-col ${
                  a.highlight
                    ? "gradient-navy text-primary-foreground border-gold/30"
                    : "bg-card border-border"
                }`}
              >
                <div className="mb-1 text-sm font-medium opacity-70">{a.subtitle}</div>
                <h3 className="text-2xl font-bold">{a.title}</h3>
                <div className="mt-4">
                  <span className="text-4xl font-bold text-gold">{a.rate}</span>
                  <span className={`text-sm ml-2 ${a.highlight ? "opacity-70" : "text-muted-foreground"}`}>{a.rateLabel}</span>
                </div>
                <ul className="mt-6 space-y-3 flex-1">
                  {a.features.map((f, j) => (
                    <li key={j} className="flex items-center gap-2 text-sm">
                      <Check className="h-4 w-4 text-gold flex-shrink-0" />
                      <span className={a.highlight ? "opacity-85" : "text-muted-foreground"}>{f}</span>
                    </li>
                  ))}
                </ul>
                <Link to="/apply" className="mt-8">
                  <Button
                    className={`w-full ${
                      a.highlight
                        ? "gradient-gold text-accent-foreground border-0 hover:opacity-90"
                        : "gradient-navy text-primary-foreground border-0 hover:opacity-90"
                    }`}
                    size="lg"
                  >
                    Open {a.title}
                  </Button>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Accounts;
