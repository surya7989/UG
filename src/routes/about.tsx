import { createFileRoute } from "@tanstack/react-router";
import { motion } from "motion/react";
import { PageShell, PageHero } from "@/components/site/PageShell";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Urban Grouse" },
      {
        name: "description",
        content:
          "We build honest tools for UK drivers. Urban Grouse is a live forecourt map made by people who queue for petrol too.",
      },
      { property: "og:title", content: "About Urban Grouse" },
      {
        property: "og:description",
        content: "The forecourt truth-teller for UK drivers.",
      },
    ],
  }),
  component: AboutPage,
});

const milestones = [
  {
    y: "2023",
    t: "The 3am car wash queue",
    c: "Two founders queue at a broken jet wash in Slough. There has to be a better way, we say.",
  },
  {
    y: "2024",
    t: "First 12 forecourts",
    c: "A prototype WhatsApp bot with staff on 12 sites in Reading and Bracknell. Reports arrive in seconds.",
  },
  {
    y: "2025",
    t: "1,000 drivers strong",
    c: "Beta app ships. Drivers self-report. The map starts to breathe.",
  },
  {
    y: "2026",
    t: "National coverage",
    c: "8,000+ UK forecourts on the live board. And counting.",
  },
];

import { useEffect, useRef, useState, useCallback } from "react";
import { Shield, Users, Zap, Award } from "lucide-react";
import { useMotionValue, useMotionTemplate, animate } from "motion/react";

/* ---------------- 3D Tilt Hook ---------------- */
function useTiltEffect(ref: React.RefObject<HTMLElement | null>, intensity = 8) {
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const glowX = useMotionValue(50);
  const glowY = useMotionValue(50);

  const handleMouse = useCallback(
    (e: MouseEvent) => {
      if (!ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = (e.clientX - cx) / rect.width;
      const dy = (e.clientY - cy) / rect.height;
      rotateY.set(dx * intensity);
      rotateX.set(-dy * intensity);
      glowX.set(50 + dx * 30);
      glowY.set(50 + dy * 30);
    },
    [ref, intensity, rotateX, rotateY, glowX, glowY],
  );

  const handleLeave = useCallback(() => {
    animate(rotateX, 0, { type: "spring", stiffness: 200, damping: 20 });
    animate(rotateY, 0, { type: "spring", stiffness: 200, damping: 20 });
    animate(glowX, 50, { type: "spring", stiffness: 200, damping: 20 });
    animate(glowY, 50, { type: "spring", stiffness: 200, damping: 20 });
  }, [rotateX, rotateY, glowX, glowY]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.addEventListener("mousemove", handleMouse);
    el.addEventListener("mouseleave", handleLeave);
    return () => {
      el.removeEventListener("mousemove", handleMouse);
      el.removeEventListener("mouseleave", handleLeave);
    };
  }, [ref, handleMouse, handleLeave]);

  return { rotateX, rotateY, glowX, glowY };
}

function TiltCard({
  children,
  className = "",
  intensity = 8,
  glare = false,
}: {
  children: React.ReactNode;
  className?: string;
  intensity?: number;
  glare?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { rotateX, rotateY, glowX, glowY } = useTiltEffect(ref, intensity);
  const glareStyle = glare
    ? {
        background: useMotionTemplate`radial-gradient(circle at ${glowX}% ${glowY}%, rgba(255,255,255,0.08), transparent 60%)`,
      }
    : {};

  return (
    <motion.div
      ref={ref}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
        perspective: 1200,
      }}
      className={`relative ${className}`}
    >
      {children}
      {glare && (
        <motion.div
          className="pointer-events-none absolute inset-0 rounded-[inherit]"
          style={glareStyle}
        />
      )}
    </motion.div>
  );
}

const values = [
  {
    icon: Shield,
    title: "Radical Honesty",
    copy: "If a utility is out of order, we say so immediately. We don't sugarcoat statuses for corporate partnerships.",
  },
  {
    icon: Users,
    title: "Driver Empowerment",
    copy: "We put information back into the hands of the driver. Together, our community saves hours and fuel.",
  },
  {
    icon: Zap,
    title: "Speed of Truth",
    copy: "Our real-time engine synchronises reports in 5 seconds. Stale data is as bad as wrong data.",
  },
];

const team = [
  {
    name: "Sreeharsha Muttamatam",
    role: "Founder & CEO",
    bio: "Passionate about building utility maps that actually solve everyday driver frustration.",
    avatar: "SM",
  },
  {
    name: "Jane Driver",
    role: "Co-Founder & CTO",
    bio: "Ex-mapping engineer who loves optimizing spatial search and real-time community pipelines.",
    avatar: "JD",
  },
  {
    name: "David Forecourt",
    role: "Head of Operations",
    bio: "Keeps site operators and staff aligned, making quick-reporting a breeze nationwide.",
    avatar: "DF",
  },
];

function AboutPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Our story"
        title={<>Built by people who queue for petrol too.</>}
        subtitle="Urban Grouse started at a broken jet wash. It's now a live map of every utility on every UK forecourt."
      />
      <section className="bg-paper pt-10 pb-16 md:pt-14 md:pb-20">
        <div className="mx-auto max-w-4xl px-5 md:px-8">
          <div className="eyebrow mb-8 text-center">Our Timeline</div>
          <ul className="relative space-y-12">
            <div className="absolute left-[7px] top-2 hidden h-[calc(100%-2rem)] w-px bg-line md:block" />
            <motion.div
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformOrigin: "top" }}
              className="absolute left-[7px] top-2 hidden h-[calc(100%-2rem)] w-px bg-grouse md:block"
            />
            {milestones.map((m, i) => (
              <motion.li
                key={m.y}
                initial={{ opacity: 0, x: -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.55, delay: i * 0.08 }}
                className="relative flex gap-6"
              >
                <div className="relative z-10 mt-2 h-4 w-4 shrink-0 rounded-full bg-grouse ring-4 ring-paper" />
                <div>
                  <div className="font-mono text-xs uppercase tracking-widest text-grouse">
                    {m.y}
                  </div>
                  <h3 className="mt-1 font-display text-2xl font-bold">
                    {m.t}
                  </h3>
                  <p className="mt-2 max-w-xl text-ink/70">{m.c}</p>
                </div>
              </motion.li>
            ))}
          </ul>
        </div>
      </section>

      {/* Core Values Section */}
      <section className="border-t border-line bg-card py-20">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <div className="text-center">
            <div className="eyebrow">Our Core Values</div>
            <h2 className="mt-3 font-display text-3xl font-bold md:text-4xl">
              What keeps the map true.
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm text-ink/60">
              We guide our decisions, our updates, and our product features by a simple set of rules.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {values.map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.08 }}
              >
                <TiltCard intensity={6} glare className="h-full">
                  <div className="h-full rounded-2xl border border-line bg-paper p-6 transition-shadow hover:shadow-lg">
                    <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-grouse/10 text-grouse">
                      <v.icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-5 font-display text-xl font-bold">{v.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink/75">{v.copy}</p>
                  </div>
                </TiltCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="border-t border-line bg-paper py-20">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <div className="text-center">
            <div className="eyebrow">The Team</div>
            <h2 className="mt-3 font-display text-3xl font-bold md:text-4xl">
              Meet the truth-tellers.
            </h2>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {team.map((t, i) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="rounded-2xl border border-line bg-card p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-signal text-ink font-display text-lg font-bold">
                    {t.avatar}
                  </div>
                  <h3 className="mt-4 font-display text-lg font-bold">{t.name}</h3>
                  <div className="text-xs font-mono uppercase tracking-wider text-grouse">{t.role}</div>
                  <p className="mt-3 text-sm text-ink/70 leading-relaxed">{t.bio}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  );
}
