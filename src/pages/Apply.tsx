import { useState } from "react";
import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Check, Shield } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const steps = ["Personal Info", "Account Type", "Verification", "Review"];

const Apply = () => {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({
    fullName: "", email: "", phone: "", dob: "", pan: "",
    accountType: "", address: "", city: "", pin: "", agree: false,
  });
  const { toast } = useToast();

  const updateField = (field: string, value: string | boolean) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const next = () => {
    if (step < steps.length - 1) setStep(step + 1);
    else {
      toast({ title: "Application Submitted!", description: "We'll contact you within 24 hours." });
      setStep(0);
      setForm({ fullName: "", email: "", phone: "", dob: "", pan: "", accountType: "", address: "", city: "", pin: "", agree: false });
    }
  };

  return (
    <Layout>
      <section className="gradient-hero text-primary-foreground section-padding">
        <div className="section-container text-center">
          <h1 className="heading-display text-4xl md:text-5xl font-bold animate-fade-up">Apply <span className="text-gold">Online</span></h1>
          <p className="mt-4 text-lg opacity-80 max-w-xl mx-auto animate-fade-up-delay-1">
            Open your account in minutes with our simple and secure application process.
          </p>
        </div>
      </section>

      <section className="section-padding bg-background">
        <div className="section-container max-w-2xl mx-auto">
          {/* Progress */}
          <div className="flex items-center justify-between mb-10">
            {steps.map((s, i) => (
              <div key={i} className="flex items-center gap-2">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold transition-colors ${
                  i <= step ? "gradient-navy text-primary-foreground" : "bg-muted text-muted-foreground"
                }`}>
                  {i < step ? <Check className="h-4 w-4" /> : i + 1}
                </div>
                <span className="hidden sm:inline text-sm text-muted-foreground">{s}</span>
                {i < steps.length - 1 && <div className={`hidden sm:block w-12 h-0.5 mx-2 ${i < step ? "bg-gold" : "bg-border"}`} />}
              </div>
            ))}
          </div>

          <div className="bg-card border border-border rounded-xl p-8">
            {step === 0 && (
              <div className="space-y-4">
                <h3 className="text-xl font-semibold text-foreground mb-4">Personal Information</h3>
                <div>
                  <Label htmlFor="fullName">Full Name</Label>
                  <Input id="fullName" value={form.fullName} onChange={(e) => updateField("fullName", e.target.value)} placeholder="Enter your full name" className="mt-1" />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" type="email" value={form.email} onChange={(e) => updateField("email", e.target.value)} placeholder="you@email.com" className="mt-1" />
                  </div>
                  <div>
                    <Label htmlFor="phone">Phone</Label>
                    <Input id="phone" value={form.phone} onChange={(e) => updateField("phone", e.target.value)} placeholder="+91 XXXXX XXXXX" className="mt-1" />
                  </div>
                </div>
                <div>
                  <Label htmlFor="dob">Date of Birth</Label>
                  <Input id="dob" type="date" value={form.dob} onChange={(e) => updateField("dob", e.target.value)} className="mt-1" />
                </div>
              </div>
            )}

            {step === 1 && (
              <div className="space-y-4">
                <h3 className="text-xl font-semibold text-foreground mb-4">Select Account Type</h3>
                <Select value={form.accountType} onValueChange={(v) => updateField("accountType", v)}>
                  <SelectTrigger><SelectValue placeholder="Choose account type" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="savings">Savings Account</SelectItem>
                    <SelectItem value="current">Current Account</SelectItem>
                    <SelectItem value="fd">Fixed Deposit</SelectItem>
                    <SelectItem value="rd">Recurring Deposit</SelectItem>
                  </SelectContent>
                </Select>
                <div>
                  <Label htmlFor="pan">PAN Number</Label>
                  <Input id="pan" value={form.pan} onChange={(e) => updateField("pan", e.target.value.toUpperCase())} placeholder="ABCDE1234F" maxLength={10} className="mt-1" />
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-4">
                <h3 className="text-xl font-semibold text-foreground mb-4">Address Verification</h3>
                <div>
                  <Label htmlFor="address">Address</Label>
                  <Input id="address" value={form.address} onChange={(e) => updateField("address", e.target.value)} placeholder="Street address" className="mt-1" />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="city">City</Label>
                    <Input id="city" value={form.city} onChange={(e) => updateField("city", e.target.value)} placeholder="City" className="mt-1" />
                  </div>
                  <div>
                    <Label htmlFor="pin">PIN Code</Label>
                    <Input id="pin" value={form.pin} onChange={(e) => updateField("pin", e.target.value)} placeholder="400001" maxLength={6} className="mt-1" />
                  </div>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-4">
                <h3 className="text-xl font-semibold text-foreground mb-4">Review & Submit</h3>
                <div className="bg-secondary rounded-lg p-4 space-y-2 text-sm">
                  <div className="flex justify-between"><span className="text-muted-foreground">Name</span><span className="font-medium text-foreground">{form.fullName || "—"}</span></div>
                  <div className="flex justify-between"><span className="text-muted-foreground">Email</span><span className="font-medium text-foreground">{form.email || "—"}</span></div>
                  <div className="flex justify-between"><span className="text-muted-foreground">Phone</span><span className="font-medium text-foreground">{form.phone || "—"}</span></div>
                  <div className="flex justify-between"><span className="text-muted-foreground">Account</span><span className="font-medium text-foreground capitalize">{form.accountType || "—"}</span></div>
                  <div className="flex justify-between"><span className="text-muted-foreground">City</span><span className="font-medium text-foreground">{form.city || "—"}</span></div>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Shield className="h-4 w-4 text-gold" />
                  Your information is encrypted and secure.
                </div>
              </div>
            )}

            <div className="mt-8 flex justify-between">
              {step > 0 && (
                <Button variant="outline" onClick={() => setStep(step - 1)}>Back</Button>
              )}
              <Button onClick={next} className="gradient-navy text-primary-foreground border-0 hover:opacity-90 ml-auto">
                {step === steps.length - 1 ? "Submit Application" : "Continue"}
              </Button>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Apply;
