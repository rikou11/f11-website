"use client";

import React, { useState } from "react";
import { BrandLogoHorizontal } from "@/components/BrandLogo";
import {
  Gamepad2,
  Wrench,
  Cpu,
  HardDriveDownload,
  CheckCircle2,
  ArrowRight,
  MessageCircle,
  ShieldCheck,
  Zap,
  Sparkles,
  Loader2,
  Send,
} from "lucide-react";

type ServiceType = "stick_drift" | "repair" | "modding" | "game_install";

const SERVICES: {
  id: ServiceType;
  title: string;
  tagline: string;
  desc: string;
  priceHint: string;
  icon: typeof Wrench;
  accent: string;
}[] = [
  {
    id: "stick_drift",
    title: "Stick Drift & Hall Effect",
    tagline: "Zero-Drift Magnetic Upgrades",
    desc: "Permanent Hall Effect & TMR analog stick replacements for PS5 DualSense, PS4, Xbox, and Joy-Con controllers.",
    priceHint: "Fast turnaround",
    icon: Gamepad2,
    accent: "from-blue-500/20 to-cyan-500/10 border-blue-500/30 text-cyan-300",
  },
  {
    id: "repair",
    title: "Hardware & HDMI Repair",
    tagline: "Micro-Soldering & Diagnostics",
    desc: "HDMI port replacement, USB-C charging ports, overheating & liquid metal / thermal paste service, power & board repairs.",
    priceHint: "Precision bench work",
    icon: Wrench,
    accent: "from-cyan-500/20 to-blue-500/10 border-cyan-500/30 text-blue-300",
  },
  {
    id: "modding",
    title: "Console Modding",
    tagline: "Switch OLED / V2 / Lite",
    desc: "Clean Picofly / RP2040 micro-soldered installations, custom firmware setup, and SD card optimization.",
    priceHint: "Clean solder work",
    icon: Cpu,
    accent:
      "from-indigo-500/20 to-cyan-500/10 border-indigo-500/30 text-indigo-300",
  },
  {
    id: "game_install",
    title: "Game Install & Software",
    tagline: "Storage, Firmware & Setup",
    desc: "Custom game library transfers, SD card upgrades, system software recovery, and console performance setup.",
    priceHint: "Ready to play",
    icon: HardDriveDownload,
    accent: "from-sky-500/20 to-indigo-500/10 border-sky-500/30 text-sky-300",
  },
];

const DEVICES = [
  "PS5 DualSense",
  "PS5 Console",
  "PS4 / DualShock 4",
  "Nintendo Switch OLED",
  "Nintendo Switch V2 / Lite",
  "Xbox Series / Controller",
  "PSP / Handheld",
  "Other",
];

export default function PublicSitePage() {
  const [selectedDevice, setSelectedDevice] = useState("PS5 DualSense");
  const [customDevice, setCustomDevice] = useState("");
  const [selectedService, setSelectedService] =
    useState<ServiceType>("stick_drift");
  const [customerName, setCustomerName] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submittedId, setSubmittedId] = useState<string | null>(null);

  const pickServiceAndScroll = (service: ServiceType) => {
    setSelectedService(service);
    setSubmittedId(null);
    const el = document.getElementById("book");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    setError(null);

    const finalDevice =
      selectedDevice === "Other" ? customDevice.trim() : selectedDevice;
    if (!finalDevice) {
      setError("Please enter your device name.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerName: customerName.trim(),
          phone: phone.trim(),
          device: finalDevice,
          serviceType: selectedService,
          notes: notes.trim(),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Could not send request. Please try again.");
        return;
      }
      setSubmittedId(String(data.id ?? "").slice(0, 8).toUpperCase());
      setCustomerName("");
      setPhone("");
      setNotes("");
      setCustomDevice("");
    } catch {
      setError("Network error. Please check your connection and try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#060914] text-slate-100">
      {/* Subtle Concept D Dark Blue / Cyan Atmospheric Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute -top-40 left-1/2 h-[520px] w-[780px] -translate-x-1/2 rounded-full bg-gradient-to-r from-blue-600/20 via-cyan-500/15 to-indigo-600/20 blur-3xl" />
        <div className="absolute bottom-0 right-0 h-[380px] w-[480px] rounded-full bg-cyan-500/10 blur-3xl" />
      </div>

      {/* Navbar */}
      <header className="sticky top-0 z-30 border-b border-[#1e293b]/80 bg-[#060914]/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 py-4">
          <a href="#" className="flex items-center">
            <BrandLogoHorizontal variant="dark" className="h-8 sm:h-9 w-auto" />
          </a>

          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-300">
            <a href="#services" className="transition hover:text-cyan-300">
              Services
            </a>
            <a href="#how-it-works" className="transition hover:text-cyan-300">
              How It Works
            </a>
            <a href="#book" className="transition hover:text-cyan-300">
              Request Repair
            </a>
          </nav>

          <a
            href="#book"
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 px-4 py-2 text-xs sm:text-sm font-semibold text-white shadow-lg shadow-blue-950/50 transition hover:brightness-110 active:scale-95"
          >
            <span>Book Repair</span>
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </header>

      <main>
        {/* Hero Section */}
        <section className="mx-auto max-w-6xl px-4 sm:px-6 pt-14 pb-16 sm:pt-24 sm:pb-24">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3.5 py-1.5 text-xs font-medium text-cyan-300">
                <Sparkles className="h-3.5 w-3.5" />
                <span>Console Repair • Hall Effect • Custom Modding</span>
              </div>

              <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl leading-[1.1]">
                Precision repairs for{" "}
                <span className="bg-gradient-to-r from-blue-400 via-cyan-300 to-blue-500 bg-clip-text text-transparent">
                  every console &amp; controller.
                </span>
              </h1>

              <p className="max-w-xl text-base sm:text-lg text-slate-400 leading-relaxed">
                From permanent Hall Effect stick drift fixes and HDMI
                micro-soldering to Nintendo Switch modding and game setups —
                select what you need in 30 seconds and get a direct WhatsApp
                quote.
              </p>

              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <a
                  href="#book"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-950/60 transition hover:brightness-110 active:scale-95"
                >
                  <span>Start a Repair Request</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href="#services"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#1e293b] bg-[#0b1121] px-6 py-3.5 text-sm font-semibold text-slate-200 transition hover:border-blue-500/50 hover:text-white"
                >
                  Explore Services
                </a>
              </div>

              <div className="grid grid-cols-3 gap-4 pt-6 border-t border-[#1e293b]/80">
                <div>
                  <p className="text-lg sm:text-xl font-bold text-white">
                    Hall Effect
                  </p>
                  <p className="text-xs text-slate-400">Drift-free sticks</p>
                </div>
                <div>
                  <p className="text-lg sm:text-xl font-bold text-cyan-300">
                    WhatsApp
                  </p>
                  <p className="text-xs text-slate-400">Direct updates</p>
                </div>
                <div>
                  <p className="text-lg sm:text-xl font-bold text-blue-400">
                    AED Pricing
                  </p>
                  <p className="text-xs text-slate-400">Clear upfront quote</p>
                </div>
              </div>
            </div>

            {/* Hero Showcase Card */}
            <div className="lg:col-span-5">
              <div className="rounded-3xl border border-[#1e293b] bg-[#0b1121]/90 p-6 shadow-2xl shadow-blue-950/40 space-y-5">
                <div className="flex items-center justify-between border-b border-[#1e293b] pb-4">
                  <div>
                    <p className="text-xs font-mono uppercase tracking-wider text-cyan-400">
                      F11 Bench Status
                    </p>
                    <p className="text-base font-semibold text-white mt-0.5">
                      Supported Platforms
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 text-[11px] font-medium text-emerald-300">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    Accepting Repairs
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  {[
                    { name: "PlayStation 5", sub: "HDMI • Thermal • DualSense" },
                    { name: "Nintendo Switch", sub: "Picofly • OLED • Joy-Con" },
                    { name: "PlayStation 4", sub: "Cleaning • Disc • Power" },
                    { name: "Xbox & Retro", sub: "Stick Drift • USB-C • Mods" },
                  ].map((item) => (
                    <div
                      key={item.name}
                      className="rounded-2xl border border-[#1e293b] bg-[#060914]/80 p-3.5"
                    >
                      <p className="text-sm font-semibold text-white">
                        {item.name}
                      </p>
                      <p className="mt-1 text-[11px] text-slate-400">
                        {item.sub}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="flex items-center justify-between rounded-2xl border border-blue-500/25 bg-gradient-to-r from-blue-600/15 to-cyan-500/10 px-4 py-3 text-xs">
                  <div className="flex items-center gap-2 text-slate-200">
                    <ShieldCheck className="h-4 w-4 text-cyan-400 shrink-0" />
                    <span>Tested before pickup • Digital receipt included</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section
          id="services"
          className="border-t border-[#1e293b]/80 bg-[#0b1121]/40 py-16 sm:py-24"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 space-y-10">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-mono font-semibold uppercase tracking-widest text-cyan-400">
                What We Do
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
                Specialized hardware &amp; software services
              </h2>
              <p className="text-sm sm:text-base text-slate-400">
                Tap any service below to pre-fill your repair request.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {SERVICES.map((svc) => {
                const Icon = svc.icon;
                return (
                  <button
                    key={svc.id}
                    type="button"
                    onClick={() => pickServiceAndScroll(svc.id)}
                    className="group text-left flex flex-col justify-between rounded-2xl border border-[#1e293b] bg-[#0b1121] p-5 transition hover:-translate-y-1 hover:border-cyan-500/50 hover:shadow-xl hover:shadow-blue-950/40"
                  >
                    <div className="space-y-4">
                      <div
                        className={`inline-flex h-11 w-11 items-center justify-center rounded-xl border bg-gradient-to-br ${svc.accent}`}
                      >
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="text-[11px] font-medium text-cyan-400">
                          {svc.tagline}
                        </p>
                        <h3 className="mt-1 text-base font-bold text-white">
                          {svc.title}
                        </h3>
                        <p className="mt-2 text-xs leading-relaxed text-slate-400">
                          {svc.desc}
                        </p>
                      </div>
                    </div>

                    <div className="mt-5 flex items-center justify-between border-t border-[#1e293b] pt-3 text-xs font-medium text-blue-400 group-hover:text-cyan-300">
                      <span>{svc.priceHint}</span>
                      <span className="inline-flex items-center gap-1">
                        Select <ArrowRight className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section id="how-it-works" className="py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 space-y-10">
            <div className="text-center max-w-xl mx-auto space-y-2">
              <p className="text-xs font-mono font-semibold uppercase tracking-widest text-blue-400">
                Simple Process
              </p>
              <h2 className="text-3xl font-bold tracking-tight text-white">
                Fixed in 3 easy steps
              </h2>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              {[
                {
                  step: "01",
                  title: "Select Device & Issue",
                  desc: "Pick your console or controller and tell us what needs repair or modding below.",
                  icon: Zap,
                },
                {
                  step: "02",
                  title: "Direct WhatsApp Quote",
                  desc: "We message you on WhatsApp with clear AED pricing and drop-off timing.",
                  icon: MessageCircle,
                },
                {
                  step: "03",
                  title: "Repair, Test & Pickup",
                  desc: "We repair, thoroughly test your device, and send your digital receipt when ready.",
                  icon: CheckCircle2,
                },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.step}
                    className="rounded-2xl border border-[#1e293b] bg-[#0b1121]/80 p-6 space-y-3"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-bold text-cyan-400">
                        STEP {item.step}
                      </span>
                      <Icon className="h-4 w-4 text-blue-400" />
                    </div>
                    <h3 className="text-base font-bold text-white">
                      {item.title}
                    </h3>
                    <p className="text-xs leading-relaxed text-slate-400">
                      {item.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Interactive Repair Request Form */}
        <section
          id="book"
          className="border-t border-[#1e293b]/80 bg-gradient-to-b from-[#0b1121]/60 to-[#060914] py-16 sm:py-24"
        >
          <div className="mx-auto max-w-3xl px-4 sm:px-6">
            <div className="rounded-3xl border border-[#1e293b] bg-[#0b1121] p-6 sm:p-8 shadow-2xl shadow-blue-950/50">
              <div className="space-y-2 pb-6 border-b border-[#1e293b]">
                <p className="text-xs font-mono font-semibold uppercase tracking-widest text-cyan-400">
                  Book a Repair / Quote
                </p>
                <h2 className="text-2xl sm:text-3xl font-bold text-white">
                  What would you like to repair?
                </h2>
                <p className="text-xs sm:text-sm text-slate-400">
                  Submit your details and we will contact you directly on
                  WhatsApp with a quote.
                </p>
              </div>

              {submittedId ? (
                <div className="py-10 text-center space-y-4">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-emerald-500/40 bg-emerald-500/15 text-emerald-400">
                    <CheckCircle2 className="h-7 w-7" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-xl font-bold text-white">
                      Request Received!
                    </h3>
                    <p className="text-xs font-mono text-cyan-400">
                      Ref #{submittedId}
                    </p>
                    <p className="mx-auto max-w-md pt-1 text-sm text-slate-400">
                      Thanks for reaching out to F11 Repairs. We&apos;ve logged
                      your request and will contact you on WhatsApp shortly.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSubmittedId(null)}
                    className="mt-2 inline-flex items-center gap-2 rounded-xl border border-[#1e293b] bg-[#060914] px-4 py-2.5 text-xs font-semibold text-slate-200 hover:border-blue-500/50"
                  >
                    Submit Another Request
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-6 space-y-6">
                  {/* Step 1: Device Selector */}
                  <div className="space-y-2.5">
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300">
                      1. Choose Your Device
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {DEVICES.map((dev) => {
                        const active = selectedDevice === dev;
                        return (
                          <button
                            key={dev}
                            type="button"
                            onClick={() => setSelectedDevice(dev)}
                            className={`rounded-xl border px-3.5 py-2 text-xs font-medium transition ${
                              active
                                ? "border-cyan-400/70 bg-gradient-to-r from-blue-600/30 to-cyan-500/20 text-white shadow-sm"
                                : "border-[#1e293b] bg-[#060914] text-slate-400 hover:border-slate-700 hover:text-slate-200"
                            }`}
                          >
                            {dev}
                          </button>
                        );
                      })}
                    </div>
                    {selectedDevice === "Other" && (
                      <input
                        required
                        type="text"
                        value={customDevice}
                        onChange={(e) => setCustomDevice(e.target.value)}
                        placeholder="Type your console or controller model..."
                        className="mt-2 w-full rounded-xl border border-[#1e293b] bg-[#060914] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none"
                      />
                    )}
                  </div>

                  {/* Step 2: Service Selector */}
                  <div className="space-y-2.5">
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300">
                      2. Choose Service Type
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {SERVICES.map((svc) => {
                        const Icon = svc.icon;
                        const active = selectedService === svc.id;
                        return (
                          <button
                            key={svc.id}
                            type="button"
                            onClick={() => setSelectedService(svc.id)}
                            className={`flex items-center gap-3 rounded-xl border p-3.5 text-left transition ${
                              active
                                ? "border-cyan-400/70 bg-gradient-to-r from-blue-600/25 to-cyan-500/15 text-white"
                                : "border-[#1e293b] bg-[#060914] text-slate-400 hover:border-slate-700 hover:text-slate-200"
                            }`}
                          >
                            <Icon
                              className={`h-4 w-4 shrink-0 ${
                                active ? "text-cyan-300" : "text-slate-500"
                              }`}
                            />
                            <div>
                              <p className="text-xs font-semibold text-white">
                                {svc.title}
                              </p>
                              <p className="text-[11px] text-slate-400">
                                {svc.tagline}
                              </p>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Step 3: Contact Info */}
                  <div className="space-y-3">
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300">
                      3. Your Contact Details
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <input
                        required
                        type="text"
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        placeholder="Your Name *"
                        className="w-full rounded-xl border border-[#1e293b] bg-[#060914] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none"
                      />
                      <input
                        required
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="WhatsApp Number (e.g. 050 123 4567) *"
                        className="w-full rounded-xl border border-[#1e293b] bg-[#060914] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none"
                      />
                    </div>
                    <textarea
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Describe the issue (e.g. left stick drifting up, broken HDMI port, multiple controllers, games requested)..."
                      className="w-full rounded-xl border border-[#1e293b] bg-[#060914] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none"
                    />
                  </div>

                  {error && (
                    <div className="rounded-xl border border-rose-500/40 bg-rose-950/40 px-4 py-2.5 text-xs text-rose-300">
                      {error}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-950/60 transition hover:brightness-110 active:scale-[0.99] disabled:opacity-60"
                  >
                    {submitting ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <Send className="h-4 w-4" />
                    )}
                    <span>
                      {submitting
                        ? "Sending Request..."
                        : "Submit Repair Request"}
                    </span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-[#1e293b]/80 py-10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6">
          <BrandLogoHorizontal variant="dark" className="h-7 w-auto" />
          <p className="text-xs text-slate-500">
            © {new Date().getFullYear()} F11 Repairs • Console Repair, Stick
            Drift &amp; Modding
          </p>
        </div>
      </footer>
    </div>
  );
}
