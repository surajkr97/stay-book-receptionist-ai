"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { ArrowRight, Mail, Phone, MapPin } from "lucide-react";
import { toast } from "react-toastify";

export default function ContactFormSection() {
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (loading) return;
    setLoading(true);

    const form = e.currentTarget;

    const data = {
      hotel_name: form.hotel_name.value.trim(),
      city: form.city.value.trim(),
      email: form.email.value.trim(),
      phone: form.phone.value.trim(),
      message: form.message.value.trim(),
    };

    if (
      !data.hotel_name ||
      !data.city ||
      !data.email ||
      !data.phone ||
      !data.message
    ) {
      toast.error("Please fill all required fields");
      setLoading(false);
      return;
    }

    const toastId = toast.loading("Sending request...");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      toast.dismiss(toastId);

      if (res.ok) {
        toast.success("Demo request sent successfully!");
        form.reset();
      } else {
        const error = await res.json();
        toast.error(error?.error || "Something went wrong");
      }
    } catch {
      toast.dismiss(toastId);
      toast.error("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="relative">
      <div className="mx-auto max-w-7xl px-6 py-24 lg:px-8 lg:py-32">
        {/* Header */}
        <div className="mx-auto mb-20 max-w-3xl text-center">
          <span className="inline-block rounded-full bg-primary/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-primary">
            Get Started
          </span>
          <h1 className="mt-6 font-serif text-4xl font-bold tracking-tight text-foreground text-balance sm:text-5xl lg:text-6xl">
            Bring <span className="italic text-primary">Voice AI</span> to your hotel
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-lg text-muted-foreground text-pretty">
            See how StayBookVoice answers calls, recovers missed bookings, and
            increases revenue -- automatically.
          </p>
        </div>

        <div className="mx-auto grid max-w-6xl gap-16 lg:grid-cols-5">
          {/* Contact info cards */}
          <div className="flex flex-col gap-6 lg:col-span-2">
            <ContactInfoCard
              icon={Mail}
              title="Email Us"
              detail="hello@staybookvoice.com"
              description="We typically respond within 2 hours"
            />
            <ContactInfoCard
              icon={Phone}
              title="Call Us"
              detail="+91 92203 43123"
              description="Mon - Sat, 9am to 7pm IST"
            />
            <ContactInfoCard
              icon={MapPin}
              title="Visit Us"
              detail="New Delhi, India"
              description="Schedule a meeting at our office"
            />
          </div>

          {/* Form */}
          <div className="rounded-2xl border border-border bg-card p-8 shadow-lg sm:p-10 lg:col-span-3">
            <h3 className="mb-2 font-serif text-2xl font-bold text-foreground">
              Request a Demo
            </h3>
            <p className="mb-8 text-sm text-muted-foreground">
              Fill out the form and our team will get back to you within 24 hours.
            </p>

            <form
              onSubmit={handleSubmit}
              noValidate
              className="flex flex-col gap-5"
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="hotel_name"
                    className="mb-2 block text-sm font-medium text-foreground"
                  >
                    Hotel Name
                  </label>
                  <Input
                    id="hotel_name"
                    name="hotel_name"
                    className="h-12 rounded-lg bg-background"
                    placeholder="e.g. Hotel Paradise"
                    required
                  />
                </div>
                <div>
                  <label
                    htmlFor="city"
                    className="mb-2 block text-sm font-medium text-foreground"
                  >
                    City
                  </label>
                  <Input
                    id="city"
                    name="city"
                    className="h-12 rounded-lg bg-background"
                    placeholder="e.g. New Delhi"
                    required
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="email"
                    className="mb-2 block text-sm font-medium text-foreground"
                  >
                    Work Email
                  </label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    className="h-12 rounded-lg bg-background"
                    placeholder="you@hotel.com"
                    required
                  />
                </div>
                <div>
                  <label
                    htmlFor="phone"
                    className="mb-2 block text-sm font-medium text-foreground"
                  >
                    Phone Number
                  </label>
                  <Input
                    id="phone"
                    name="phone"
                    type="tel"
                    className="h-12 rounded-lg bg-background"
                    placeholder="+91 XXXXX XXXXX"
                    required
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="mb-2 block text-sm font-medium text-foreground"
                >
                  Tell us about your hotel
                </label>
                <Textarea
                  id="message"
                  name="message"
                  placeholder="Number of rooms, daily call volume, challenges you face..."
                  className="min-h-[140px] rounded-lg bg-background"
                  required
                />
              </div>

              <Button
                type="submit"
                size="lg"
                disabled={loading}
                className="h-14 w-full rounded-lg bg-foreground text-base font-medium text-background hover:bg-foreground/90"
              >
                {loading ? "Sending..." : "Request a Demo"}
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactInfoCard({
  icon: Icon,
  title,
  detail,
  description,
}: {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  detail: string;
  description: string;
}) {
  return (
    <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
      <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
        <Icon className="h-5 w-5 text-primary" />
      </div>
      <h4 className="mb-1 font-serif text-lg font-bold text-foreground">{title}</h4>
      <p className="text-base font-medium text-foreground">{detail}</p>
      <p className="mt-1 text-sm text-muted-foreground">{description}</p>
    </div>
  );
}
