import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import { PageShell } from "@/components/site/PageShell";

export const Route = createFileRoute("/login")({
  head: () => ({
    meta: [
      { title: "Log in — Urban Grouse" },
      {
        name: "description",
        content:
          "Log in to Urban Grouse to see live forecourt utilities on your route.",
      },
    ],
  }),
  component: LoginPage,
});

function LoginPage() {
  return (
    <PageShell>
      <section className="relative flex min-h-[80vh] items-center overflow-hidden bg-paper">
        <div className="pointer-events-none absolute -left-24 top-24 h-72 w-72 rounded-full bg-signal/50 blur-3xl" />
        <div className="mx-auto grid w-full max-w-6xl gap-10 px-5 md:grid-cols-2 md:px-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="eyebrow">Welcome back</div>
            <h1 className="mt-3 font-display text-5xl font-bold leading-[1.05] md:text-6xl">
              Log back into the honest map.
            </h1>
            <p className="mt-4 max-w-md text-ink/70">
              Pick up your route, your saved stations, and your reporting
              streak.
            </p>
          </motion.div>
          <motion.form
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            onSubmit={(e) => e.preventDefault()}
            className="self-center rounded-3xl border border-line bg-card p-8 shadow-lg"
          >
            <div className="grid gap-4">
              <label className="text-sm">
                <span className="font-semibold">Email</span>
                <input
                  type="email"
                  required
                  className="mt-2 w-full rounded-lg border border-line bg-paper px-4 py-3"
                  placeholder="you@example.com"
                />
              </label>
              <label className="text-sm">
                <span className="font-semibold">Password</span>
                <input
                  type="password"
                  required
                  className="mt-2 w-full rounded-lg border border-line bg-paper px-4 py-3"
                  placeholder="••••••••"
                />
              </label>
              <button className="mt-2 inline-flex items-center justify-center rounded-full bg-grouse px-6 py-3 text-sm font-semibold text-grouse-foreground">
                Log in
              </button>
              <div className="text-center text-xs text-ink/60">
                No account?{" "}
                <Link to="/get-app" className="font-semibold text-grouse">
                  Get the app
                </Link>
              </div>
            </div>
          </motion.form>
        </div>
      </section>
    </PageShell>
  );
}
