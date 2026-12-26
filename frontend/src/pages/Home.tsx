import { Link } from "react-router-dom";
import { ArrowRight, Check } from "lucide-react";
import KineticHero from "@/components/KineticHero";
import EditorialRibbon from "@/components/EditorialRibbon";
import PillarsStrip from "@/components/PillarsStrip";
import CapabilitiesGrid from "@/components/CapabilitiesGrid";
import ServicesMatrix from "@/components/ServicesMatrix";
import SolutionsGrid from "@/components/SolutionsGrid";
import EngineerManifesto from "@/components/EngineerManifesto";
import { FadeUp, SectionHeading } from "@/components/Reveal";
import { VJ_IMAGES } from "@/lib/site";

const TICKS = [
  "Maritime SATCOM & vessel IT support",
  "Onboard installation and troubleshooting",
  "Port attendance and field engineering",
  "Vessel network troubleshooting and repair",
];

const STATS_BAND = [
  { v: "SATCOM", l: "Connectivity Installs" },
  { v: "VESSEL IT", l: "Network & IT Work" },
  { v: "NETWORKS", l: "IT & Firewall Support" },
  { v: "24/7", l: "Field Coordination" },
];

export default function Home() {
  return (
    <>
            <section
        aria-label="Christmas and New Year special offer"
        className="relative isolate overflow-hidden bg-gradient-to-r from-[#071c38] via-[#0b3155] to-[#07523f] px-5 pb-8 pt-[112px] sm:pb-10 sm:pt-[124px]"
      >
        <div className="pointer-events-none absolute -right-12 -top-16 h-56 w-56 rounded-full border border-white/10" />
        <div className="pointer-events-none absolute -bottom-24 left-1/3 h-64 w-64 rounded-full border border-white/10" />
        <div className="relative mx-auto flex max-w-7xl flex-col items-center gap-6 text-center sm:flex-row sm:text-left">
          <div className="shrink-0 rounded-xl bg-white p-2 shadow-lg">
            <img
              src={`${import.meta.env.BASE_URL}assets/vj-new-logo.jpg`}
              alt="VJ Technical Solutions logo"
              className="h-20 w-20 object-contain"
            />
          </div>
          <div className="min-w-0 flex-1">
            <p className="font-mono text-[10px] font-bold uppercase tracking-[0.24em] text-emerald-200">
              Christmas &amp; New Year Special
            </p>
            <h2 className="mt-2 font-heading text-3xl font-extrabold text-white sm:text-4xl">
              Celebrate with <span className="text-amber-300">10% OFF</span>
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-[#d6e5ee] sm:text-base">
              Enjoy 10% off eligible engineering service charges for vessel attendance, SATCOM installation and repair, and vessel IT &amp; networking support.
            </p>
            <p className="mt-2 text-xs text-[#b7d1dc]">
              Offer applies to eligible service charges only. Airtime, subscriptions and equipment are excluded. Terms apply.
            </p>
          </div>
          <Link
            to="/quote"
            className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-amber-300 px-6 py-3.5 text-sm font-extrabold text-[#172b3b] transition-colors hover:bg-amber-200"
          >
            Request a Service <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
      <KineticHero />
      <EditorialRibbon />
      <PillarsStrip />
      <CapabilitiesGrid />

      <div className="bg-[#f5f8fb]">
        <ServicesMatrix />
      </div>

      <section className="mx-auto grid max-w-7xl items-center gap-14 px-5 py-24 lg:grid-cols-2 lg:px-8 lg:py-32">
        <div>
          <SectionHeading
            eyebrow="About VJ Technical Solutions"
            title="Engineering support for vessels — attendance, networking & repair."
            copy="Our focus is hands-on vessel attendance, maritime SATCOM installation and repair, vessel IT networking, firewall configuration, Wi-Fi troubleshooting and technical maintenance."
          />
          <FadeUp delay={0.15}>
            <ul className="mt-8 space-y-3.5">
              {TICKS.map((t) => (
                <li key={t} className="flex items-center gap-3 text-sm font-semibold text-[#102d52]">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#eaf4ff]">
                    <Check className="h-3.5 w-3.5 text-[#0876d1]" />
                  </span>
                  {t}
                </li>
              ))}
            </ul>
            <Link
              to="/about"
              className="group mt-9 inline-flex items-center gap-2 text-sm font-bold text-[#0876d1] transition-colors hover:text-[#075db1]"
            >
              Read the engineering manifesto
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </FadeUp>
        </div>
        <FadeUp delay={0.1}>
          <div className="group relative overflow-hidden rounded-2xl border border-[#dce6ef] shadow-[0_16px_48px_rgba(7,31,55,0.1)]">
            <img
              src={VJ_IMAGES.engineer}
              alt="VJ field engineer servicing vessel equipment at golden hour"
              className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#071c38]/90 to-transparent p-6">
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#5bb7f5]">Field Operations</p>
              <p className="mt-1 font-heading text-lg font-bold text-white">Attendance &amp; repair — port of call, 04:30 UTC</p>
            </div>
          </div>
        </FadeUp>
      </section>

      <SolutionsGrid />

      <section className="bg-[#071c38]">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-5 py-14 text-center lg:grid-cols-4 lg:px-8">
          {STATS_BAND.map((s) => (
            <FadeUp key={s.l}>
              <p className="font-heading text-2xl font-extrabold text-[#5bb7f5] sm:text-3xl">{s.v}</p>
              <p className="mt-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-[#b9cad8]">{s.l}</p>
            </FadeUp>
          ))}
        </div>
      </section>

      <EngineerManifesto />

      <section className="relative overflow-hidden">
        <img
          src={VJ_IMAGES.hero}
          alt="VJ Technical Solutions vessel with satellite connectivity at dusk"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#041222]/95 via-[#06213d]/90 to-[#086db8]/60" />
        <div className="relative mx-auto max-w-7xl px-5 py-28 lg:px-8">
          <FadeUp>
            <h2 className="max-w-2xl font-heading text-3xl font-extrabold leading-tight text-white sm:text-4xl lg:text-5xl">
              Let&apos;s keep your systems operational.
            </h2>
            <p className="mt-4 max-w-xl text-base text-[#c7d5e2]">
              Need an engineer for vessel attendance, SATCOM repair, network troubleshooting or onboard installation? Send us the job details.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                to="/quote"
                data-testid="home-cta-quote"
                className="inline-flex items-center gap-3 rounded-lg bg-white px-7 py-4 text-sm font-bold text-[#075db1] transition-all hover:shadow-[0_0_32px_rgba(255,255,255,0.35)]"
              >
                Request Service <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href="mailto:info.vjtechnicalsolutions@gmail.com"
                className="inline-flex items-center rounded-lg border border-white/60 px-7 py-4 text-sm font-bold text-white transition-colors hover:bg-white hover:text-[#071c38]"
              >
                info.vjtechnicalsolutions@gmail.com
              </a>
            </div>
          </FadeUp>
        </div>
      </section>
    </>
  );
}
