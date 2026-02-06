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
      {/* Subtle grid */}
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,hsl(0_0%_50%/0.03)_1px,transparent_1px),linear-gradient(to_bottom,hsl(0_0%_50%/0.03)_1px,transparent_1px)] bg-[size:64px_64px]" />

      <div className="relative mx-auto max-w-5xl px-6 py-24 lg:py-32">
        {/* Header */}
        <div className="mb-16 text-center">
          <p className="mb-3 text-sm font-medium uppercase tracking-widest text-primary">
            Get Started
          </p>
          <h2 className="mb-4 text-3xl font-bold tracking-tight text-foreground text-balance sm:text-4xl">
            Bring <span className="text-primary">Voice AI</span> to your hotel
          </h2>
          <p className="mx-auto max-w-xl text-muted-foreground">
            See how StayBookVoice answers calls, recovers missed bookings, and
            increases revenue -- automatically.
          </p>
        </div>

        <div className="grid gap-12 lg:grid-cols-5">
          {/* Contact info */}
          <div className="flex flex-col gap-6 lg:col-span-2">
            <div className="flex gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                <Mail className="h-4 w-4 text-primary" />
              </div>
              <div>
                <p className="text-sm font-medium text-foreground">Email</p>
                <p className="text-sm text-muted-foreground">
                  hello@staybookvoice.com
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                <Phone className="h-4 w-4 text-primary" />
              </div>
              <div>
                <p className="text-sm font-medium text-foreground">Phone</p>
                <p className="text-sm text-muted-foreground">
                  +91 92203 43123
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                <MapPin className="h-4 w-4 text-primary" />
              </div>
              <div>
                <p className="text-sm font-medium text-foreground">Location</p>
                <p className="text-sm text-muted-foreground">
                  New Delhi, India
                </p>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="rounded-xl border border-border/60 bg-card p-6 sm:p-8 lg:col-span-3">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="flex flex-col gap-5"
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <Input
                  name="hotel_name"
                  className="bg-background"
                  placeholder="Hotel Name"
                  required
                />
                <Input
                  name="city"
                  className="bg-background"
                  placeholder="City"
                  required
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <Input
                  name="email"
                  type="email"
                  className="bg-background"
                  placeholder="Work Email"
                  required
                />
                <Input
                  name="phone"
                  type="tel"
                  className="bg-background"
                  placeholder="Phone Number"
                  required
                />
              </div>

              <Textarea
                name="message"
                placeholder="Tell us about your hotel (rooms, calls/day, challenges)"
                className="min-h-[120px] bg-background"
                required
              />

              <Button
                type="submit"
                size="lg"
                disabled={loading}
                className="w-full cursor-pointer rounded-full text-sm font-medium"
              >
                {loading ? "Sending..." : "Request a Demo"}
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
