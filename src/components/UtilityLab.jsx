import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import useMotionOff from "./useMotionOff.js";
import {
  Database,
  Play,
  Bot,
  BellRing,
  ScanSearch,
  ArrowUpRight
} from "lucide-react";

/* ---------- Micro-demos (interactive toys, clearly labeled) ----------
   Each demo reads the site's motion switch: with animations paused or
   reduced motion preferred, its changes land at once instead of sliding. */
const still = { duration: 0 };

const EnrichmentDemo = () => {
  const [active, setActive] = useState(false);
  const off = useMotionOff();

  return (
    <div className="bg-stone-900 p-4 rounded-xl font-mono text-[11px] mt-4 border border-stone-800 text-stone-300">
      <div className="flex justify-between items-center mb-3">
        <code className="text-stone-300">
          enrichment_waterfall.py
        </code>
        <button
          onClick={() => setActive(!active)}
          className="h-8 w-8 -m-2 flex items-center justify-center text-zapier hover:text-white transition-colors"
          aria-label={active ? "Reset demo" : "Run demo"}
          aria-pressed={active}
          type="button"
        >
          <Play size={12} fill={active ? "currentColor" : "none"} />
        </button>
      </div>

      <div className="space-y-1.5 overflow-hidden">
        <p className="text-stone-300 font-bold leading-none italic">
          &gt; reading raw_contacts.csv...
        </p>
        <AnimatePresence>
          {active && (
            <motion.div
              initial={off ? { opacity: 1, x: 0 } : { opacity: 0, x: -5 }}
              animate={{ opacity: 1, x: 0 }}
              exit={off ? { opacity: 0, transition: still } : { opacity: 0, x: -5 }}
              transition={off ? still : undefined}
              className="space-y-1 text-stone-300 border-l border-stone-700 pl-2 ml-1"
            >
              <p>&gt; Provider_A: no email found</p>
              <p>&gt; trying Provider_B instead</p>
              <p className="text-white font-bold">
                &gt; output: enriched_record.csv
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

const SignalHarvesterDemo = () => (
  <div className="mt-4 p-4 border border-dashed border-stone-200 rounded-xl text-xs text-stone-600 bg-white">
    <div className="flex items-center gap-2 mb-3 font-semibold">
      <ScanSearch size={12} className="text-zapier" aria-hidden="true" />
      Public signal monitor
    </div>
    <div className="space-y-2">
      {["source_url", "rfp_keyword", "company_domain"].map((item) => (
        <div
          key={item}
          className="flex justify-between border-b border-stone-100 pb-1"
        >
          <code className="font-mono">{item}</code>
          <span className="text-stone-500">queued</span>
        </div>
      ))}
    </div>
  </div>
);

const RouterDemo = () => {
  const off = useMotionOff();
  return (
  <div className="mt-4 p-4 bg-stone-900 rounded-xl border border-stone-800 text-xs text-stone-300">
    <div className="flex items-center gap-2 mb-3">
      <div className="px-1.5 py-0.5 bg-zapier-ink text-on-accent rounded">
        Webhook
      </div>
      <span className="text-stone-300" aria-hidden="true">→</span>
      <span className="text-white font-bold">
        Slack alert
      </span>
    </div>
    <div className="space-y-2">
      {/* The full-width track is what gets watched: a bar that starts at zero
          size is never reported as in view. The bar grows by transform,
          never by width, so no frame triggers layout. */}
      <motion.div
        className="h-1 w-full bg-stone-800 rounded-full overflow-hidden"
        initial="waiting"
        whileInView="routed"
        viewport={{ once: true }}
      >
        <motion.div
          variants={{ waiting: { scaleX: off ? 1 : 0 }, routed: { scaleX: 1 } }}
          transition={off ? still : { duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="h-full w-[74%] bg-zapier origin-left"
        />
      </motion.div>
      <div className="flex justify-between text-stone-300">
        <span>Lead parsed</span>
        <span>route: gcc</span>
      </div>
    </div>
  </div>
  );
};

const ScoringDemo = () => {
  const [active, setActive] = useState("score");
  const off = useMotionOff();

  return (
    <div className="mt-4 p-4 bg-stone-50 rounded-xl border border-stone-200 text-xs">
      <div className="flex gap-2 mb-3">
        {["score", "rules"].map((tab) => (
          <button
            key={tab}
            onClick={() => setActive(tab)}
            type="button"
            className={`px-2 py-1 rounded font-bold ${
              active === tab
                ? "bg-stone-900 text-white"
                : "bg-white text-stone-600 border border-stone-200"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>
      <AnimatePresence mode="wait">
        <motion.div
          key={active}
          initial={off ? { opacity: 1, y: 0 } : { opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={off ? { opacity: 0, transition: still } : { opacity: 0, y: -4 }}
          transition={off ? still : undefined}
        >
          {active === "score" ? (
            <code className="block font-mono text-[11px] text-stone-600 leading-relaxed">
              &#123; "fit_score": 78,
              <br />
              "reason": "fleet and procurement signal present" &#125;
            </code>
          ) : (
            <code className="block font-mono text-[11px] text-stone-600 leading-relaxed">
              rules: title_match, market_fit,
              <br />
              public_signal, exclusion_filter
            </code>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

/* ---------- Lab projects: public rebuilds of production patterns ---------- */

const labProjects = [
  {
    id: "enrichment-waterfall",
    title: "Enrichment Waterfall",
    desc: "Fills in missing contact data by trying one provider, then falling back to the next, so incomplete records get completed and you only pay for lookups that work.",
    productionNote: "Runs in production as the enrichment stage of the outbound pipeline.",
    productionHref: "/work/b2g-gtm-pipeline",
    rebuild: "Public rebuild in progress",
    tech: "Python / REST APIs / CSV + JSON",
    icon: <Database size={20} />,
    demo: <EnrichmentDemo />
  },
  {
    id: "procurement-signal-harvester",
    title: "Procurement Signal Harvester",
    desc: "Watches public procurement and tender sources, and turns announcements into structured, CRM-ready records, instead of someone finding them by accident.",
    productionNote: "Runs in production as automated tender discovery inside the CRM.",
    productionHref: "/work/crm-product-ownership",
    rebuild: "Public rebuild in progress",
    tech: "Python / Apify / n8n",
    icon: <ScanSearch size={20} />,
    demo: <SignalHarvesterDemo />
  },
  {
    id: "inbound-signal-router",
    title: "Inbound Signal Router",
    desc: "Takes an incoming lead, applies routing rules to decide who owns it, updates the CRM and alerts the team in seconds, not the next morning.",
    productionNote: "The same event-driven pattern powers the production approval-to-send flow.",
    productionHref: "/work/b2g-gtm-pipeline",
    rebuild: "Public rebuild queued",
    tech: "Webhooks / n8n / Slack API",
    icon: <BellRing size={20} />,
    demo: <RouterDemo />
  },
  {
    id: "llm-account-qualification",
    title: "LLM Account Qualification",
    desc: "Scores a company against a written ideal-customer profile and returns structured JSON with its reasoning. A human still makes the final call, by design.",
    productionNote: "Runs in production as the AI qualification stage of the lead pipeline.",
    productionHref: "/work/b2g-gtm-pipeline",
    rebuild: "Public rebuild queued",
    tech: "LLM APIs / JSON / ICP rules",
    icon: <Bot size={20} />,
    demo: <ScoringDemo />
  }
];

const LabProjectCard = ({ project }) => (
  <div
    className="p-7 md:p-9 bg-white border border-stone-200 flex flex-col justify-between"
  >
    <div>
      <div className="flex justify-between items-start mb-7">
        <div className="w-10 h-10 rounded-2xl flex items-center justify-center border bg-paper text-stone-400 border-stone-100">
          {project.icon}
        </div>
        <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-stone-100 text-stone-600">
          {project.rebuild}
        </span>
      </div>

      <h4 className="font-serif text-stone-900 text-3xl md:text-4xl mb-3 leading-none tracking-tight">
        {project.title}
      </h4>

      <p className="text-stone-600 text-sm leading-relaxed mb-4">
        {project.desc}
      </p>

      <p className="text-xs text-stone-600 leading-relaxed mb-4">
        {project.productionNote}
      </p>

      {project.demo}
    </div>

    <div className="mt-8 pt-6 border-t border-stone-50 flex flex-wrap justify-between items-center text-xs font-semibold gap-x-4 gap-y-2">
      <span className="text-stone-600">{project.tech}</span>
      <a
        href={project.productionHref}
        className="whitespace-nowrap inline-flex items-center gap-1 py-2 text-stone-600 hover:text-zapier-ink transition-colors"
      >
        Production version <ArrowUpRight size={12} aria-hidden="true" />
      </a>
    </div>
  </div>
);

export default function UtilityLab() {
  return (
    <section id="lab" className="pb-10 bg-paper relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {labProjects.map((project) => (
            <LabProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
