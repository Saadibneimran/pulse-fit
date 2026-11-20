
import Image from "next/image";
import Link from "next/link";
import WorkoutCard from "./components/workouts";
import { workouts } from "./data/workouts";

const categories = [
  {
    name: "Strength Training",
    type: "BUILD MUSCLE",
    image: "/images/1st.png",
    number: "01",
  },
  {
    name: "Cardio Training",
    type: "IMPROVE ENDURANCE",
    image: "/images/2nd.png",
    number: "02",
  },
  {
    name: "Full Body",
    type: "TOTAL FITNESS",
    image: "/images/3rd.png",
    number: "03",
  },
];

const features = [
  {
    number: "01",
    title: "Structured workouts",
    description:
      "Every routine comes with clear exercises, sets and reps to help you train with confidence.",
  },
  {
    number: "02",
    title: "Made for every level",
    description:
      "Whether you are just starting or already experienced, find a routine that suits you.",
  },
  {
    number: "03",
    title: "Keep your favorites",
    description:
      "Save the workouts you enjoy and easily return to them whenever you need.",
  },
];

const stats = [
  { value: "50+", label: "Workout routines" },
  { value: "10K+", label: "Fitness enthusiasts" },
  { value: "4.9/5", label: "Community rating" },
];

export default function HomePage() {
  const featured = workouts.slice(0, 3);

  return (
    <main className="overflow-hidden bg-white text-[#171717]">

      {/* HERO SECTION */}
      <section className="mx-auto max-w-[1400px] px-5 pb-16 pt-10 sm:px-8 lg:px-12 lg:pb-24 lg:pt-16">
        <div className="grid items-center gap-12 lg:grid-cols-2">

          {/* Hero content */}
          <div>
            <div className="mb-7 flex items-center gap-3">
              <span className="h-[3px] w-9 bg-[#E63946]" />
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#16834A]">
                Your fitness. Your journey.
              </span>
            </div>

            <h1 className="text-5xl font-black leading-[1.05] tracking-tight sm:text-6xl lg:text-[76px]">
              TRAIN HARD.
              <br />
              STAY <span className="text-[#E63946]">STRONG.</span>
              <br />
              LIVE BETTER.
            </h1>

            <p className="mt-7 max-w-lg text-base leading-8 text-neutral-500">
              Discover workouts that fit your lifestyle. Build strength,
              improve endurance and make every training session count
              with PulseFit.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                href="/workouts"
                className="bg-[#E63946] px-8 py-4 text-sm font-bold text-white transition hover:bg-[#c92d39]"
              >
                Explore workouts →
              </Link>

              <Link
                href="/sign-up"
                className="border border-neutral-300 px-8 py-4 text-sm font-bold transition hover:border-[#16834A] hover:text-[#16834A]"
              >
                Join PulseFit
              </Link>
            </div>

            <div className="mt-14 grid grid-cols-3 gap-4 border-t border-neutral-200 pt-7">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <h2 className="text-2xl font-black text-[#16834A] sm:text-3xl">
                    {stat.value}
                  </h2>
                  <p className="mt-2 text-xs leading-5 text-neutral-500 sm:text-sm">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Hero image */}
          <div className="relative">
            <div className="relative aspect-[4/4.5] overflow-hidden bg-neutral-100">
              <Image
                src="/images/hero.png"
                alt="PulseFit fitness training"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />

              <div className="absolute bottom-7 left-7 text-white">
                <p className="text-xs font-bold uppercase tracking-[0.2em]">
                  Push your limits
                </p>
                <h2 className="mt-2 text-3xl font-black">
                  NO EXCUSES.
                  <br />
                  JUST PROGRESS.
                </h2>
              </div>
            </div>

            <div className="absolute -right-3 -top-3 -z-10 h-full w-full border-2 border-[#16834A] sm:-right-5 sm:-top-5" />
          </div>

        </div>
      </section>

      {/* CATEGORY SECTION */}
      <section className="bg-[#F6F7F4] py-20 sm:py-24">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">

          <div className="flex flex-wrap items-end justify-between gap-5">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#E63946]">
                Find your training
              </p>

              <h2 className="mt-4 text-3xl font-black sm:text-5xl">
                EXPLORE YOUR
                <br />
                <span className="text-[#16834A]">POTENTIAL.</span>
              </h2>
            </div>

            <Link
              href="/workouts"
              className="border-b-2 border-[#E63946] pb-2 text-sm font-bold hover:text-[#E63946]"
            >
              ALL WORKOUTS →
            </Link>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((category) => (
              <Link
                href="/workouts"
                key={category.number}
                className="group"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-neutral-200">
                  <Image
                    src={category.image}
                    alt={category.name}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition duration-500 group-hover:scale-105"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />

                  <span className="absolute left-5 top-5 bg-[#E63946] px-3 py-2 text-xs font-bold text-white">
                    {category.number}
                  </span>

                  <div className="absolute bottom-6 left-6">
                    <p className="text-xs font-bold tracking-[0.15em] text-[#A7E5B9]">
                      {category.type}
                    </p>

                    <h3 className="mt-2 text-2xl font-black text-white">
                      {category.name}
                    </h3>
                  </div>
                </div>
              </Link>
            ))}
          </div>

        </div>
      </section>

      {/* FEATURED WORKOUTS */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">

          <div className="flex flex-wrap items-end justify-between gap-5">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#E63946]">
                Handpicked for you
              </p>

              <h2 className="mt-4 text-3xl font-black sm:text-5xl">
                POPULAR WORKOUTS
              </h2>

              <p className="mt-4 text-neutral-500">
                Start with a routine. Keep showing up.
              </p>
            </div>

            <Link
              href="/workouts"
              className="font-bold text-[#16834A] transition hover:text-[#E63946]"
            >
              VIEW ALL →
            </Link>
          </div>

          <div className="mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((workout) => (
              <Link
                key={workout.id}
                href={`/workouts/${workout.id}`}
                className="block"
              >
                <WorkoutCard workout={workout} />
              </Link>
            ))}
          </div>

        </div>
      </section>

      {/* FEATURES */}
      <section className="bg-[#171717] py-20 text-white sm:py-24">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">

          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#E63946]">
              The PulseFit difference
            </p>

            <h2 className="mt-4 text-3xl font-black sm:text-5xl">
              MORE THAN JUST
              <br />
              A WORKOUT.
            </h2>
          </div>

          <div className="mt-14 grid gap-10 border-t border-white/15 pt-10 md:grid-cols-3">
            {features.map((feature) => (
              <div key={feature.number}>
                <span className="text-sm font-bold text-[#E63946]">
                  / {feature.number}
                </span>

                <h3 className="mt-7 text-xl font-bold">
                  {feature.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-neutral-400">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* PROMOTIONAL IMAGE SECTION */}
      <section className="mx-auto max-w-[1400px] px-5 py-20 sm:px-8 sm:py-24 lg:px-12">
        <div className="relative min-h-[420px] overflow-hidden bg-neutral-900 sm:min-h-[520px]">

          <Image
            src="/images/main%203rd.png"
            alt="Fitness training and motivation"
            fill
            sizes="100vw"
            className="object-cover"
          />

          <div className="absolute inset-0 bg-black/55" />

          <div className="absolute inset-0 flex items-center px-7 sm:px-16">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#A7E5B9]">
                Every day is an opportunity
              </p>

              <h2 className="mt-5 text-4xl font-black leading-tight text-white sm:text-6xl">
                DISCIPLINE
                <br />
                BUILDS <span className="text-[#E63946]">RESULTS.</span>
              </h2>

              <p className="mt-5 max-w-md leading-7 text-white/80">
                Small improvements every day lead to bigger achievements.
                Keep moving forward.
              </p>

              <Link
                href="/workouts"
                className="mt-8 inline-block bg-[#16834A] px-8 py-4 text-sm font-bold text-white transition hover:bg-green-700"
              >
                FIND YOUR WORKOUT →
              </Link>
            </div>
          </div>

        </div>
      </section>

      {/* FINAL CTA */}
      <section className="border-t border-neutral-200 bg-[#F6F7F4] px-5 py-20 text-center sm:py-28">

        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#E63946]">
          It starts with one step
        </p>

        <h2 className="mx-auto mt-5 max-w-3xl text-4xl font-black leading-tight sm:text-6xl">
          READY TO BECOME
          <br />
          YOUR <span className="text-[#16834A]">STRONGEST SELF?</span>
        </h2>

        <p className="mx-auto mt-6 max-w-lg leading-7 text-neutral-500">
          Discover your next workout and take the first step toward
          a stronger, healthier lifestyle.
        </p>

        <Link
          href="/sign-up"
          className="mt-9 inline-block bg-[#E63946] px-10 py-4 text-sm font-bold text-white transition hover:bg-[#c92d39]"
        >
          GET STARTED FREE →
        </Link>

      </section>

    </main>
  );
}
