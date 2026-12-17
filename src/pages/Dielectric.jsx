import { useEffect, useState } from "react";
import ProductsNavbar from "../components/ProductsNav";
import ProductBanner from "../components/ProductBanner";

import ProductImage from "../assets/images/Dielectric.png";
import App1 from "../assets/dielectric/underground.png";
import App2 from "../assets/dielectric/junction.png";
import App3 from "../assets/dielectric/rain.png";
import App4 from "../assets/dielectric/damp.png";
import Step1 from "../assets/dielectric/prepare.png";
import Step2 from "../assets/dielectric/mix.png";
import Step3 from "../assets/dielectric/apply.png";
import Step4 from "../assets/dielectric/damp.png";
import CatalogueFile from "../assets/Cheol_Korea_Dielectric_Potting_Compound_Catalogue.pdf";

/* ---------------- Data (edit here) ---------------- */

const VIDEO_URL = "/public/videos/dielectric.mp4";

// Catalogue PDF is imported above so Vite includes it in the production build
const CATALOGUE_URL = CatalogueFile;

// Each row: label + list of pills. `muted: true` = grey text pill.
const ORDERING_INFO = [
  { label: "Mix Ratio", pills: ["1 : 1 (Part A : Part B)"] },
  { label: "Cure Time", pills: ["20–40 min", { text: "Quick cross linking", muted: true }] },
  { label: "Dielectric Strength", pills: ["≥ 20 kV/mm"] },
  { label: "Operating Temp.", pills: ["-60 °C to +200 °C"] },
  { label: "Protection", pills: ["IP68 & beyond"] },
  { label: "Packaging", pills: ["As per requirement"] },
  {
    label: "Compliance",
    pills: [
      "RoHS",
      "IEC 62321-5:2013",
      "AMD1:2017 CSV",
      "IEC 62321-7-2:2017",
      "IEC 62321-6:2015",
      "IEC 62321-8:2017",
    ].map((text) => ({ text, muted: true })),
  },
];

const TECHNICAL_DATA = [
  { label: "Brand", pills: ["Cheol Korea – Chemical Industries"] },
  {
    label: "Product Nature",
    pills: ["Non-toxic", "Non-hazardous", "Non-corrosive", "Re-enterable"],
  },
  { label: "Function", pills: ["Sealing & insulating electrical connections"] },
  { label: "Mixing", pills: ["Equal parts A and B, stirred thoroughly before use"] },
  { label: "Working Time", pills: ["Pot life measured at 25–30 °C"] },
  { label: "Dielectric", pills: ["Withstands ≥ 20 kV per mm before breakdown"] },
  { label: "Temperature", pills: ["Holds insulation from -60 °C to +200 °C"] },
].map((row) => ({ ...row, pills: row.pills.map((text) => ({ text, muted: true })) }));

const TABS = [
  { id: "order", label: "Ordering Info", rows: ORDERING_INFO },
  { id: "tech", label: "Technical Data", rows: TECHNICAL_DATA },
];

const FEATURES = [
  { icon: "✓", label: "Non-Toxic" },
  { icon: "❀", label: "Non-Hazardous" },
  { icon: "⦸", label: "Non-Corrosive" },
  { icon: "℃", label: "High Temp Application" },
  { icon: "≋", label: "Low Viscosity" },
  { icon: "↻", label: "Re-Enterable" },
  { icon: "ϟ", label: "Dielectric / Insulating" },
  { icon: "◈", label: "IP68 (and beyond)" },
  { icon: "⚭", label: "Quick Cross Linking" },
  { icon: "∞", label: "No Life Limit" },
];

const APPLICATIONS = [
  { img: App1, title: "Underground Cables", text: "Cable joints and connections below ground." },
  { img: App2, title: "Underwater Applications", text: "Fully submerged electrical connections." },
  { img: App3, title: "Industrial & Outdoor", text: "Dusty outdoor and industrial installations." },
  {
    img: App4,
    title: "Damp & Dusty Environments",
    text: "Moisture-prone sites and joints needing future re-entry.",
  },
];

const STEPS = [
  { img: Step1, title: "Prepare", text: "Clean and dry the connection or enclosure as required." },
  {
    img: Step2,
    title: "Mix",
    text: "Prepare the compound strictly to the approved manufacturer procedure.",
  },
  {
    img: Step3,
    title: "Apply",
    text: "Pour the mixed compound to fully encapsulate the connection.",
  },
  {
    img: Step4,
    title: "Seal / Re-enter",
    text: "Let it reach the specified cure; re-enter per the approved procedure.",
  },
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

function PhotoCard({ img, title, text, step }) {
  return (
    <div className="group overflow-hidden rounded-[10px] bg-[#1b2a3a] shadow-[0_4px_14px_rgba(0,0,0,0.12)]">
      <div className="aspect-[16/10] overflow-hidden bg-black">
        <img
          src={img}
          alt={title}
          loading="lazy"
          className="block h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>
      <div className="px-[14px] py-[13px] text-sm font-bold text-white">
        {step && (
          <span className="mr-2 inline-flex h-[22px] w-[22px] items-center justify-center rounded-full bg-[#2f8be0] text-xs">
            {step}
          </span>
        )}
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
  const [error, setError] = useState("");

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
        {error ? (
          <div className="flex aspect-video w-full flex-col items-center justify-center rounded-xl bg-[#1b2a3a] p-6 text-center text-white">
            <div className="text-lg font-bold">Video could not be played</div>
            <p className="mt-2 max-w-md text-sm text-[#c3ccd8]">{error}</p>
          </div>
        ) : (
          <video
            src={src}
            controls
            autoPlay
            playsInline
            onError={() =>
              setError(
                "This video format is not supported by your browser. Please re-export it as MP4 (H.264)."
              )
            }
            className="aspect-video w-full rounded-xl bg-black shadow-2xl"
          >
            Your browser does not support video playback.
          </video>
        )}
      </div>
    </div>
  );
}

/* ---------------- Page ---------------- */

export default function DielectricPottingCompoundPage() {
  const [activeTab, setActiveTab] = useState(TABS[0].id);
  const current = TABS.find((t) => t.id === activeTab);
  const [showVideo, setShowVideo] = useState(false);

  return (
    <>
      <ProductBanner
        title="Dielectric Potting Compound"
        subtitle="Seal & Insulate Electrical Connections — IP68 & Beyond"
        image="/images/dielectric-banner.png"
      />
      <ProductsNavbar />

      <div className="mx-auto max-w-[1180px] px-6 pb-16 pt-10 text-[#111827]">
        {/* Hero */}
        <section className="grid grid-cols-1 items-start gap-7 md:grid-cols-2 md:gap-14">
          <div className="relative flex aspect-square items-center justify-center overflow-hidden rounded-[14px] bg-white p-7 shadow-[0_6px_22px_rgba(0,0,0,0.09)]">
            <img
              src={ProductImage}
              alt="Cheol Korea Dielectric Potting Compound, Part A and Part B"
              className="h-full w-full object-contain"
            />
            <div className="absolute bottom-[22px] right-[22px] flex h-[86px] w-[86px] flex-col items-center justify-center rounded-full bg-gradient-to-br from-[#2f8be0] to-[#1659a8] text-white shadow-[0_6px_16px_rgba(22,89,168,0.35)]">
              <b className="text-[22px] leading-none">IP68</b>
              <span className="mt-[3px] text-[9px] tracking-[0.12em]">&amp; BEYOND</span>
            </div>
          </div>

          <div>
            <h1 className="mb-3 text-2xl font-bold uppercase leading-tight tracking-[0.01em] text-[#0d2240] sm:text-[40px]">
              Dielectric Potting Compound
            </h1>
            <p className="mb-[22px] text-lg leading-7 text-[#555f6d]">
              Cheol Dielectric Potting Compound is a non-toxic, non-hazardous, non-corrosive,
              re-enterable compound rated up to IP68 (and beyond) for sealing and insulating
              electrical connections underground, underwater, or in damp and dusty environments.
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

            <div className="mt-[18px] flex flex-wrap gap-3">
              <a
                href={CATALOGUE_URL}
                download="Cheol-Dielectric-Potting-Compound-Catalogue.pdf"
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

              <button
                type="button"
                onClick={() => setShowVideo(true)}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full border-2 border-[#0d2240] bg-white px-5 py-[10px] text-[13px] font-bold uppercase tracking-wide text-[#0d2240] transition-colors hover:bg-[#0d2240] hover:text-white"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="h-4 w-4">
                  <path d="M8 5v14l11-7z" />
                </svg>
                Watch Demo Video
              </button>
            </div>
          </div>
        </section>

        {/* Key features */}
        <section className="mt-16">
          <SectionHeading>Key Features</SectionHeading>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-5">
            {FEATURES.map((f) => (
              <div
                key={f.label}
                className="rounded-[10px] border border-[#e3e7ec] px-2.5 py-4 text-center text-[13px] font-semibold text-[#0d2240]"
              >
                <i className="mx-auto mb-2.5 flex h-[38px] w-[38px] items-center justify-center rounded-full bg-[#0d2240] text-base not-italic text-white">
                  {f.icon}
                </i>
                {f.label}
              </div>
            ))}
          </div>
        </section>

        {/* Applications */}
        <section className="mt-16">
          <SectionHeading>Applications</SectionHeading>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-4">
            {APPLICATIONS.map((a) => (
              <PhotoCard key={a.title} {...a} />
            ))}
          </div>
        </section>

        {/* Application sequence */}
        <section className="mt-16">
          <SectionHeading>Typical Application Sequence</SectionHeading>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-4">
            {STEPS.map((s, i) => (
              <PhotoCard key={s.title} step={i + 1} {...s} />
            ))}
          </div>
        </section>

        {/* <p className="mt-10 rounded-[10px] bg-[#f4f6f9] px-4 py-3.5 text-[11.5px] leading-relaxed text-[#6b7380]">
          Demo visuals are illustrative. Actual mixing ratio, working time, cure time and
          installation procedure must be taken from the manufacturer's official TDS.
        </p> */}
      </div>

      {showVideo && <VideoModal src={VIDEO_URL} onClose={() => setShowVideo(false)} />}
    </>
  );
}