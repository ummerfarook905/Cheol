import { useEffect, useState } from "react";
import {
  Flame,
  Timer,
  ShieldCheck,
  Wrench,
  Ban,
  Gauge,
  Box,
  Crosshair,
  Thermometer,
  Zap,
  AlertTriangle,
} from "lucide-react";
import ProductsNavbar from "../components/ProductsNav";
import ProductBanner from "../components/ProductBanner";

import ProductImage from "../assets/thermal/aerosol.png";
import CabinetImg from "../assets/thermal/cabinet.png";
import DeviceImg from "../assets/thermal/device.jpg";
import CatalogueFile from "../assets/Cheol Thermal Aerosol Fire Extinguishing Device Catalogue.pdf";

/* ---------------- Data (edit here) ---------------- */

// Catalogue PDF is imported above so Vite includes it in the production build
const CATALOGUE_URL = CatalogueFile;

// Demo video file: put it in /public/videos/ with this exact name.
// The button is hidden if this is set to "".
const VIDEO_URL = "/public/videos/aerosol.mp4";

// Each row: label + list of pills. `muted: true` = grey text pill.
const ORDERING_INFO = [
  { label: "Series", pills: ["TAF-series"] },
  { label: "Models", pills: ["TAF-10", "TAF-20", "TAF-30", "TAF-40"] },
  { label: "Agent Weight", pills: ["10 g", "20 g", "30 g", "40 g"] },
  {
    label: "Protected Volume",
    pills: ["Up to 0.10 m³", "Up to 0.20 m³", "Up to 0.30 m³", "Up to 0.40 m³"],
  },
  {
    label: "Mounting",
    pills: [
      { text: "35 mm DIN rail", muted: true },
      { text: "Adhesive backing", muted: true },
    ],
  },
  {
    label: "Activation",
    pills: ["≥ 170 °C", { text: "Automatic thermal", muted: true }],
  },
  { label: "Service Life", pills: ["10 years"] },
];

// Technical specifications from the catalogue (values for TAF-10)
const TECHNICAL_DATA = [
  { label: "Product Name", pills: ["TAF-series"] },
  { label: "Agent Weight", pills: ["10 g ± 1 g"] },
  { label: "Extinguishing Density", pills: ["100 g/m³ (recommended)"] },
  { label: "Protected Volume", pills: ["0.10 m³"] },
  { label: "Dimensions", pills: ["78 × 51 × 29 mm"] },
  { label: "Total Weight", pills: ["75 g"] },
  { label: "Start-up Temp.", pills: ["≥ 170 °C"] },
  { label: "Discharge Time", pills: ["≤ 6 s"] },
  { label: "Operating Temp.", pills: ["−50 °C to +110 °C"] },
  { label: "Service Life", pills: ["10 years"] },
].map((row) => ({ ...row, pills: row.pills.map((text) => ({ text, muted: true })) }));

const TABS = [
  { id: "order", label: "Ordering Info", rows: ORDERING_INFO },
  { id: "tech", label: "Technical Data", rows: TECHNICAL_DATA, note: "Values shown for TAF-10." },
];

const FEATURES = [
  { icon: Flame, label: "Automatic Thermal Activation" },
  { icon: Timer, label: "Discharge in ≤ 6 s" },
  { icon: ShieldCheck, label: "10-Year Service Life" },
  { icon: Wrench, label: "Very Low Maintenance" },
  { icon: Ban, label: "No External Piping" },
  { icon: Gauge, label: "No Stored Pressure" },
  { icon: Box, label: "Compact 78 × 51 × 29 mm" },
  { icon: Crosshair, label: "Localized Protection" },
  { icon: Thermometer, label: "−50 °C to +110 °C" },
  { icon: Zap, label: "For Electrical Enclosures" },
];

const MODELS = [
  { model: "TAF-10", agent: "10 g", volume: "0.10 m³" },
  { model: "TAF-20", agent: "20 g", volume: "0.20 m³" },
  { model: "TAF-30", agent: "30 g", volume: "0.30 m³" },
  { model: "TAF-40", agent: "40 g", volume: "0.40 m³" },
];

const APPLICATIONS = [
  {
    img: CabinetImg,
    title: "Electrical Cabinets & Distribution Boards",
    text: "Localized protection inside control cabinets — clips straight onto a 35 mm DIN rail.",
  },
  {
    img: DeviceImg,
    title: "Battery Enclosures",
    text: "Compact suppression for small, closed battery compartments.",
    contain: true,
  },
];

const MECHANISMS = [
  {
    title: "Cooling",
    text: "Metal oxides and carbonates in the aerosol decompose endothermically, absorbing heat and lowering the flame temperature so the reaction slows down.",
  },
  {
    title: "Gas-Phase Inhibition",
    text: "Vaporized metal species such as Sr, K and Mg react with active radicals (H•, OH•, O•), breaking the combustion chain reaction.",
    formula: "Sr + 2OH• → Sr(OH)₂",
  },
  {
    title: "Solid-Phase Inhibition",
    text: "Fine solid particles adsorb chain-reaction intermediates and help recombine active radicals into stable molecules.",
    formula: "K₂O(s) + 2H•(g) → 2KOH(s)",
  },
];

const INSTALL_STEPS = [
  {
    title: "Isolate the Equipment",
    text: "Disconnect the power supply and confirm the equipment is de-energized.",
  },
  {
    title: "Calculate the Volume",
    text: "Measure the enclosure's internal volume. One TAF-10 covers up to 0.10 m³.",
  },
  {
    title: "Select the Position",
    text: "Mount near the top, close to the likely ignition source, outlet facing open space.",
  },
  {
    title: "Install the Device",
    text: "Clip onto a 35 mm DIN rail, or peel the film and press the adhesive backing firmly.",
  },
  {
    title: "Final Inspection",
    text: "Check it is secure and record the installation date.",
  },
];

const SAFETY_WARNINGS = [
  "Installation and inspection must be carried out by trained personnel.",
  "Do not dismantle, drill, cut, bend or modify the device.",
  "Do not expose the device to open flame, welding sparks or abnormal heat during installation.",
  "Keep the discharge outlet unobstructed.",
  "Do not touch the device immediately after activation. Allow it to cool completely before handling.",
  "Disconnect electrical power before inspecting the protected equipment after a discharge.",
  "The device is single-use and must be replaced after activation.",
  "Do not use the product in open or heavily ventilated spaces.",
  "The product does not replace the building's required fire alarm or fixed fire protection system.",
  "Keep away from unauthorized personnel and children.",
];

/* ---------------- Small components ---------------- */

function Pill({ pill }) {
  const { text, muted } = typeof pill === "string" ? { text: pill, muted: false } : pill;
  return (
    <span
      className={`rounded-full bg-[#eef1f5] px-[11px] py-[5px] text-xs leading-snug ${
        muted ? "text-[#3a3f47]" : "text-[#1f4e8c]"
      }`}
    >
      {text}
    </span>
  );
}

function SpecRows({ rows }) {
  return rows.map((row) => (
    <div
      key={row.label}
      className="grid grid-cols-1 gap-2 border-b-[1.5px] border-[#1b1b1b] py-4 last:border-b-0 md:grid-cols-[150px_1fr] md:gap-4"
    >
      <div className="pt-1 text-[11px] font-extrabold uppercase tracking-wide">{row.label}</div>
      <div className="flex flex-wrap gap-2">
        {row.pills.map((p, i) => (
          <Pill key={i} pill={p} />
        ))}
      </div>
    </div>
  ));
}

function SectionHeading({ children }) {
  return (
    <h2 className="mb-[18px] border-l-[3px] border-[#e8711a] pl-3 text-xl font-bold leading-tight">
      {children}
    </h2>
  );
}

function PhotoCard({ img, title, text, contain }) {
  return (
    <div className="group overflow-hidden rounded-[10px] bg-[#1b2a3a] shadow-[0_4px_14px_rgba(0,0,0,0.12)]">
      <div className={`aspect-[16/10] overflow-hidden ${contain ? "bg-white" : "bg-black"}`}>
        <img
          src={img}
          alt={title}
          loading="lazy"
          className={`block h-full w-full transition-transform duration-300 group-hover:scale-105 ${
            contain ? "object-contain p-3" : "object-cover"
          }`}
        />
      </div>
      <div className="px-[14px] py-[13px] text-sm font-bold text-white">
        {title}
        {text && (
          <small className="mt-1.5 block text-xs font-normal leading-relaxed text-[#c3ccd8]">
            {text}
          </small>
        )}
      </div>
    </div>
  );
}

function VideoModal({ src, onClose }) {
  // Close with the Esc key and stop the page scrolling behind the pop-up
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Demo video"
      onClick={onClose}
      className="fixed inset-0 z-[1000] flex items-center justify-center bg-black/80 p-4"
    >
      <div className="relative w-full max-w-4xl" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close video"
          className="absolute -top-11 right-0 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white/15 text-2xl leading-none text-white transition-colors hover:bg-white/30"
        >
          ×
        </button>
        <video
          src={src}
          controls
          autoPlay
          playsInline
          className="aspect-video w-full rounded-xl bg-black shadow-2xl"
        >
          Your browser does not support video playback.
        </video>
      </div>
    </div>
  );
}

/* ---------------- Page ---------------- */

export default function ThermalAerosolPage() {
  const [activeTab, setActiveTab] = useState(TABS[0].id);
  const current = TABS.find((t) => t.id === activeTab);
  const [showVideo, setShowVideo] = useState(false);

  return (
    <>
      <ProductBanner
        title="Thermal Aerosol Fire Extinguishing Device"
        subtitle="Automatic Fire Suppression for Electrical Cabinets & Enclosures"
        image="/images/thermal-aerosol-banner.png"
      />
      <ProductsNavbar />

      <div className="mx-auto max-w-[1180px] px-6 pb-16 pt-10 text-[#111827]">
        {/* Hero */}
        <section className="grid grid-cols-1 items-start gap-7 md:grid-cols-2 md:gap-14">
          <div className="relative flex aspect-square items-center justify-center overflow-hidden rounded-[14px] bg-white p-7 shadow-[0_6px_22px_rgba(0,0,0,0.09)]">
            <img
              src={ProductImage}
              alt="Cheol TAF-series Thermal Aerosol Fire Extinguishing Device"
              className="h-full w-full object-contain"
            />
            <div className="absolute bottom-[22px] right-[22px] flex h-[86px] w-[86px] flex-col items-center justify-center rounded-full bg-gradient-to-br from-[#2f8be0] to-[#1659a8] text-white shadow-[0_6px_16px_rgba(22,89,168,0.35)]">
              <b className="text-[22px] leading-none">≤6 s</b>
              <span className="mt-[3px] text-[9px] tracking-[0.12em]">DISCHARGE</span>
            </div>
          </div>

          <div>
            <h1 className="mb-3 text-2xl font-bold uppercase leading-tight tracking-[0.01em] text-[#0d2240] sm:text-[40px]">
              Thermal Aerosol Fire Extinguishing Device
            </h1>
            <p className="mb-[22px] text-lg leading-7 text-[#555f6d]">
              The Cheol TAF-series is a thermally activated, condensed aerosol fire extinguishing
              device built to put out fires at an early stage in small, enclosed spaces. It
              activates automatically with heat, needs very little maintenance, and protects
              electrical cabinets and battery enclosures locally — with no external piping or stored
              pressure.
            </p>

            <div className="mb-[18px] flex flex-wrap gap-2.5" role="tablist">
              {TABS.map((tab) => {
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveTab(tab.id)}
                    className={`cursor-pointer rounded-md border px-3.5 py-[9px] text-xs font-bold transition-colors ${
                      active
                        ? "border-[#0d2240] bg-[#0d2240] text-white"
                        : "border-[#c9ced6] bg-white text-[#111827] hover:border-[#0d2240]"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div className="rounded-xl border-[1.5px] border-[#1b1b1b] px-[22px] py-1.5">
              <SpecRows rows={current.rows} />
            </div>
            {current.note && <p className="mt-2 text-xs text-[#6b7380]">{current.note}</p>}

            <div className="mt-[18px] flex flex-wrap gap-3">
              <a
                href={CATALOGUE_URL}
                download="Cheol-Thermal-Aerosol-Fire-Extinguishing-Device-Catalogue.pdf"
                className="inline-flex items-center gap-2 rounded-full bg-[#e8711a] px-5 py-3 text-[13px] font-bold uppercase tracking-wide text-white no-underline shadow-[0_6px_16px_rgba(232,113,26,0.3)] transition-colors hover:bg-[#c95f12]"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  className="h-4 w-4"
                >
                  <path d="M12 15V3" />
                  <path d="m7 10 5 5 5-5" />
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                </svg>
                Download Product Catalogue
              </a>

              {VIDEO_URL && (
                <button
                  type="button"
                  onClick={() => setShowVideo(true)}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full border-2 border-[#0d2240] bg-white px-5 py-[10px] text-[13px] font-bold uppercase tracking-wide text-[#0d2240] transition-colors hover:bg-[#0d2240] hover:text-white"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                    className="h-4 w-4"
                  >
                    <path d="M8 5v14l11-7z" />
                  </svg>
                  Watch Demo Video
                </button>
              )}
            </div>
          </div>
        </section>

        {/* Key features */}
        <section className="mt-16">
          <SectionHeading>Key Features</SectionHeading>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-5">
            {FEATURES.map(({ icon: Icon, label }) => (
              <div
                key={label}
                className="rounded-[10px] border border-[#e3e7ec] px-2.5 py-4 text-center text-[13px] font-semibold text-[#0d2240]"
              >
                <span className="mx-auto mb-2.5 flex h-[38px] w-[38px] items-center justify-center rounded-full bg-[#0d2240] text-white">
                  <Icon className="h-[18px] w-[18px]" strokeWidth={2} />
                </span>
                {label}
              </div>
            ))}
          </div>
        </section>

        {/* Model selection guide */}
        <section className="mt-16">
          <SectionHeading>Model Selection Guide</SectionHeading>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {MODELS.map((m) => (
              <div
                key={m.model}
                className="rounded-[10px] border border-[#e3e7ec] bg-white p-5 text-center shadow-[0_4px_14px_rgba(0,0,0,0.05)]"
              >
                <div className="text-2xl font-extrabold text-[#0d2240]">{m.model}</div>
                <div className="mx-auto my-3 h-0.5 w-10 bg-[#e8711a]" />
                <div className="text-xs uppercase tracking-wide text-[#6b7380]">Agent</div>
                <div className="text-sm font-bold text-[#1f4e8c]">{m.agent}</div>
                <div className="mt-2 text-xs uppercase tracking-wide text-[#6b7380]">
                  Protects up to
                </div>
                <div className="text-sm font-bold text-[#1f4e8c]">{m.volume}</div>
              </div>
            ))}
          </div>

          <div className="mt-4 rounded-[10px] bg-[#0d2240] px-5 py-4 text-white">
            <div className="text-xs font-bold uppercase tracking-wide text-[#e8711a]">
              How to select
            </div>
            <div className="mt-1.5 text-base font-bold">
              Required Agent Weight = Protected Volume × 100 g/m³
            </div>
            <p className="mt-1 text-sm text-[#c3ccd8]">
              Measure the enclosure's internal volume. If the result falls between two sizes, choose
              the next larger model.
            </p>
          </div>
        </section>

        {/* Applications */}
        <section className="mt-16">
          <SectionHeading>Applications</SectionHeading>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {APPLICATIONS.map((a) => (
              <PhotoCard key={a.title} {...a} />
            ))}
          </div>
        </section>

        {/* How it works */}
        <section className="mt-16">
          <SectionHeading>How It Works</SectionHeading>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {MECHANISMS.map((m, i) => (
              <div key={m.title} className="rounded-[10px] border border-[#e3e7ec] bg-white p-5">
                <div className="flex items-center gap-2 text-base font-bold text-[#0d2240]">
                  <span className="inline-flex h-[22px] w-[22px] items-center justify-center rounded-full bg-[#2f8be0] text-xs text-white">
                    {i + 1}
                  </span>
                  {m.title}
                </div>
                <p className="mt-2 text-sm leading-6 text-[#555f6d]">{m.text}</p>
                {m.formula && (
                  <div className="mt-3 inline-block rounded-md bg-[#eef1f5] px-2.5 py-1 font-mono text-xs text-[#1f4e8c]">
                    {m.formula}
                  </div>
                )}
              </div>
            ))}
          </div>
          <p className="mt-3 text-sm text-[#555f6d]">
            Chemical inhibition does most of the work, with cooling and the aerosol's gaseous
            components adding a supporting smothering effect.
          </p>
        </section>

        {/* Installation */}
        <section className="mt-16">
          <SectionHeading>Installation</SectionHeading>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {INSTALL_STEPS.map((s, i) => (
              <div
                key={s.title}
                className="rounded-[10px] bg-[#1b2a3a] px-[14px] py-4 text-white shadow-[0_4px_14px_rgba(0,0,0,0.12)]"
              >
                <div className="text-[11px] font-bold uppercase tracking-wide text-[#e8711a]">
                  Step {i + 1}
                </div>
                <div className="mt-1 text-sm font-bold">{s.title}</div>
                <small className="mt-1.5 block text-xs leading-relaxed text-[#c3ccd8]">
                  {s.text}
                </small>
              </div>
            ))}
          </div>
        </section>

        {/* Safety warnings */}
        <section className="mt-16">
          <SectionHeading>Safety Warnings</SectionHeading>
          <div className="rounded-[10px] border border-[#f3d2b8] border-l-4 border-l-[#d64032] bg-[#fff8f3] p-5">
            <ul className="grid grid-cols-1 gap-x-8 gap-y-3 md:grid-cols-2">
              {SAFETY_WARNINGS.map((w) => (
                <li key={w} className="flex gap-2.5 text-sm leading-6 text-[#3a3f47]">
                  <AlertTriangle
                    className="mt-[3px] h-4 w-4 shrink-0 text-[#d64032]"
                    strokeWidth={2.2}
                  />
                  {w}
                </li>
              ))}
            </ul>
          </div>
        </section>
      </div>

      {showVideo && <VideoModal src={VIDEO_URL} onClose={() => setShowVideo(false)} />}
    </>
  );
}