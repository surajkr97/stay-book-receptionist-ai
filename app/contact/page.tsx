"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { ArrowRight } from "lucide-react";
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
      toast.success("Demo request sent 🚀");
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
    <section
      id="contact"
      className="relative overflow-hidden border-t border-white/5 bg-gradient-to-b from-[#0b0f1a] via-[#0f172a] to-[#0b0f1a]"
    >
      {/* Subtle animated grid */}
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] [background-size:28px_28px]" />

      {/* Soft animated glows */}
      <div className="pointer-events-none absolute -left-40 top-20 h-[420px] w-[420px] animate-pulse rounded-full bg-blue-500/20 blur-[160px]" />
      <div className="pointer-events-none absolute -right-40 bottom-10 h-[420px] w-[420px] animate-pulse rounded-full bg-purple-500/20 blur-[160px] delay-1000" />

      <div className="container relative mx-auto px-4 py-24 lg:py-32">
        <div className="mx-auto max-w-3xl text-center">
          {/* Badge */}
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-sm text-white/90 backdrop-blur">
            🚀 Get Started with StayBookVoice
          </div>

          {/* Heading */}
          <h2 className="mb-4 text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Bring{" "}
            <span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-purple-400 bg-clip-text text-transparent">
              Voice AI
            </span>{" "}
            to Your Hotel
          </h2>

          <p className="mb-12 text-lg text-white/70 sm:text-xl">
            See how StayBookVoice answers calls, recovers missed bookings, and
            increases revenue — automatically.
          </p>

          {/* Form Card */}
          <div className="relative rounded-2xl border border-white/10 bg-white/5 p-6 shadow-2xl backdrop-blur-xl sm:p-8">
            {/* Card glow */}
            <div className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-br from-blue-500/10 via-transparent to-purple-500/10 opacity-60 animate-pulse" />

            <form
              onSubmit={handleSubmit}
              noValidate
              className="relative grid gap-5 text-left"
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <Input
                  name="hotel_name"
                  className="bg-background/80"
                  placeholder="Hotel Name"
                  required
                />
                <Input
                  name="city"
                  className="bg-background/80"
                  placeholder="City"
                  required
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <Input
                  name="email"
                  type="email"
                  className="bg-background/80"
                  placeholder="Work Email"
                  required
                />
                <Input
                  name="phone"
                  type="tel"
                  className="bg-background/80"
                  placeholder="Phone Number"
                  required
                />
              </div>

              <Textarea
                name="message"
                placeholder="Tell us about your hotel (rooms, calls/day, challenges)"
                className="min-h-[120px] bg-background/80"
                required
              />

              <Button
                type="submit"
                size="lg"
                disabled={loading}
                className="group w-full bg-gradient-to-r from-blue-600 via-cyan-600 to-purple-600 text-base text-white transition-all duration-300 hover:scale-[1.02] cursor-pointer"
              >
                {loading ? "Sending..." : "Request a Demo"}
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
