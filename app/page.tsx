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
  MapPin,
  Truck,
  Sliders,
  HelpCircle,
} from "lucide-react";

type ServiceType = "stick_drift" | "repair" | "modding" | "game_install";

const SERVICES: {
  id: ServiceType;
  badge: string;
  title: string;
  tagline: string;
  desc: string;
  priceHint: string;
  icon: typeof Wrench;
  accent: string;
  featured?: boolean;
}[] = [
  {
    id: "stick_drift",
    badge: "Most Popular",
    title: "Stick Drift • TMR & Hall Effect",
    tagline: "Permanent Magnetic Analog Upgrades",
    desc: "End stick drift permanently on PS5 DualSense, DualSense Edge, PS4, Xbox & Switch controllers with calibrated TMR or Hall Effect sticks.",
    priceHint: "Precision calibrated",
    icon: Gamepad2,
    accent: "from-cyan-500/25 to-blue-500/15 border-cyan-400/40 text-cyan-300",
    featured: true,
  },
  {
    id: "modding",
    badge: "Custom Builds",
    title: "Custom Controller & Console Mods",
    tagline: "Clicky Triggers, Paddles & Switch Mods",
    desc: "Mouse-click bumpers & triggers, back paddles, custom shells, upgraded batteries, plus clean Picofly Nintendo Switch OLED/V2/Lite modding.",
    priceHint: "Tailored to your setup",
    icon: Sliders,
    accent:
      "from-indigo-500/20 to-cyan-500/10 border-indigo-500/35 text-indigo-300",
  },
  {
    id: "repair",
    badge: "Bench Work",
    title: "Console & Hardware Repairs",
    tagline: "HDMI Ports, Thermal & Micro-Soldering",
    desc: "PS5 / PS4 HDMI port replacements, overheating & liquid metal / thermal paste service, USB-C charging ports, and controller board fixes.",
    priceHint: "Full diagnostics",
    icon: Wrench,
    accent: "from-blue-500/20 to-cyan-500/10 border-blue-500/35 text-blue-300",
  },
  {
    id: "game_install",
    badge: "Software",
    title: "Game Installs & Software Setup",
    tagline: "Storage, CFW & Optimization",
    desc: "SD card configuration, game library transfers, firmware updates, and console software recovery so your system is ready to play.",
    priceHint: "Plug & play",
    icon: HardDriveDownload,
    accent: "from-sky-500/20 to-indigo-500/10 border-sky-500/35 text-sky-300",
  },
];

const DEVICES = [
  "PS5 DualSense",
  "PS5 DualSense Edge",
  "PS4 DualShock 4",
  "Xbox Series / Elite Controller",
  "Nintendo Switch Joy-Con / Pro",
  "PS5 Console",
  "Nintendo Switch OLED / V2",
  "PS4 / Other Console",
  "Other",
];

const EMIRATES = [
  "Dubai",
  "Abu Dhabi",
  "Sharjah",
  "Ajman",
  "Ras Al Khaimah",
  "Fujairah",
  "Umm Al Quwain",
];

const FAQS = [
  {
    q: "Why upgrade to TMR or Hall Effect instead of regular sticks?",
    a: "Standard PS5 & Xbox potentiometers wear out physically from friction, causing drift again in months. TMR (Tunnel Magnetoresistance) and Hall Effect modules use contactless magnets for ultra-high precision, lower power draw, and virtually zero drift.",
  },
  {
    q: "I'm outside Dubai (Abu Dhabi, Sharjah, Ajman, etc.) — can you still fix my controller?",
    a: "Yes! We operate from Dubai and offer convenient door-to-door courier collection and return shipping across all 7 Emirates in the UAE.",
  },
  {
    q: "Do you calibrate the sticks after soldering?",
    a: "Every controller is software-calibrated for center accuracy and circularity error, then stress-tested on gamepad diagnostics before it leaves our bench.",
  },
  {
    q: "Can I send multiple controllers or consoles together?",
    a: "Absolutely — just mention the quantity in the notes box below and we'll give you a combined quote on WhatsApp with a single pickup/delivery.",
  },
];

export default function PublicSitePage() {
  const [selectedDevice, setSelectedDevice] = useState("PS5 DualSense");
  const [customDevice, setCustomDevice] = useState("");
  const [selectedService, setSelectedService] =
    useState<ServiceType>("stick_drift");
  const [emirate, setEmirate] = useState("Dubai");
  const [deliveryPref, setDeliveryPref] = useState<"pickup" | "dropoff">(
    "pickup"
  );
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

    const locationTag = `[${emirate} • ${
      deliveryPref === "pickup" ? "Collection & Shipping" : "Dubai Drop-off"
    }]`;
    const combinedNotes = notes.trim()
      ? `${locationTag} ${notes.trim()}`
      : locationTag;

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
          notes: combinedNotes,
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
        <div className="absolute -top-40 left-1/2 h-[540px] w-[820px] -translate-x-1/2 rounded-full bg-gradient-to-r from-blue-600/20 via-cyan-500/15 to-indigo-600/20 blur-3xl" />
        <div className="absolute bottom-0 right-0 h-[380px] w-[480px] rounded-full bg-cyan-500/10 blur-3xl" />
      </div>

      {/* Top UAE Coverage Strip */}
      <div className="border-b border-[#1e293b]/70 bg-[#0b1121]/90 px-4 py-2 text-center text-[11px] sm:text-xs text-slate-300">
        <span className="inline-flex flex-wrap items-center justify-center gap-x-3 gap-y-1">
          <span className="inline-flex items-center gap-1 text-cyan-300 font-medium">
            <MapPin className="h-3.5 w-3.5" />
            Based in Dubai, UAE
          </span>
          <span className="text-slate-600">•</span>
          <span className="inline-flex items-center gap-1">
            <Truck className="h-3.5 w-3.5 text-blue-400" />
            Door-to-Door Collection &amp; Shipping Across All 7 Emirates
          </span>
        </span>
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
            <a href="#uae-shipping" className="transition hover:text-cyan-300">
              UAE Delivery
            </a>
            <a href="#faq" className="transition hover:text-cyan-300">
              FAQ
            </a>
            <a href="#book" className="transition hover:text-cyan-300">
              Book Repair
            </a>
          </nav>

          <a
            href="#book"
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 px-4 py-2 text-xs sm:text-sm font-semibold text-white shadow-lg shadow-blue-950/50 transition hover:brightness-110 active:scale-95"
          >
            <span>Fix My Controller</span>
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </header>

      <main>
        {/* Hero Section — Stick Drift, TMR & Custom Controller Mods Focus */}
        <section className="mx-auto max-w-6xl px-4 sm:px-6 pt-12 pb-16 sm:pt-20 sm:pb-24">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3.5 py-1.5 text-xs font-medium text-cyan-300">
                <Sparkles className="h-3.5 w-3.5" />
                <span>TMR &amp; Hall Effect Stick Drift Specialists • Dubai &amp; UAE</span>
              </div>

              <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl leading-[1.08]">
                Fix Stick Drift{" "}
                <span className="bg-gradient-to-r from-blue-400 via-cyan-300 to-blue-500 bg-clip-text text-transparent">
                  for Good
                </span>{" "}
                with TMR &amp; Custom Mods.
              </h1>

              <p className="max-w-xl text-base sm:text-lg text-slate-400 leading-relaxed">
                Upgrade your PS5 DualSense, PS4, Xbox, or Switch controller with
                precision contactless <strong className="text-slate-200">TMR &amp; Hall Effect</strong>{" "}
                joysticks, custom clicky triggers, and paddles — plus full
                console &amp; HDMI repairs. Based in{" "}
                <strong className="text-slate-200">Dubai</strong> with courier
                collection &amp; delivery across the entire{" "}
                <strong className="text-cyan-300">UAE</strong>.
              </p>

              <div className="flex flex-col sm:flex-row gap-3 pt-1">
                <a
                  href="#book"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-950/60 transition hover:brightness-110 active:scale-95"
                >
                  <span>Book Stick Drift / Mod Repair</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href="#services"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#1e293b] bg-[#0b1121] px-6 py-3.5 text-sm font-semibold text-slate-200 transition hover:border-blue-500/50 hover:text-white"
                >
                  See All Repairs
                </a>
              </div>

              <div className="grid grid-cols-3 gap-4 pt-6 border-t border-[#1e293b]/80">
                <div>
                  <p className="text-base sm:text-xl font-bold text-cyan-300">
                    TMR / Hall
                  </p>
                  <p className="text-xs text-slate-400">Zero-drift modules</p>
                </div>
                <div>
                  <p className="text-base sm:text-xl font-bold text-white">
                    All 7 Emirates
                  </p>
                  <p className="text-xs text-slate-400">Pickup &amp; shipping</p>
                </div>
                <div>
                  <p className="text-base sm:text-xl font-bold text-blue-400">
                    Custom Mods
                  </p>
                  <p className="text-xs text-slate-400">Clicks, paddles &amp; consoles</p>
                </div>
              </div>
            </div>

            {/* Hero Visual Card with Restyled TMR Modules */}
            <div className="lg:col-span-5">
              <div className="relative overflow-hidden rounded-3xl border border-[#1e293b] bg-[#0b1121] p-4 sm:p-5 shadow-2xl shadow-blue-950/50">
                <div className="relative overflow-hidden rounded-2xl border border-cyan-500/20 bg-[#060914]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/tmr-sticks-hero.jpg"
                    alt="TMR and Hall Effect magnetic analog joystick modules installed by F11 Repairs Dubai"
                    className="h-72 sm:h-80 w-full object-cover"
                  />
                  <div className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full border border-cyan-400/40 bg-[#060914]/85 px-3 py-1 text-[11px] font-semibold text-cyan-300 backdrop-blur-md">
                    <Cpu className="h-3.5 w-3.5" />
                    <span>Next-Gen TMR Magnetic Sticks</span>
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-2.5 text-xs">
                  <div className="rounded-xl border border-[#1e293b] bg-[#060914]/80 p-3">
                    <p className="font-semibold text-white">Center Calibrated</p>
                    <p className="mt-0.5 text-[11px] text-slate-400">
                      Tested for low circularity error
                    </p>
                  </div>
                  <div className="rounded-xl border border-[#1e293b] bg-[#060914]/80 p-3">
                    <p className="font-semibold text-cyan-300">
                      Dubai &amp; UAE Pickup
                    </p>
                    <p className="mt-0.5 text-[11px] text-slate-400">
                      Collect, repair &amp; ship back
                    </p>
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
                Controller &amp; Console Services
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
                Controllers first — plus complete console repairs
              </h2>
              <p className="text-sm sm:text-base text-slate-400">
                Tap any service to pre-select it in the booking form below.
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
                    className={`group text-left flex flex-col justify-between rounded-2xl border bg-[#0b1121] p-5 transition hover:-translate-y-1 hover:border-cyan-400/60 hover:shadow-xl hover:shadow-blue-950/40 ${
                      svc.featured
                        ? "border-cyan-500/50 ring-1 ring-cyan-500/20"
                        : "border-[#1e293b]"
                    }`}
                  >
                    <div className="space-y-4">
                      <div className="flex items-center justify-between gap-2">
                        <div
                          className={`inline-flex h-11 w-11 items-center justify-center rounded-xl border bg-gradient-to-br ${svc.accent}`}
                        >
                          <Icon className="h-5 w-5" />
                        </div>
                        <span className="rounded-full border border-[#1e293b] bg-[#060914] px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-cyan-300">
                          {svc.badge}
                        </span>
                      </div>
                      <div>
                        <p className="text-[11px] font-medium text-blue-400">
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

        {/* Dubai Base + All-UAE Collection & Shipping Section */}
        <section id="uae-shipping" className="py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 space-y-10">
            <div className="rounded-3xl border border-blue-500/25 bg-gradient-to-br from-[#0b1121] via-[#0b1121] to-blue-950/30 p-6 sm:p-10">
              <div className="grid gap-8 lg:grid-cols-12 items-center">
                <div className="lg:col-span-7 space-y-4">
                  <div className="inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-3 py-1 text-xs font-medium text-blue-300">
                    <Truck className="h-3.5 w-3.5" />
                    <span>UAE-Wide Courier Collection &amp; Delivery</span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-bold text-white">
                    Operating from Dubai — Serving Gamers Across the Entire UAE
                  </h2>
                  <p className="text-sm text-slate-400 leading-relaxed">
                    Whether you&apos;re in Dubai for a quick drop-off or living
                    in Abu Dhabi, Sharjah, Ajman, Ras Al Khaimah, Fujairah, or
                    Umm Al Quwain, we arrange safe door-to-door pickup and
                    return shipping straight to your doorstep.
                  </p>
                  <div className="flex flex-wrap gap-2 pt-1">
                    {EMIRATES.map((city) => (
                      <span
                        key={city}
                        className="rounded-lg border border-[#1e293b] bg-[#060914]/80 px-3 py-1 text-xs font-medium text-slate-200"
                      >
                        {city}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-5 grid gap-3">
                  {[
                    {
                      icon: Zap,
                      title: "1. Submit Your Request",
                      desc: "Select your controller or console, service, and Emirate below.",
                    },
                    {
                      icon: MessageCircle,
                      title: "2. WhatsApp Quote & Pickup",
                      desc: "We confirm AED pricing on WhatsApp and arrange Dubai drop-off or UAE courier pickup.",
                    },
                    {
                      icon: ShieldCheck,
                      title: "3. Calibrated & Shipped Back",
                      desc: "Repaired, tested on gamepad calibration tools, and shipped back with your digital receipt.",
                    },
                  ].map((step) => {
                    const Icon = step.icon;
                    return (
                      <div
                        key={step.title}
                        className="flex items-start gap-3 rounded-2xl border border-[#1e293b] bg-[#060914]/80 p-4"
                      >
                        <Icon className="h-5 w-5 text-cyan-400 shrink-0 mt-0.5" />
                        <div>
                          <p className="text-xs font-bold text-white">
                            {step.title}
                          </p>
                          <p className="mt-0.5 text-xs text-slate-400">
                            {step.desc}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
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
                  Book a Repair / Free Quote
                </p>
                <h2 className="text-2xl sm:text-3xl font-bold text-white">
                  What would you like to repair or mod?
                </h2>
                <p className="text-xs sm:text-sm text-slate-400">
                  Submit your controller or console details and we&apos;ll reach
                  out directly on WhatsApp with clear AED pricing.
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
                      Thanks for contacting F11 Repairs Dubai. We&apos;ve
                      received your request and will message you on WhatsApp
                      shortly with your quote and pickup/drop-off options.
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
                      1. Choose Your Controller or Console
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
                        placeholder="Type your controller or console model..."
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

                  {/* Step 3: Emirate & Pickup/Drop-off */}
                  <div className="space-y-2.5">
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300">
                      3. Location &amp; Delivery (All UAE)
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <select
                        value={emirate}
                        onChange={(e) => setEmirate(e.target.value)}
                        aria-label="Emirate"
                        className="w-full rounded-xl border border-[#1e293b] bg-[#060914] px-3.5 py-2.5 text-sm text-white focus:border-cyan-400 focus:outline-none"
                      >
                        {EMIRATES.map((city) => (
                          <option key={city} value={city}>
                            {city}, UAE
                          </option>
                        ))}
                      </select>
                      <div className="grid grid-cols-2 gap-2">
                        <button
                          type="button"
                          onClick={() => setDeliveryPref("pickup")}
                          className={`rounded-xl border px-3 py-2 text-xs font-medium transition ${
                            deliveryPref === "pickup"
                              ? "border-cyan-400/70 bg-blue-600/25 text-white"
                              : "border-[#1e293b] bg-[#060914] text-slate-400 hover:text-slate-200"
                          }`}
                        >
                          Courier Pickup
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeliveryPref("dropoff")}
                          className={`rounded-xl border px-3 py-2 text-xs font-medium transition ${
                            deliveryPref === "dropoff"
                              ? "border-cyan-400/70 bg-blue-600/25 text-white"
                              : "border-[#1e293b] bg-[#060914] text-slate-400 hover:text-slate-200"
                          }`}
                        >
                          Dubai Drop-off
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Step 4: Contact Info */}
                  <div className="space-y-3">
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300">
                      4. Your Contact Details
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
                      placeholder="Tell us the issue or custom mod (e.g. PS5 left stick drifting, want TMR sticks + clicky triggers, 2 controllers)..."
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

        {/* FAQ Section (Great for Google & Reddit Gamers SEO) */}
        <section id="faq" className="border-t border-[#1e293b]/80 py-16 sm:py-20">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 space-y-8">
            <div className="text-center space-y-2">
              <p className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold uppercase tracking-widest text-cyan-400">
                <HelpCircle className="h-3.5 w-3.5" />
                FAQ
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-white">
                Common Questions About TMR &amp; UAE Delivery
              </h2>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {FAQS.map((item) => (
                <div
                  key={item.q}
                  className="rounded-2xl border border-[#1e293b] bg-[#0b1121]/80 p-5 space-y-2"
                >
                  <h3 className="text-sm font-bold text-white">{item.q}</h3>
                  <p className="text-xs leading-relaxed text-slate-400">
                    {item.a}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-[#1e293b]/80 py-10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6">
          <div className="flex flex-col items-center sm:items-start gap-1">
            <BrandLogoHorizontal variant="dark" className="h-7 w-auto" />
            <p className="text-xs text-slate-400">
              Dubai, UAE • Collection &amp; Shipping Across All 7 Emirates
            </p>
          </div>
          <p className="text-xs text-slate-500">
            © {new Date().getFullYear()} F11 Repairs • TMR, Hall Effect, Custom
            Mods &amp; Console Repair
          </p>
        </div>
      </footer>
    </div>
  );
}
