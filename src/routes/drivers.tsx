import { createFileRoute, Link } from "@tanstack/react-router";
import {
  motion,
  useScroll,
  useTransform,
  useInView,
  useMotionValue,
  useMotionTemplate,
  animate,
  AnimatePresence,
} from "motion/react";
import { useEffect, useRef, useState, useCallback, useMemo } from "react";
import {
  Toilet,
  Sparkles,
  Droplets,
  Wind,
  CreditCard,
  Coffee,
  Clock,
  Fuel,
  Route as RouteIcon,
  CheckCircle2,
  Smartphone,
  Navigation,
  Zap,
  Shield,
  Search,
  MapPin,
  Locate,
  SlidersHorizontal,
  X,
  Check,
  ChevronRight,
  Info,
  Map as MapIcon,
  List as ListIcon,
  ChevronDown,
} from "lucide-react";
import { PageShell, PageHero } from "@/components/site/PageShell";

export const Route = createFileRoute("/drivers")({
  head: () => ({
    meta: [
      { title: "For drivers — Urban Grouse" },
      {
        name: "description",
        content:
          "Save time, fuel, and frustration. Urban Grouse tells you which forecourt utilities actually work before you pull in.",
      },
      { property: "og:title", content: "Urban Grouse for drivers" },
      {
        property: "og:description",
        content:
          "Real-time forecourt utilities for every UK petrol station on your route.",
      },
    ],
  }),
  component: DriversPage,
});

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

/* ---------------- Mouse Parallax ---------------- */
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
function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const mv = useMotionValue(0);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  useEffect(() => {
    if (!inView) return;
    const c = animate(mv, to, { duration: 1.6, ease: [0.22, 1, 0.36, 1] });
    const un = mv.on("change", (v) => {
      if (ref.current) {
        ref.current.textContent = `${Math.round(v).toLocaleString()}${suffix}`;
      }
    });
    return () => {
      c.stop();
      un();
    };
  }, [inView, to, mv, suffix]);
  return <span ref={ref}>0</span>;
}

const utilities = [
  { icon: Toilet, name: "Toilets", copy: "Never gamble on the next stop." },
  {
    icon: Sparkles,
    name: "Car wash",
    copy: "Jet working? Confirmed in minutes.",
  },
  { icon: Droplets, name: "Screenwash", copy: "Top-up without the guesswork." },
  {
    icon: Wind,
    name: "Air machine",
    copy: "Confirmed hourly by other drivers.",
  },
  { icon: CreditCard, name: "ATM", copy: "Cash out, live-checked." },
  { icon: Coffee, name: "Coffee", copy: "Real product list, right now." },
];

const wins = [
  { icon: Clock, stat: 27, unit: "min", label: "saved per week on wasted stops" },
  { icon: Fuel, stat: 1.2, unit: "L", label: "less fuel burnt on U-turns" },
  { icon: RouteIcon, stat: 3.4, unit: "mi", label: "shorter average detour" },
];

/* ---------------- Simulator Constants & Types ---------------- */
type Status = "working" | "busy" | "out" | "none";

interface Station {
  id: string;
  brand: string;
  name: string;
  address: string;
  distance: number;
  price: number;
  fuelType: "petrol" | "diesel" | "premium";
  x: number;
  y: number;
  utilities: {
    toilet: Status;
    carwash: Status;
    screenwash: Status;
    air: Status;
    atm: Status;
    coffee: Status;
  };
  lastUpdated: string;
}

const regionalStations: Record<string, Station[]> = {
  reading: [
    {
      id: "read-01",
      brand: "Shell",
      name: "Shell · Overton Road",
      address: "142 Overton Rd, Reading, RG1",
      distance: 0.4,
      price: 142.9,
      fuelType: "petrol",
      x: 220,
      y: 200,
      utilities: {
        toilet: "working",
        carwash: "working",
        screenwash: "working",
        air: "working",
        atm: "working",
        coffee: "busy",
      },
      lastUpdated: "4m ago",
    },
    {
      id: "read-02",
      brand: "BP",
      name: "BP · Broadway Services",
      address: "Broadway Rd, Reading, RG1",
      distance: 1.1,
      price: 141.5,
      fuelType: "diesel",
      x: 480,
      y: 150,
      utilities: {
        toilet: "working",
        carwash: "busy",
        screenwash: "working",
        air: "working",
        atm: "working",
        coffee: "working",
      },
      lastUpdated: "12m ago",
    },
    {
      id: "read-03",
      brand: "Tesco",
      name: "Tesco · Aldermoor",
      address: "Aldermoor Way, Reading, RG30",
      distance: 1.8,
      price: 139.9,
      fuelType: "petrol",
      x: 320,
      y: 380,
      utilities: {
        toilet: "working",
        carwash: "out",
        screenwash: "working",
        air: "out",
        atm: "working",
        coffee: "working",
      },
      lastUpdated: "1h ago",
    },
    {
      id: "read-04",
      brand: "Esso",
      name: "Esso · Kingsway",
      address: "Kingsway, Reading, RG4",
      distance: 2.3,
      price: 143.2,
      fuelType: "premium",
      x: 180,
      y: 490,
      utilities: {
        toilet: "working",
        carwash: "working",
        screenwash: "working",
        air: "working",
        atm: "working",
        coffee: "working",
      },
      lastUpdated: "25m ago",
    },
    {
      id: "read-05",
      brand: "MFG",
      name: "MFG · Perry Barr",
      address: "Wigmore Ln, Reading, RG5",
      distance: 3.0,
      price: 140.7,
      fuelType: "petrol",
      x: 580,
      y: 450,
      utilities: {
        toilet: "working",
        carwash: "working",
        screenwash: "working",
        air: "working",
        atm: "working",
        coffee: "working",
      },
      lastUpdated: "44m ago",
    },
  ],
  london: [
    {
      id: "lon-01",
      brand: "BP",
      name: "BP · Regent's Park",
      address: "Outer Circle, London, NW1",
      distance: 0.8,
      price: 146.9,
      fuelType: "premium",
      x: 260,
      y: 220,
      utilities: {
        toilet: "working",
        carwash: "working",
        screenwash: "working",
        air: "busy",
        atm: "working",
        coffee: "working",
      },
      lastUpdated: "2m ago",
    },
    {
      id: "lon-02",
      brand: "Shell",
      name: "Shell · City Road",
      address: "City Rd, London, EC1V",
      distance: 1.5,
      price: 148.5,
      fuelType: "petrol",
      x: 520,
      y: 190,
      utilities: {
        toilet: "out",
        carwash: "working",
        screenwash: "working",
        air: "working",
        atm: "working",
        coffee: "working",
      },
      lastUpdated: "8m ago",
    },
    {
      id: "lon-03",
      brand: "Esso",
      name: "Esso · Westminster",
      address: "Horseferry Rd, London, SW1P",
      distance: 2.1,
      price: 149.2,
      fuelType: "diesel",
      x: 350,
      y: 420,
      utilities: {
        toilet: "working",
        carwash: "out",
        screenwash: "working",
        air: "working",
        atm: "working",
        coffee: "working",
      },
      lastUpdated: "30m ago",
    },
  ],
  manchester: [
    {
      id: "man-01",
      brand: "Shell",
      name: "Shell · Piccadilly",
      address: "Piccadilly, Manchester, M1",
      distance: 0.5,
      price: 141.9,
      fuelType: "petrol",
      x: 300,
      y: 260,
      utilities: {
        toilet: "working",
        carwash: "busy",
        screenwash: "working",
        air: "working",
        atm: "working",
        coffee: "working",
      },
      lastUpdated: "6m ago",
    },
    {
      id: "man-02",
      brand: "Asda",
      name: "Asda · Hulme",
      address: "Princess Rd, Manchester, M15",
      distance: 1.2,
      price: 137.9,
      fuelType: "diesel",
      x: 210,
      y: 410,
      utilities: {
        toilet: "working",
        carwash: "working",
        screenwash: "working",
        air: "out",
        atm: "working",
        coffee: "working",
      },
      lastUpdated: "14m ago",
    },
  ],
};

const utilityMetadata = [
  { key: "toilet" as const, name: "Toilets", icon: Toilet },
  { key: "carwash" as const, name: "Car wash", icon: Sparkles },
  { key: "screenwash" as const, name: "Screenwash", icon: Droplets },
  { key: "air" as const, name: "Air machine", icon: Wind },
  { key: "atm" as const, name: "ATM", icon: CreditCard },
  { key: "coffee" as const, name: "Coffee", icon: Coffee },
];

const statusColors: Record<Status, { dot: string; text: string; bg: string; pin: string }> = {
  working: {
    dot: "bg-grouse",
    text: "text-grouse",
    bg: "bg-status-working-bg",
    pin: "#087842",
  },
  busy: {
    dot: "bg-status-busy",
    text: "text-status-busy",
    bg: "bg-status-busy-bg",
    pin: "#c28100",
  },
  out: {
    dot: "bg-alert",
    text: "text-alert",
    bg: "bg-status-out-bg",
    pin: "#D6402C",
  },
  none: {
    dot: "bg-line",
    text: "text-ink/40",
    bg: "bg-line/20",
    pin: "#E6E3D8",
  },
};

/* ---------------- Interactive Demo Widget ---------------- */
function LiveMapSimulator() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeRegion, setActiveRegion] = useState("reading");
  const [activeUtilityFilter, setActiveUtilityFilter] = useState<string>("all");
  const [selectedStation, setSelectedStation] = useState<Station | null>(null);
  const [locatePulse, setLocatePulse] = useState(false);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [sortOption, setSortOption] = useState<"distance" | "price" | "status">("distance");
  const [fuelFilter, setFuelFilter] = useState<"all" | "petrol" | "diesel" | "premium">("all");

  const mapContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const q = searchQuery.toLowerCase();
    if (q.includes("london")) {
      setActiveRegion("london");
      setSelectedStation(null);
    } else if (q.includes("manchester")) {
      setActiveRegion("manchester");
      setSelectedStation(null);
    } else if (q.includes("reading")) {
      setActiveRegion("reading");
      setSelectedStation(null);
    }
  }, [searchQuery]);

  const stations = useMemo(() => {
    return regionalStations[activeRegion] || regionalStations.reading;
  }, [activeRegion]);

  const filteredStations = useMemo(() => {
    let result = [...stations];
    if (activeUtilityFilter !== "all") {
      result = result.filter(
        (st) => st.utilities[activeUtilityFilter as keyof Station["utilities"]] === "working"
      );
    }
    if (fuelFilter !== "all") {
      result = result.filter((st) => st.fuelType === fuelFilter);
    }
    if (sortOption === "distance") {
      result.sort((a, b) => a.distance - b.distance);
    } else if (sortOption === "price") {
      result.sort((a, b) => a.price - b.price);
    } else if (sortOption === "status") {
      result.sort((a, b) => {
        const u = activeUtilityFilter === "all" ? "carwash" : activeUtilityFilter;
        const sa = a.utilities[u as keyof Station["utilities"]];
        const sb = b.utilities[u as keyof Station["utilities"]];
        if (sa === "working" && sb !== "working") return -1;
        if (sa !== "working" && sb === "working") return 1;
        return 0;
      });
    }
    return result;
  }, [stations, activeUtilityFilter, fuelFilter, sortOption]);

  const mapCenter = useMemo(() => {
    if (selectedStation) {
      return { x: 400 - selectedStation.x, y: 300 - selectedStation.y };
    }
    if (activeRegion === "london") return { x: 400 - 330, y: 300 - 290 };
    if (activeRegion === "manchester") return { x: 400 - 310, y: 300 - 280 };
    return { x: 400 - 360, y: 300 - 330 };
  }, [selectedStation, activeRegion]);

  const handleLocate = () => {
    setLocatePulse(true);
    setSelectedStation(null);
    setTimeout(() => setLocatePulse(false), 2000);
  };

  return (
    <div className="relative rounded-3xl border border-line bg-card overflow-hidden shadow-xl h-[600px] flex flex-col">
      {/* Widget Header search bar */}
      <div className="border-b border-line bg-card px-4 py-3 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between z-20">
        <div className="flex flex-1 items-center gap-2 max-w-md">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-ink/40" />
            <input
              type="text"
              placeholder="Search Reading, London, Manchester..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-lg border border-line bg-paper pl-8 pr-4 py-1.5 text-xs focus:border-grouse focus:outline-none transition"
            />
          </div>
          <button
            onClick={() => setIsFilterOpen(true)}
            className="flex items-center gap-1 rounded-lg border border-line bg-paper px-3 py-1.5 text-xs font-semibold hover:bg-line/20 transition shrink-0"
          >
            <SlidersHorizontal className="h-3 w-3 text-ink" />
            <span>Filters</span>
          </button>
        </div>

        {/* Quick Utility filters */}
        <div className="flex items-center gap-1.5 overflow-x-auto py-0.5 no-scrollbar">
          <button
            onClick={() => {
              setActiveUtilityFilter("all");
              setSelectedStation(null);
            }}
            className={`rounded-full px-2.5 py-1 text-[11px] font-semibold whitespace-nowrap transition ${
              activeUtilityFilter === "all" ? "bg-ink text-white" : "bg-paper border border-line text-ink"
            }`}
          >
            All
          </button>
          {utilityMetadata.map((u) => {
            const Icon = u.icon;
            return (
              <button
                key={u.key}
                onClick={() => {
                  setActiveUtilityFilter(u.key);
                  setSelectedStation(null);
                }}
                className={`flex items-center gap-1 rounded-full px-2 py-1 text-[11px] font-semibold whitespace-nowrap transition ${
                  activeUtilityFilter === u.key ? "bg-grouse text-white" : "bg-paper border border-line text-ink"
                }`}
              >
                <Icon className="h-3 w-3" />
                {u.name}
              </button>
            );
          })}
        </div>
      </div>

      {/* Split view */}
      <div className="flex-1 flex overflow-hidden relative">
        {/* Sidebar list */}
        <div className="w-[180px] sm:w-[240px] md:w-[260px] bg-card border-r border-line flex flex-col h-full shrink-0 relative z-10">
          <div className="p-3 border-b border-line bg-paper/30 flex items-center justify-between text-[10px] text-ink/50 uppercase tracking-widest font-mono">
            <span>
              {filteredStations.length} station{filteredStations.length !== 1 ? "s" : ""}
            </span>
          </div>

          <div className="flex-1 overflow-y-auto p-2 space-y-2">
            <AnimatePresence mode="popLayout">
              {filteredStations.length === 0 ? (
                <div className="py-8 text-center text-ink/40 text-xs">No results found</div>
              ) : (
                filteredStations.map((st) => {
                  const isSelected = selectedStation?.id === st.id;
                  return (
                    <div
                      key={st.id}
                      onClick={() => setSelectedStation(st)}
                      className={`p-2.5 rounded-xl border cursor-pointer transition ${
                        isSelected
                          ? "border-grouse bg-grouse/[0.01] shadow-sm ring-1 ring-grouse"
                          : "border-line bg-card hover:border-line hover:shadow-xs"
                      }`}
                    >
                      <div className="flex justify-between items-start gap-1">
                        <div>
                          <h4 className="font-display font-bold text-xs text-ink tracking-tight truncate max-w-[130px] sm:max-w-none">
                            {st.name}
                          </h4>
                          <span className="text-[10px] font-mono text-grouse mt-0.5 block bg-grouse/10 rounded px-1 w-max">
                            {st.price.toFixed(1)}p/L
                          </span>
                        </div>
                        <span className="font-display font-bold text-[10px] text-ink whitespace-nowrap">{st.distance} mi</span>
                      </div>
                    </div>
                  );
                })
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Map Panel */}
        <div className="flex-1 bg-paper relative h-full flex flex-col justify-end">
          <div className="absolute inset-0 overflow-hidden">
            <div ref={mapContainerRef} className="w-full h-full relative bg-[#EBF3EC]">
              <motion.svg
                width="100%"
                height="100%"
                viewBox="0 0 800 600"
                preserveAspectRatio="xMidYMid slice"
                animate={{ x: mapCenter.x, y: mapCenter.y }}
                transition={{ type: "spring", stiffness: 120, damping: 18 }}
                className="absolute inset-0 origin-center"
              >
                <rect x="50" y="50" width="300" height="200" rx="30" fill="#DCEBDE" />
                <rect x="450" y="350" width="280" height="220" rx="40" fill="#DCEBDE" />
                <rect x="500" y="50" width="220" height="150" rx="20" fill="#DCEBDE" />

                <path d="M -100,280 C 150,300 280,240 450,340 T 900,310" stroke="#CCE2F0" strokeWidth="32" fill="none" />
                <path d="M -100,280 C 150,300 280,240 450,340 T 900,310" stroke="#D8EBFA" strokeWidth="24" fill="none" />

                <path d="M 120,-50 L 130,650" stroke="#DFDBD0" strokeWidth="14" fill="none" />
                <path d="M 120,-50 L 130,650" stroke="#FFFFFF" strokeWidth="8" fill="none" />
                <path d="M -50,210 C 300,160 520,260 850,190" stroke="#DFDBD0" strokeWidth="14" fill="none" />
                <path d="M -50,210 C 300,160 520,260 850,190" stroke="#FFFFFF" strokeWidth="8" fill="none" />
                <path d="M -50,420 C 400,470 420,280 850,460" stroke="#DFDBD0" strokeWidth="14" fill="none" />
                <path d="M -50,420 C 400,470 420,280 850,460" stroke="#FFFFFF" strokeWidth="8" fill="none" />

                {/* Simulated Geolocation pulse */}
                <g transform={`translate(${activeRegion === "london" ? 330 : activeRegion === "manchester" ? 310 : 360}, ${activeRegion === "london" ? 290 : activeRegion === "manchester" ? 280 : 330})`}>
                  <circle cx="0" cy="0" r="16" fill="#087842" fillOpacity="0.1" />
                  <motion.circle
                    cx="0"
                    cy="0"
                    r="16"
                    fill="#087842"
                    fillOpacity="0.15"
                    animate={{ scale: [1, 2.0, 1], opacity: [0.6, 0, 0.6] }}
                    transition={{ duration: 2.2, repeat: Infinity }}
                  />
                  <circle cx="0" cy="0" r="5" fill="#FFFFFF" />
                  <circle cx="0" cy="0" r="3.5" fill="#087842" />
                </g>

                {/* Interactive markers */}
                {filteredStations.map((st) => {
                  const isSelected = selectedStation?.id === st.id;
                  const u = activeUtilityFilter === "all" ? "carwash" : activeUtilityFilter;
                  const status = st.utilities[u as keyof Station["utilities"]];
                  const pinColor = statusColors[status]?.pin || "#087842";
                  return (
                    <g
                      key={st.id}
                      transform={`translate(${st.x}, ${st.y})`}
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedStation(st);
                      }}
                      className="cursor-pointer"
                    >
                      {isSelected && (
                        <motion.circle
                          r="20"
                          fill={pinColor}
                          fillOpacity="0.15"
                          animate={{ scale: [0.9, 1.3, 0.9] }}
                          transition={{ duration: 1.6, repeat: Infinity }}
                        />
                      )}
                      <motion.path
                        d="M 0,0 C -4,-7 -7,-10 -7,-14 A 7,7 0 1,1 7,-14 C 7,-10 4,-7 0,0 Z"
                        fill={pinColor}
                        stroke="#FFFFFF"
                        strokeWidth="1.5"
                        animate={isSelected ? { y: [-14, -18, -14] } : { y: -14 }}
                        transition={isSelected ? { duration: 1.2, repeat: Infinity } : {}}
                      />
                      <circle cx="0" cy="-14" r="2.2" fill="#FFFFFF" />
                    </g>
                  );
                })}
              </motion.svg>
            </div>
          </div>

          {/* Locate me button */}
          <div className="absolute right-3 bottom-3 z-20">
            <button
              onClick={handleLocate}
              className="h-9 w-9 rounded-full bg-card border border-line shadow flex items-center justify-center text-ink hover:bg-paper transition relative"
            >
              <Locate className="h-4.5 w-4.5" />
              {locatePulse && <span className="absolute inset-0 rounded-full border-2 border-grouse animate-ping" />}
            </button>
          </div>

          {/* Popup Panel */}
          <AnimatePresence>
            {selectedStation && (
              <motion.div
                initial={{ opacity: 0, y: 15, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 15, scale: 0.96 }}
                className="absolute left-3 right-3 bottom-3 sm:left-4 sm:right-auto sm:w-[280px] z-30 bg-card rounded-xl border border-line p-4 shadow-xl"
              >
                <div className="flex justify-between items-start gap-2">
                  <div>
                    <span className="text-[9px] font-mono uppercase tracking-wider text-grouse bg-grouse/10 rounded px-1">
                      {selectedStation.brand}
                    </span>
                    <h5 className="font-display font-bold text-sm text-ink mt-1 truncate max-w-[190px]">
                      {selectedStation.name}
                    </h5>
                  </div>
                  <button
                    onClick={() => setSelectedStation(null)}
                    className="text-ink/30 hover:text-ink h-6 w-6 rounded-full bg-paper flex items-center justify-center transition"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </div>
                {/* Utilities grids */}
                <div className="mt-3 pt-3 border-t border-line grid grid-cols-6 gap-1">
                  {utilityMetadata.map((u) => {
                    const Icon = u.icon;
                    const status = selectedStation.utilities[u.key];
                    const sColors = statusColors[status];
                    return (
                      <div key={u.key} className="flex flex-col items-center">
                        <div className={`h-6 w-6 rounded-md bg-paper flex items-center justify-center ${sColors.text}`}>
                          <Icon className="h-3.5 w-3.5" />
                        </div>
                        <div className={`h-1 w-1 rounded-full mt-1 ${sColors.dot}`} />
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Filters Drawer */}
      <AnimatePresence>
        {isFilterOpen && (
          <div className="fixed inset-0 z-50 flex justify-end">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.3 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsFilterOpen(false)}
              className="absolute inset-0 bg-ink"
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              className="relative w-72 bg-card h-full flex flex-col shadow-xl"
            >
              <div className="p-4 border-b border-line flex items-center justify-between">
                <h4 className="font-display font-bold text-sm text-ink">Filters</h4>
                <button onClick={() => setIsFilterOpen(false)} className="h-6 w-6 rounded-full bg-paper flex items-center justify-center">
                  <X className="h-3.5 w-3.5 text-ink" />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto p-4 space-y-4 text-xs">
                <div>
                  <div className="font-semibold mb-2">Sort By</div>
                  <div className="grid grid-cols-3 gap-1">
                    {["distance", "price", "status"].map((opt) => (
                      <button
                        key={opt}
                        onClick={() => setSortOption(opt as any)}
                        className={`p-1.5 rounded-lg border text-center capitalize font-semibold ${
                          sortOption === opt ? "bg-ink text-white" : "border-line bg-paper text-ink/70"
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <div className="font-semibold mb-2">Fuel Type</div>
                  <div className="space-y-1">
                    {["all", "petrol", "diesel", "premium"].map((fuel) => (
                      <button
                        key={fuel}
                        onClick={() => setFuelFilter(fuel as any)}
                        className={`w-full flex items-center justify-between p-2 rounded-lg border text-left font-semibold capitalize ${
                          fuelFilter === fuel ? "bg-grouse/10 border-grouse text-grouse" : "border-line bg-paper text-ink/75"
                        }`}
                      >
                        {fuel}
                        {fuelFilter === fuel && <Check className="h-3 w-3" />}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
              <div className="p-4 border-t border-line">
                <button
                  onClick={() => setIsFilterOpen(false)}
                  className="w-full py-2.5 rounded-full bg-grouse text-white font-bold text-xs shadow"
                >
                  Apply
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ---------------- Main Page Component ---------------- */
function DriversPage() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: sectionScroll } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const bgY = useTransform(sectionScroll, [0, 1], [0, -80]);
  const bgScale = useTransform(sectionScroll, [0, 0.5, 1], [0.96, 1, 0.96]);
  const { rotateX: bgRX, rotateY: bgRY } = useMouseParallax(3);

  return (
    <PageShell>
      <PageHero
        eyebrow="For drivers"
        title={<>Your car deserves <span className="text-grouse">an honest map.</span></>}
      />

      <section
        ref={sectionRef}
        className="relative overflow-hidden bg-paper pt-10 pb-16 md:pt-14 md:pb-20"
      >
        <motion.div
          className="pointer-events-none absolute inset-0"
          style={{ perspective: 1200, rotateX: bgRX, rotateY: bgRY }}
          aria-hidden
        >
          <motion.div
            className="absolute left-1/4 top-1/3 h-96 w-96 rounded-full bg-grouse/[0.05] blur-3xl"
            style={{ y: bgY, scale: bgScale }}
          />
          <motion.div
            className="absolute right-1/4 top-2/3 h-80 w-80 rounded-full bg-signal/[0.04] blur-3xl"
            style={{
              y: useTransform(sectionScroll, [0, 1], [40, -40]),
            }}
          />
        </motion.div>

        <div className="relative mx-auto max-w-7xl px-5 md:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-lg leading-relaxed text-ink/70"
            >
              Every utility on every UK forecourt, live-status-tracked so your
              next stop is your best stop. No more wasted exits or unpleasant
              surprises.
            </motion.p>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {wins.map((w, i) => (
              <motion.div
                key={w.label}
                initial={{ opacity: 0, y: 40, rotateX: 10 }}
                whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{
                  duration: 0.7,
                  delay: i * 0.12,
                  ease: [0.22, 1, 0.36, 1],
                }}
                style={{ transformStyle: "preserve-3d", perspective: 800 }}
              >
                <TiltCard intensity={6} glare>
                  <div className="rounded-2xl border border-line bg-card p-6">
                    <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-signal text-ink">
                      <w.icon className="h-5 w-5" />
                    </div>
                    <div className="mt-5 font-display text-4xl font-bold">
                      <Counter to={w.stat} />
                      <span className="ml-1 text-2xl text-grouse">{w.unit}</span>
                    </div>
                    <div className="mt-1 text-sm text-ink/60">{w.label}</div>
                  </div>
                </TiltCard>
              </motion.div>
            ))}
          </div>

          {/* Interactive Live Map Simulator Section */}
          <div className="mt-20">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-10"
            >
              <div className="eyebrow">Interactive Demo</div>
              <h2 className="mt-3 font-display text-4xl font-bold md:text-5xl">
                Try the live map status.
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-sm text-ink/60">
                Test the simulator below. Filter by utilities, click station cards, drag the map, or query different cities.
              </p>
            </motion.div>
            
            <LiveMapSimulator />
          </div>

          <div className="mt-20">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center"
            >
              <div className="eyebrow">What we track</div>
              <h2 className="mt-3 font-display text-4xl font-bold md:text-5xl">
                Six things worth knowing.
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-base text-ink/60">
                Live status on every utility, updated every few seconds by
                drivers and staff on the ground.
              </p>
            </motion.div>

            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {utilities.map((u, i) => (
                <motion.div
                  key={u.name}
                  initial={{ opacity: 0, y: 30, scale: 0.95 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{
                    duration: 0.6,
                    delay: i * 0.06,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <TiltCard intensity={5} glare>
                    <div className="group relative overflow-hidden rounded-2xl border border-line bg-card p-5 transition-shadow hover:shadow-lg">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-status-working-bg text-grouse">
                        <u.icon className="h-5 w-5" />
                      </div>
                      <div className="mt-5 font-display text-lg font-bold">
                        {u.name}
                      </div>
                      <p className="mt-1 text-sm text-ink/60">{u.copy}</p>
                    </div>
                  </TiltCard>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="mt-20">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center"
            >
              <div className="eyebrow">How it works</div>
              <h2 className="mt-3 font-display text-4xl font-bold md:text-5xl">
                Three taps to a better stop.
              </h2>
            </motion.div>
            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {[
                {
                  icon: Smartphone,
                  title: "Open the app",
                  copy: "See nearby stations with live utility status at a glance. Green means working, red means out of order, amber means busy.",
                },
                {
                  icon: Navigation,
                  title: "Pick your stop",
                  copy: "Filter by the utility you need — car wash, toilet, air, ATM, coffee. Tap any station to see full details and recent reports.",
                },
                {
                  icon: CheckCircle2,
                  title: "Go with confidence",
                  copy: "Get directions to a station that actually has what you need working. Arrive, confirm, and help the next driver.",
                },
              ].map((step, i) => (
                <motion.div
                  key={step.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{
                    duration: 0.6,
                    delay: i * 0.1,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <TiltCard intensity={5} glare>
                    <div className="rounded-2xl border border-line bg-card p-6">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-grouse/10 text-grouse">
                        <step.icon className="h-6 w-6" />
                      </div>
                      <div className="mt-4 font-mono text-xs uppercase tracking-widest text-grouse">
                        Step 0{i + 1}
                      </div>
                      <h3 className="mt-2 font-display text-xl font-bold">
                        {step.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-ink/60">
                        {step.copy}
                      </p>
                    </div>
                  </TiltCard>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="mt-20">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center"
            >
              <div className="eyebrow">Community powered</div>
              <h2 className="mt-3 font-display text-4xl font-bold md:text-5xl">
                Honest data from real drivers.
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-base text-ink/60">
                Every status is confirmed or reported by someone who was just
                there. Staff and drivers keep the map true, minute by minute.
              </p>
            </motion.div>
            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              {[
                {
                  icon: Clock,
                  title: "Live updates every 5 seconds",
                  copy: "Status tiles refresh constantly. You're never looking at stale data.",
                },
                {
                  icon: MapPin,
                  title: "Full UK coverage",
                  copy: "Over 8,300 forecourts tracked across the country. From motorway services to village pumps.",
                },
                {
                  icon: Shield,
                  title: "Driver-verified reports",
                  copy: "Each report is tagged with a timestamp and source. Recent reports get priority.",
                },
                {
                  icon: Zap,
                  title: "Route-aware alerts",
                  copy: "Set your route and we'll alert you to stations on your path with the utilities you need.",
                },
              ].map((item, i) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{
                    duration: 0.6,
                    delay: i * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="flex gap-4 rounded-2xl border border-line bg-card p-6"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-ink text-signal">
                    <item.icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-base font-bold">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm text-ink/60">{item.copy}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.97 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="mt-20"
          >
            <TiltCard intensity={4}>
              <div className="relative overflow-hidden rounded-3xl bg-signal px-8 py-10">
                <motion.div
                  className="pointer-events-none absolute -inset-20 rounded-full bg-ink/[0.03] blur-3xl"
                  style={{
                    x: useTransform(sectionScroll, [0, 1], [-60, 60]),
                  }}
                />
                <div className="relative flex flex-wrap items-center justify-between gap-6">
                  <div>
                    <div className="flex items-center gap-2">
                      <Shield className="h-5 w-5 text-ink" />
                      <span className="font-display text-2xl font-bold text-ink md:text-3xl">
                        £1.49/mo. Cancel anytime.
                      </span>
                    </div>
                    <div className="mt-1 text-sm text-ink/70">
                      Free plan gives you 3 checks a day. No commitment.
                    </div>
                  </div>
                  <Link
                    to="/get-app"
                    className="group inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-semibold text-ink-foreground transition hover:opacity-90"
                  >
                    <Zap className="h-4 w-4 text-signal transition group-hover:rotate-12" />
                    Get the app
                  </Link>
                </div>
              </div>
            </TiltCard>
          </motion.div>
        </div>
      </section>
    </PageShell>
  );
}
