"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Mail, Phone, MapPin, Clock } from "lucide-react";
import { api, errorMessage } from "@/lib/api";
import { useI18n } from "@/lib/i18n";

export default function ContactPage() {
  const { t } = useI18n();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [organization, setOrganization] = useState("");
  const [message, setMessage] = useState("");
  const [consent, setConsent] = useState(false);
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState("");

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError("");
    if (!name.trim() || !email.trim() || message.trim().length < 5) {
      setError(t("contact.error"));
      return;
    }
    setStatus("sending");
    try {
      await api.post("/system/contact", {
        name: name.trim(),
        email: email.trim(),
        subject: organization.trim() || undefined,
        message: message.trim(),
        consent,
      });
      setStatus("sent");
      setName("");
      setEmail("");
      setOrganization("");
      setMessage("");
      setConsent(false);
    } catch (caught) {
      setStatus("idle");
      setError(errorMessage(caught));
    }
  };

  return (
    <div className="bg-background text-primary-foreground min-h-screen" id="main-content">
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur-md">
        <div className="flex items-center justify-between px-6 py-4 lg:px-8">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-primary-foreground text-sm font-bold">
              C
            </div>
            <span className="font-heading font-bold text-xl tracking-tight">ClimateOS</span>
            <span className="text-xs uppercase tracking-wider text-muted-foreground">Africa</span>
          </div>
          <div className="flex gap-4">
            <a href="/" className="text-sm font-medium text-muted-foreground hover:text-primary-foreground transition-colors">Home</a>
            <a href="/login" className="px-4 py-2 rounded-lg border border-border text-sm font-medium text-primary-foreground hover:bg-surface transition-colors">Login</a>
          </div>
        </div>
      </nav>

      <section className="py-20 px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary font-semibold text-xs border border-primary/20">
              Contact
            </span>
            <h1 className="text-4xl font-bold text-primary-foreground">Get in Touch</h1>
            <p className="text-lg text-muted-foreground mt-4 max-w-2xl">
              Have questions about ClimateOS Africa? Contact our team for partnership opportunities, demos, or general inquiries.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            <div className="glass-card p-8">
              <h2 className="text-2xl font-bold text-primary-foreground mb-6">Contact Information</h2>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-surface flex items-center justify-center text-primary-foreground border border-border">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-medium text-primary-foreground">Email</h4>
                    <p className="text-sm text-muted-foreground">contact@climateos.example</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-surface flex items-center justify-center text-primary-foreground border border-border">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-medium text-primary-foreground">Phone</h4>
                    <p className="text-sm text-muted-foreground">+254 700 000 000</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-surface flex items-center justify-center text-primary-foreground border border-border">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-medium text-primary-foreground">Office</h4>
                    <p className="text-sm text-muted-foreground">Nairobi, Kenya</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-surface flex items-center justify-center text-primary-foreground border border-border">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-medium text-primary-foreground">Hours</h4>
                    <p className="text-sm text-muted-foreground">Mon-Fri 8:00 AM - 5:00 PM EAT</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="glass-card p-8">
              <h2 className="text-2xl font-bold text-primary-foreground mb-6">{t("contact.formTitle")}</h2>
              {status === "sent" && (
                <p className="mb-4 rounded-xl border border-emerald-400/40 bg-emerald-400/10 p-3 text-sm text-emerald-100" role="status">
                  {t("contact.success")}
                </p>
              )}
              {error && (
                <p className="mb-4 rounded-xl border border-red-400/40 bg-red-400/10 p-3 text-sm text-red-100" role="alert">
                  {error}
                </p>
              )}
              <form className="space-y-4" onSubmit={submit} noValidate>
                <div className="flex flex-col gap-2">
                  <label htmlFor="contact-name" className="text-sm font-medium text-primary-foreground">
                    {t("contact.name")}
                  </label>
                  <Input
                    id="contact-name"
                    autoComplete="name"
                    placeholder="John Doe"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    required
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label htmlFor="contact-email" className="text-sm font-medium text-primary-foreground">
                    {t("contact.email")}
                  </label>
                  <Input
                    id="contact-email"
                    type="email"
                    autoComplete="email"
                    placeholder="john@example.com"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    required
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label htmlFor="contact-organization" className="text-sm font-medium text-primary-foreground">
                    {t("contact.organization")}
                  </label>
                  <Input
                    id="contact-organization"
                    autoComplete="organization"
                    placeholder="Your organization name"
                    value={organization}
                    onChange={(event) => setOrganization(event.target.value)}
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label htmlFor="contact-message" className="text-sm font-medium text-primary-foreground">
                    {t("contact.message")}
                  </label>
                  <textarea
                    id="contact-message"
                    className="input-field h-24"
                    placeholder="How can we help?"
                    rows={4}
                    value={message}
                    onChange={(event) => setMessage(event.target.value)}
                    required
                  />
                </div>
                <label className="flex items-start gap-2 text-xs text-muted-foreground">
                  <input
                    type="checkbox"
                    className="mt-0.5 h-4 w-4 flex-none rounded border border-border"
                    checked={consent}
                    onChange={(event) => setConsent(event.target.checked)}
                  />
                  <span>{t("contact.consent")}</span>
                </label>
                <Button
                  type="submit"
                  className="w-full bg-primary text-primary-foreground hover:bg-primary/90 py-3"
                  disabled={status === "sending"}
                >
                  {status === "sending" ? t("contact.sending") : t("contact.send")}
                </Button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
