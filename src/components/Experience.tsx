import { motion } from "framer-motion";
import PicoSprite from "./PicoSprite";

const experience = [
  {
    company: "Bajaj Finserv Health Ltd",
    role: "Software Engineer",
    team: "Voicebot, AI voice-agent platform",
    period: "Jun 2026 – Present",
    color: "blue" as const,
    points: [
      "Built the inbound IVR integration (11 APIs covering OTP auth, policy status, claims and coverage) with automatic Salesforce service-request creation.",
      "Added WhatsApp fallback journeys for calls that did not convert.",
      "Designed a two-stage prompt reducer (regex pass, then a temperature-0 LLM pass) that cut system-prompt tokens by 29.9% across 17 agent prompts.",
      "Built Kafka payload encryption for DPDP requirements and health-ID based messaging.",
    ],
    tags: ["Kafka", "Salesforce", "IVR", "LLM prompts"],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-3xl font-semibold">Where I&apos;ve worked.</h2>

        {experience.map((item) => (
          <motion.article
            key={item.company}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 180 }}
            className="mt-10 rounded-3xl border border-soft bg-white p-5 shadow-soft sm:p-8"
          >
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div className="flex items-center gap-4">
                <PicoSprite size="sm" color={item.color} />
                <div>
                  <h3 className="text-lg font-semibold">{item.company}</h3>
                  <p className="text-sm text-muted">
                    {item.role} · {item.team}
                  </p>
                </div>
              </div>

              <span className="w-fit rounded-full border border-soft px-4 py-2 text-xs font-medium text-neutral-800">
                {item.period}
              </span>
            </div>

            <ul className="mt-6 max-w-4xl list-disc space-y-3 pl-5 text-sm leading-relaxed text-muted marker:text-neutral-400">
              {item.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>

            <div className="mt-6 flex flex-wrap gap-2">
              {item.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-neutral-100 px-3 py-1 text-xs font-medium text-neutral-700"
                >
                  {tag}
                </span>
              ))}
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
