import { createFileRoute } from "@tanstack/react-router";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useInView,
  useMotionValue,
  animate,
  useMotionTemplate,
  type Variants,
} from "motion/react";
import { useEffect, useRef, useState, useCallback } from "react";
import {
  Search,
  MapPin,
  Zap,
  Check,
  X,
  Toilet,
  Droplets,
  Wind,
  CreditCard,
  Coffee,
  Sparkles,
  Car,
  Shield,
  CheckCircle2,
  Smartphone,
  Locate,
  Navigation,
} from "lucide-react";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Urban Grouse — Live petrol station status near you" },
      {
        name: "description",
        content:
          "See which fuel-station utilities — toilets, car wash, air, ATM, coffee — are actually working right now. Save time. Save fuel.",
      },
    ],
  }),
  component: Landing,
});

/* ---------------- 3D Tilt Hook ---------------- */
function useTiltEffect(
  ref: React.RefObject<HTMLElement | null>,
  intensity = 10,
) {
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

/* ---------------- Mouse Parallax Hook ---------------- */
function useMouseParallax(intensity = 3) {
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 2;
      const y = (e.clientY / window.innerHeight - 0.5) * 2;
      rotateX.set(y * -intensity);
      rotateY.set(x * intensity);
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, [rotateX, rotateY, intensity]);
  return { rotateX, rotateY };
}

/* ---------------- Animated counter ---------------- */
function Counter({
  to,
  prefix = "",
  suffix = "",
}: {
  to: number;
  prefix?: string;
  suffix?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const mv = useMotionValue(0);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const decimals = to % 1 === 0 ? 0 : 2;
  useEffect(() => {
    if (!inView) return;
    const c = animate(mv, to, { duration: 1.6, ease: [0.22, 1, 0.36, 1] });
    const un = mv.on("change", (v) => {
      if (ref.current) {
        const n = decimals
          ? v.toFixed(decimals)
          : Math.round(v).toLocaleString();
        ref.current.textContent = `${prefix}${n}${suffix}`;
      }
    });
    return () => {
      c.stop();
      un();
    };
  }, [inView, to, mv, prefix, suffix, decimals]);
  return (
    <span
      ref={ref}
    >{`${prefix}${decimals ? (0).toFixed(decimals) : 0}${suffix}`}</span>
  );
}

/* ---------------- Scroll progress ---------------- */
function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 24,
    restDelta: 0.001,
  });
  return (
    <motion.div
      style={{ scaleX }}
      className="fixed left-0 right-0 top-0 z-50 h-[3px] origin-left bg-signal"
    />
  );
}

type Status = "working" | "busy" | "out";

const statusMap: Record<
  Status,
  { label: string; dot: string; text: string; bg: string }
> = {
  working: {
    label: "Working",
    dot: "bg-grouse",
    text: "text-grouse",
    bg: "bg-status-working-bg",
  },
  busy: {
    label: "Busy",
    dot: "bg-status-busy",
    text: "text-status-busy",
    bg: "bg-status-busy-bg",
  },
  out: {
    label: "Out of order",
    dot: "bg-alert",
    text: "text-alert",
    bg: "bg-status-out-bg",
  },
};

const stations = [
  {
    code: "SH-01",
    name: "Shell · Overton Road",
    ago: "4 min ago",
    utilities: ["working", "working", "working", "working", "busy"] as Status[],
  },
  {
    code: "BP-14",
    name: "BP · Broadway Services",
    ago: "1.3 mi away",
    utilities: ["out", "working", "working", "working", "working"] as Status[],
  },
  {
    code: "TE-07",
    name: "Tesco · Aldermoor",
    ago: "1.8 mi away",
    utilities: ["working", "out", "working", "out", "working"] as Status[],
  },
  {
    code: "ES-22",
    name: "Esso · Kingsway",
    ago: "2.3 mi away",
    utilities: [
      "working",
      "working",
      "working",
      "working",
      "working",
    ] as Status[],
  },
];

/* ---------------- Status Pill ---------------- */
function StatusPill({ status, ago }: { status: Status; ago?: string }) {
  const s = statusMap[status];
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full ${s.bg} px-2.5 py-1 text-xs font-semibold ${s.text}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${s.dot}`} />
      {s.label}
      {ago && <span className="font-mono font-normal opacity-70">· {ago}</span>}
    </span>
  );
}

/* ---------------- Live Board ---------------- */
function LiveBoard() {
  const [tick, setTick] = useState(0);
  const reduce = useReducedMotion();
  useEffect(() => {
    if (reduce) return;
    const id = setInterval(() => setTick((t) => t + 1), 2200);
    return () => clearInterval(id);
  }, [reduce]);

  return (
    <div className="relative rounded-2xl bg-ink p-5 text-ink-foreground shadow-2xl md:p-6">
      <div className="mb-4 flex items-center justify-between font-mono text-[11px] uppercase tracking-widest text-ink-foreground/70">
        <span className="flex items-center gap-2">
          <motion.span
            className="h-2 w-2 rounded-full bg-signal"
            animate={reduce ? {} : { opacity: [1, 0.3, 1] }}
            transition={{ duration: 1.6, repeat: Infinity }}
          />
          Live now · A4/4 corridor
        </span>
        <span>updated 00:41</span>
      </div>

      <div className="space-y-2.5">
        {stations.map((st, i) => (
          <motion.div
            key={st.code}
            initial={{ opacity: 0, x: -12 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08, duration: 0.5, ease: "easeOut" }}
            className="flex items-center justify-between rounded-xl bg-white/[0.04] px-3 py-3 ring-1 ring-white/5"
          >
            <div className="flex items-center gap-3">
              <span className="rounded-md bg-white/10 px-2 py-1 font-mono text-[10px] font-semibold tracking-wider">
                {st.code}
              </span>
              <div>
                <div className="text-sm font-semibold">{st.name}</div>
                <div className="font-mono text-[11px] text-ink-foreground/60">
                  {st.ago}
                </div>
              </div>
            </div>
            <div className="flex items-center gap-1.5">
              {st.utilities.map((u, j) => {
                const s = statusMap[u];
                const jitter = (tick + i * 7 + j) % 11 === 0 && u === "working";
                return (
                  <motion.span
                    key={j}
                    className={`h-2.5 w-2.5 rounded-full ${s.dot}`}
                    animate={jitter && !reduce ? { scale: [1, 1.6, 1] } : {}}
                    transition={{ duration: 0.7 }}
                  />
                );
              })}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

/* ---------------- Hero ---------------- */
const fadeUp: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.08, duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  }),
};

function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 0.92]);
  const { rotateX: bgRX, rotateY: bgRY } = useMouseParallax(3);

  return (
    <section ref={heroRef} className="relative overflow-hidden">
      <motion.div
        className="pointer-events-none absolute -inset-40 bg-gradient-radial from-grouse/8 via-transparent to-transparent"
        style={{ rotateX: bgRX, rotateY: bgRY, translateZ: -200 }}
        aria-hidden
      />
      <motion.div style={{ y: heroY, scale: heroScale }}>
        <div className="mx-auto grid max-w-7xl gap-12 px-5 pb-16 pt-14 md:grid-cols-2 md:gap-10 md:px-8 md:pb-24 md:pt-20">
          <div>
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="show"
              custom={0}
              className="eyebrow"
            >
              Live forecourt status · UK
            </motion.div>
            <motion.h1
              variants={fadeUp}
              initial="hidden"
              animate="show"
              custom={1}
              className="mt-4 font-display text-5xl font-bold leading-[1.05] tracking-tight md:text-6xl lg:text-7xl"
            >
              Know before
              <br />
              you go.
            </motion.h1>
            <motion.p
              variants={fadeUp}
              initial="hidden"
              animate="show"
              custom={2}
              className="mt-5 max-w-md text-base leading-relaxed text-ink/70"
            >
              Urban Grouse shows you which nearby petrol station utilities — car
              washes, toilets, air machines, ATMs and coffee — are actually
              working right now. Check before you drive — and save your time and
              fuel.
            </motion.p>

            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="show"
              custom={3}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <a
                href="#get"
                className="group inline-flex items-center gap-2 rounded-full bg-grouse px-6 py-3 text-sm font-semibold text-grouse-foreground shadow-lg shadow-grouse/20 transition hover:opacity-90"
              >
                <Zap className="h-4 w-4 fill-signal text-signal transition group-hover:rotate-12" />
                Get the app — £1.49/mo
              </a>
              <a
                href="#how"
                className="inline-flex items-center gap-2 rounded-full border border-ink/15 bg-white px-6 py-3 text-sm font-semibold text-ink transition hover:border-ink/40"
              >
                See how it works
              </a>
            </motion.div>

            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="show"
              custom={4}
              className="mt-10 grid max-w-md grid-cols-3 gap-6 border-t border-line pt-6"
            >
              {[
                { n: <Counter to={8380} />, l: "UK forecourts tracked" },
                {
                  n: (
                    <>
                      <Counter to={5} />s
                    </>
                  ),
                  l: "Live tile refresh",
                },
                {
                  n: <Counter to={1.49} prefix="£" />,
                  l: "Per month, cancel anytime",
                },
              ].map((s, i) => (
                <div key={i}>
                  <div className="font-display text-2xl font-bold tracking-tight">
                    {s.n}
                  </div>
                  <div className="mt-1 text-xs leading-snug text-ink/60">
                    {s.l}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.8,
              delay: 0.2,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative md:pt-6"
          >
            <TiltCard intensity={6} glare>
              <div
                className="absolute -inset-4 -z-10 rounded-3xl bg-signal/40 blur-2xl"
                aria-hidden
              />
              <LiveBoard />
            </TiltCard>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}

/* ---------------- Story Journey (3D parallax depth) ---------------- */
function StoryParagraph({
  icon: Icon,
  title,
  children,
  index,
  color = "bg-grouse",
}: {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  children: React.ReactNode;
  index: number;
  color?: string;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const { scrollYProgress: p } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const depthZ = useTransform(p, [0, 0.5, 1], [60, 0, -60]);
  const depthRotate = useTransform(p, [0, 0.5, 1], [8, 0, -8]);
  const depthScale = useTransform(p, [0, 0.5, 1], [0.9, 1, 0.9]);
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration: 0.7,
        delay: index * 0.15,
        ease: [0.22, 1, 0.36, 1],
      }}
      style={{
        z: depthZ,
        rotateX: depthRotate,
        scale: depthScale,
        transformStyle: "preserve-3d",
        perspective: 1000,
      }}
      className="relative mx-auto max-w-3xl"
    >
      <div className="rounded-2xl border border-line bg-card p-6 shadow-lg md:p-8">
        <div className="absolute -left-3 -top-3 flex h-8 w-8 items-center justify-center rounded-full bg-ink text-signal shadow-lg">
          <span className="font-mono text-xs font-bold">{index}</span>
        </div>
        <div className="flex items-start gap-4">
          <div
            className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${color}/10`}
          >
            <Icon className={`h-6 w-6`} strokeWidth={1.5} />
          </div>
          <div>
            <h3 className="font-display text-lg font-bold">{title}</h3>
            <div className="mt-2 text-sm leading-relaxed text-ink/70">
              {children}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function StoryJourney() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const rotateX = useTransform(scrollYProgress, [0, 0.5, 1], [8, 0, -8]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.95, 1, 0.95]);
  const y = useTransform(scrollYProgress, [0, 0.5, 1], [40, 0, -40]);

  const bgRef = useRef<HTMLDivElement>(null);
  const { rotateX: bgRX, rotateY: bgRY } = useMouseParallax(4);

  return (
    <section
      ref={ref}
      className="relative overflow-hidden bg-gradient-to-b from-paper via-ink/[0.03] to-paper py-28 md:py-36"
    >
      <motion.div
        className="pointer-events-none absolute inset-0"
        style={{ perspective: 1200, rotateX: bgRX, rotateY: bgRY }}
        aria-hidden
      >
        <motion.div
          className="absolute left-1/3 top-1/4 h-80 w-80 -translate-x-1/2 rounded-full bg-grouse/[0.06] blur-3xl"
          style={{
            z: useTransform(scrollYProgress, [0, 0.5, 1], [-100, 0, -100]),
          }}
        />
        <motion.div
          className="absolute right-1/4 top-2/3 h-96 w-96 rounded-full bg-signal/[0.05] blur-3xl"
          style={{
            z: useTransform(scrollYProgress, [0, 0.5, 1], [80, 0, 80]),
          }}
        />
        <motion.div
          className="absolute bottom-1/4 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-grouse/[0.03] blur-3xl"
          style={{
            z: useTransform(scrollYProgress, [0, 0.5, 1], [-60, 0, -60]),
          }}
        />
      </motion.div>

      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <motion.div style={{ rotateX, scale, y }} className="space-y-20">
          <div className="text-center">
            <div className="eyebrow">A real story</div>
            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="mt-4 font-display text-4xl font-bold leading-tight md:text-5xl"
            >
              Your car is filthy. You need a jet wash.
              <br />
              <span className="text-grouse">
                Which station has one working?
              </span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="mx-auto mt-4 max-w-xl text-base text-ink/60"
            >
              You've been meaning to clean the car for weeks. The next petrol
              station has a jet wash — but will it actually be working when you
              get there?
            </motion.p>
          </div>

          <div className="space-y-10">
            <StoryParagraph
              icon={Car}
              title="You pull into the first station"
              index={1}
              color="bg-blue-500"
            >
              You spot a BP garage with a jet wash sign. You pull in, queue for
              5 minutes, and realise the jet wash is{" "}
              <span className="font-semibold text-alert">out of order</span> —
              with a faded "broken since Tuesday" sticker. You've just wasted 10
              minutes and half a litre of fuel.
            </StoryParagraph>

            <StoryParagraph
              icon={Smartphone}
              title="Next time, you check first"
              index={2}
              color="bg-grouse"
            >
              Before you leave, you open Urban Grouse. It shows 4 stations
              nearby with live status dots: green for working, red for out of
              order, amber for busy. You can see{" "}
              <span className="font-semibold text-grouse">car wash</span>,
              toilets, air machine, ATM, and coffee — all on one screen.
            </StoryParagraph>

            <StoryParagraph
              icon={Locate}
              title="Find the one with a working jet wash"
              index={3}
              color="bg-signal"
            >
              The Shell station shows{" "}
              <span className="font-semibold text-grouse">green</span> on car
              wash — confirmed working 2 minutes ago by another driver. The
              Tesco one shows red. One tap and you get directions to Shell. You
              know, before you go.
            </StoryParagraph>

            <StoryParagraph
              icon={CheckCircle2}
              title="Wash done. Map updated."
              index={4}
              color="bg-grouse"
            >
              You pull in, the jet wash works perfectly, and you tap "confirmed
              working" in the app. The next driver looking for a car wash gets
              your update instantly.
              <span className="mt-2 block font-semibold text-grouse/80">
                No guessing. No wasted exits. Just honest, real-time info from
                people already on the road.
              </span>
            </StoryParagraph>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <div className="mx-auto inline-flex flex-wrap items-center justify-center gap-2 rounded-full bg-ink px-6 py-2 text-sm text-ink-foreground">
              <Shield className="h-4 w-4 text-signal" />
              Same for toilets, air machines, ATMs and coffee.
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

/* ---------------- How it Works ---------------- */
function HowItWorks() {
  const steps = [
    {
      n: "JCT 1",
      title: "Search your route",
      copy: "Open the app and find fuel stations along your journey. See every utility status at a glance — toilets, car wash, air, ATM, coffee.",
    },
    {
      n: "JCT 2",
      title: "Check what's live",
      copy: "Each utility has a live status dot: green (working), amber (busy), red (out of order). Confirmed minutes ago by staff or drivers on the road.",
    },
    {
      n: "JCT 3",
      title: "Go with confidence",
      copy: "Tap the station that has what you need — and drive straight there. No more wasted exits or unpleasant surprises.",
    },
  ];
  return (
    <section id="how" className="bg-ink py-20 text-ink-foreground md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="eyebrow text-signal">How it works</div>
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="mt-4 max-w-2xl font-display text-4xl font-bold leading-tight md:text-5xl"
        >
          Three junctions between you and a wasted stop.
        </motion.h2>
        <div className="mt-14 grid gap-10 md:grid-cols-3 md:gap-8">
          {steps.map((s, i) => (
            <motion.div
              key={s.n}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                delay: i * 0.1,
                duration: 0.6,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="relative border-t border-signal/40 pt-6"
            >
              <div className="font-mono text-xs uppercase tracking-widest text-signal">
                {s.n}
              </div>
              <h3 className="mt-3 font-display text-xl font-bold">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-foreground/70">
                {s.copy}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Utilities Grid ---------------- */
function Utilities() {
  const items = [
    {
      icon: Sparkles,
      name: "Car wash",
      copy: "The #1 thing drivers search for. Know the jet wash works before you queue.",
      status: "working" as Status,
      ago: "2 min ago",
    },
    {
      icon: Toilet,
      name: "Toilets",
      copy: "Open or locked? Confirmed by drivers in the last few minutes.",
      status: "working" as Status,
      ago: "4 min ago",
    },
    {
      icon: Droplets,
      name: "Screenwash",
      copy: "Top up without the guesswork.",
      status: "working" as Status,
      ago: "19 min ago",
    },
    {
      icon: Wind,
      name: "Air machine",
      copy: "Tyre sorted, confirmed every hour.",
      status: "busy" as Status,
      ago: "6 min ago",
    },
    {
      icon: CreditCard,
      name: "ATM",
      copy: "Cash out, confirmed working.",
      status: "working" as Status,
      ago: "31 min ago",
    },
    {
      icon: Coffee,
      name: "Coffee",
      copy: "Genuine ground machines, live product list.",
      status: "out" as Status,
      ago: "1 hr ago",
    },
  ];
  return (
    <section id="drivers" className="bg-paper py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="eyebrow">Every utility, tracked</div>
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-4 max-w-2xl font-display text-4xl font-bold leading-tight md:text-5xl"
        >
          Six things worth knowing before you pull in.
        </motion.h2>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((it, i) => (
            <TiltCard key={it.name} intensity={6} glare>
              <div className="group relative overflow-hidden rounded-2xl border border-line bg-card p-5 transition-shadow hover:shadow-lg">
                <div className="mb-8 flex items-start justify-between">
                  <div
                    className={`flex h-10 w-10 items-center justify-center rounded-lg ${statusMap[it.status].bg}`}
                  >
                    <it.icon
                      className={`h-5 w-5 ${statusMap[it.status].text}`}
                      strokeWidth={2}
                    />
                  </div>
                  <StatusPill status={it.status} />
                </div>
                <h3 className="font-display text-lg font-bold">{it.name}</h3>
                <p className="mt-1 text-sm text-ink/60">{it.copy}</p>
                <div className="mt-4 font-mono text-[11px] uppercase tracking-wider text-ink/40">
                  confirmed {it.ago}
                </div>
                <div
                  className="pointer-events-none absolute -inset-px rounded-[inherit] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  style={{
                    background:
                      "radial-gradient(600px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(255,255,255,0.06), transparent 40%)",
                  }}
                />
              </div>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Map Preview ---------------- */
function MapPreview() {
  return (
    <section id="forecourts" className="bg-paper pb-20 md:pb-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="overflow-hidden rounded-3xl border border-line bg-card">
          <div className="grid gap-0 lg:grid-cols-[380px_1fr]">
            {/* List */}
            <div className="border-b border-line p-5 lg:border-b-0 lg:border-r">
              <div className="flex items-center gap-2 rounded-full border border-line bg-paper px-4 py-2.5">
                <Search className="h-4 w-4 text-ink/50" />
                <span className="text-sm text-ink/50">
                  Search town, postcode or station
                </span>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                <span className="rounded-full bg-ink px-3 py-1.5 text-xs font-semibold text-ink-foreground">
                  All utilities
                </span>
                {["Toilets", "Car wash", "Coffee", "ATM"].map((c) => (
                  <span
                    key={c}
                    className="rounded-full border border-line px-3 py-1.5 text-xs font-semibold text-ink/70"
                  >
                    {c}
                  </span>
                ))}
              </div>
              <div className="mt-4 font-mono text-[11px] uppercase tracking-widest text-ink/50">
                5 stations near Reading, RG1
              </div>
              <div className="mt-3 space-y-2">
                {stations.slice(0, 3).map((st, i) => (
                  <motion.div
                    key={st.code}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08, duration: 0.4 }}
                    className="rounded-xl border border-line p-3 transition hover:border-ink/30"
                  >
                    <div className="flex items-start justify-between">
                      <div>
                        <div className="text-sm font-bold">{st.name}</div>
                        <div className="text-xs text-ink/50">Reading, RG1</div>
                      </div>
                      <div className="text-right font-mono text-[11px]">
                        <div className="font-semibold">0.{i + 4} mi</div>
                        <div className="text-ink/50">142.{i + 5}p/L</div>
                      </div>
                    </div>
                    <div className="mt-2 flex gap-1.5">
                      {st.utilities.map((u, j) => (
                        <span
                          key={j}
                          className={`h-2 w-2 rounded-full ${statusMap[u].dot}`}
                        />
                      ))}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Map */}
            <div className="relative h-[420px] overflow-hidden bg-[oklch(0.94_0.03_150)]">
              {/* Faux roads */}
              <svg
                className="absolute inset-0 h-full w-full"
                viewBox="0 0 600 420"
                preserveAspectRatio="none"
              >
                <path
                  d="M -20 120 Q 200 100 620 160"
                  stroke="oklch(0.92 0.02 150)"
                  strokeWidth="34"
                  fill="none"
                />
                <path
                  d="M -20 300 Q 250 340 620 280"
                  stroke="oklch(0.92 0.02 150)"
                  strokeWidth="34"
                  fill="none"
                />
                <path
                  d="M 180 -20 Q 220 200 200 440"
                  stroke="oklch(0.92 0.02 150)"
                  strokeWidth="34"
                  fill="none"
                />
                <path
                  d="M 440 -20 Q 420 200 460 440"
                  stroke="oklch(0.92 0.02 150)"
                  strokeWidth="34"
                  fill="none"
                />
                <path
                  d="M -20 120 Q 200 100 620 160"
                  stroke="white"
                  strokeWidth="2"
                  strokeDasharray="10 12"
                  fill="none"
                />
                <path
                  d="M -20 300 Q 250 340 620 280"
                  stroke="white"
                  strokeWidth="2"
                  strokeDasharray="10 12"
                  fill="none"
                />
                <path
                  d="M 180 -20 Q 220 200 200 440"
                  stroke="white"
                  strokeWidth="2"
                  strokeDasharray="10 12"
                  fill="none"
                />
                <path
                  d="M 440 -20 Q 420 200 460 440"
                  stroke="white"
                  strokeWidth="2"
                  strokeDasharray="10 12"
                  fill="none"
                />
              </svg>

              {[
                { x: "62%", y: "22%", color: "bg-grouse" },
                { x: "40%", y: "40%", color: "bg-grouse" },
                { x: "56%", y: "58%", color: "bg-alert" },
                { x: "36%", y: "70%", color: "bg-signal" },
                { x: "72%", y: "66%", color: "bg-grouse" },
              ].map((p, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: -20, scale: 0.4 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{
                    delay: 0.2 + i * 0.1,
                    type: "spring",
                    stiffness: 180,
                    damping: 14,
                  }}
                  className="absolute"
                  style={{ left: p.x, top: p.y }}
                >
                  <div className="relative -translate-x-1/2 -translate-y-full">
                    <div
                      className={`h-8 w-8 ${p.color} rounded-full shadow-lg ring-4 ring-white/60`}
                    />
                    <div
                      className={`mx-auto -mt-1 h-3 w-3 rotate-45 ${p.color}`}
                    />
                  </div>
                </motion.div>
              ))}

              <motion.div
                initial={{ opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.9, duration: 0.5 }}
                className="absolute left-1/2 top-8 -translate-x-1/2 rounded-2xl bg-white px-4 py-3 shadow-xl"
              >
                <div className="text-sm font-bold">Shell · Overton Road</div>
                <div className="mt-1">
                  <StatusPill status="working" ago="4m ago" />
                </div>
              </motion.div>

              <div className="absolute bottom-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-white shadow">
                <MapPin className="h-4 w-4 text-grouse" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Pricing ---------------- */
function Pricing() {
  const features = [
    "Live status on every utility",
    "Route-mode alerts along your drive",
    "Out-of-order warnings before you exit",
    "Free plan gives you 3 checks a day",
  ];
  return (
    <section id="pricing" className="bg-paper pb-24">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="grid gap-8 overflow-hidden rounded-3xl bg-signal p-8 md:grid-cols-[1.1fr_1fr] md:p-12"
        >
          <div>
            <div className="eyebrow !text-ink/70">Simple pricing</div>
            <h2 className="mt-3 font-display text-4xl font-bold text-ink md:text-5xl">
              Urban Grouse Plus
            </h2>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-ink/70">
              Unlimited live status on every utility, route-mode alerts, and
              priority coffee reports. Free plan gives you 3 checks a day.
            </p>
            <div className="mt-8 font-display text-6xl font-bold text-ink md:text-7xl">
              £1.49
              <span className="ml-2 text-base font-semibold text-ink/60">
                / month
              </span>
            </div>
            <div className="mt-1 text-xs text-ink/60">
              Cancel anytime · no card fees
            </div>

            <ul className="mt-6 space-y-2">
              {features.map((f) => (
                <li
                  key={f}
                  className="flex items-center gap-2 text-sm text-ink/80"
                >
                  <Check className="h-4 w-4 text-grouse" strokeWidth={3} />
                  {f}
                </li>
              ))}
            </ul>

            <a
              href="#get"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-semibold text-ink-foreground transition hover:opacity-90"
            >
              Start for £1.49/mo
            </a>
          </div>

          <div className="self-center">
            <LiveBoard />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ---------------- FAQ / Reports strip ---------------- */
function Reports() {
  const rows = [
    {
      who: "You",
      verb: "confirmed",
      what: "Car wash working at Shell Overton Road",
      when: "Now",
      ok: true,
    },
    {
      who: "Sam R.",
      verb: "confirmed",
      what: "Jet wash working at BP Broadway",
      when: "2 min ago",
      ok: true,
    },
    {
      who: "Priya K.",
      verb: "reported",
      what: "Car wash out of order at Tesco",
      when: "12 min ago",
      ok: false,
    },
    {
      who: "Site staff",
      verb: "confirmed",
      what: "Car wash busy at Esso Kingsway",
      when: "4 min ago",
      ok: true,
    },
    {
      who: "Marcus B.",
      verb: "confirmed",
      what: "Air machine working",
      when: "8 min ago",
      ok: true,
    },
  ];
  return (
    <section className="bg-paper pb-20">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="eyebrow">Recent reports</div>
        <h2 className="mt-3 font-display text-3xl font-bold md:text-4xl">
          A wave of drivers keeping the map honest.
        </h2>
        <div className="mt-8 overflow-hidden rounded-2xl border border-line bg-card">
          {rows.map((r, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ delay: i * 0.06, duration: 0.4 }}
              className="flex items-center justify-between border-b border-line px-5 py-4 last:border-b-0"
            >
              <div className="flex items-center gap-3">
                <span
                  className={`flex h-6 w-6 items-center justify-center rounded-full ${
                    r.ok
                      ? "bg-status-working-bg text-grouse"
                      : "bg-status-out-bg text-alert"
                  }`}
                >
                  {r.ok ? (
                    <Check className="h-3.5 w-3.5" strokeWidth={3} />
                  ) : (
                    <X className="h-3.5 w-3.5" strokeWidth={3} />
                  )}
                </span>
                <span className="text-sm">
                  <span className="font-bold">{r.who}</span>{" "}
                  <span className="text-ink/60">{r.verb}</span> {r.what}
                </span>
              </div>
              <span className="font-mono text-xs text-ink/50">{r.when}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Page ---------------- */
function Landing() {
  return (
    <div className="min-h-screen bg-paper text-ink">
      <ScrollProgress />
      <Nav />
      <main>
        <Hero />
        <StoryJourney />
        <HowItWorks />
        <Utilities />
        <MapPreview />
        <Pricing />
        <Reports />
      </main>
      <Footer />
    </div>
  );
}
