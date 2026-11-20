
import Link from "next/link";

const features = [
  {
    title: "Curated workouts",
    text: "Strength, cardio and mobility plans built for every level, from beginner to advanced.",
    icon: "💪",
  },
  {
    title: "Clear exercise plans",
    text: "Every workout lists the exact exercises, sets and reps, so you never have to guess.",
    icon: "📋",
  },
  {
    title: "Save your favorites",
    text: "Bookmark the routines you love and come back to them any time.",
    icon: "❤️",
  },
];

const stats = [
  { value: "50+", label: "Workouts" },
  { value: "3", label: "Levels" },
  { value: "24/7", label: "Access" },
];

export const metadata = {
  title: "About | PulseFit",
  description: "Learn more about PulseFit and our mission.",
};

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-base-100 text-base-content">
      <div className="mx-auto max-w-6xl px-6 py-16 lg:py-24">

        {/* Hero */}
        <section className="text-center">
          <div className="badge badge-lg border-none bg-red-100 text-[#E63946] font-semibold">
            ABOUT PULSEFIT
          </div>

          <h1 className="mt-5 text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
            Train smarter with{" "}
            <span className="text-[#E63946]">PulseFit</span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-base-content/65 sm:text-lg">
            PulseFit is a simple fitness platform that helps you find the right
            workout, follow a clear plan, and stay consistent, whether you are
            just starting out or already training hard.
          </p>

          <Link
            href="/workouts"
            className="btn mt-8 border-none bg-[#E63946] px-8 text-white hover:bg-[#c92d39]"
          >
            Explore Workouts
            <span aria-hidden="true">→</span>
          </Link>
        </section>

        {/* Stats */}
        <section className="mt-16 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {stats.map((s) => (
            <div
              key={s.label}
              className="card border border-base-300 bg-base-200/60 shadow-sm"
            >
              <div className="card-body items-center py-8 text-center">
                <h2 className="text-4xl font-extrabold text-[#16834A]">
                  {s.value}
                </h2>
                <p className="mt-1 text-sm font-medium text-base-content/60">
                  {s.label}
                </p>
              </div>
            </div>
          ))}
        </section>

        {/* Mission */}
        <section className="mt-24 grid items-center gap-8 md:grid-cols-2">
          <div>
            <p className="text-sm font-bold uppercase tracking-widest text-[#16834A]">
              Our purpose
            </p>

            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
              Our mission
            </h2>

            <p className="mt-5 leading-8 text-base-content/65">
              We believe fitness should be accessible to everyone. Our goal is
              to remove the confusion from working out by giving you structured,
              easy-to-follow plans that fit your level and your schedule.
            </p>
          </div>

          <div className="card border border-base-300 bg-base-200 shadow-sm">
            <div className="card-body p-8 sm:p-10">
              <div className="text-4xl">🎯</div>
              <h3 className="mt-3 text-xl font-bold">
                Fitness made simple
              </h3>
              <p className="leading-7 text-base-content/65">
                Find your routine, follow your plan, and build healthy habits
                one workout at a time.
              </p>
              <div className="mt-3 h-1.5 w-20 rounded-full bg-[#16834A]" />
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="mt-24">
          <div className="text-center">
            <p className="text-sm font-bold uppercase tracking-widest text-[#16834A]">
              Why PulseFit
            </p>

            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
              Everything you need to stay on track
            </h2>

            <p className="mx-auto mt-4 max-w-xl text-base-content/60">
              Simple tools and structured workouts to make your fitness
              journey easier.
            </p>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {features.map((f) => (
              <div
                key={f.title}
                className="card border border-base-300 bg-base-100 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#16834A]/50 hover:shadow-lg"
              >
                <div className="card-body p-7">
                  <div className="flex size-14 items-center justify-center rounded-2xl bg-green-100 text-2xl">
                    {f.icon}
                  </div>

                  <h3 className="mt-3 text-lg font-bold">
                    {f.title}
                  </h3>

                  <p className="text-sm leading-7 text-base-content/60">
                    {f.text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="mt-24 overflow-hidden rounded-3xl bg-[#E63946] px-6 py-14 text-center text-white shadow-lg sm:px-12">
          <h2 className="text-3xl font-extrabold sm:text-4xl">
            Ready to get moving?
          </h2>

          <p className="mx-auto mt-4 max-w-xl leading-7 text-white/85">
            Pick a workout and start your first session today.
          </p>

          <Link
            href="/workouts"
            className="btn mt-7 border-none bg-white px-8 text-[#E63946] hover:bg-gray-100"
          >
            Browse Workouts
            <span aria-hidden="true">→</span>
          </Link>
        </section>

      </div>
    </main>
  );
}
