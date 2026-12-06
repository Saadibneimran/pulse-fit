"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Bookmark, Dumbbell } from "lucide-react";

export default function WorkoutCard({ workout, isFavorite = false, onToggleFavorite }) {
  const [imageError, setImageError] = useState(false);

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-stone-800/80 bg-stone-900/60 transition hover:border-stone-600">
      <div className="relative aspect-[4/3] overflow-hidden bg-stone-900">
        {workout.image && !imageError ? (
          <Image
            src={workout.image}
            alt={workout.title}
            onError={() => setImageError(true)}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center text-stone-600">
            <Dumbbell className="h-10 w-10" />
          </div>
        )}

        {onToggleFavorite ? (
          <button
            type="button"
            onClick={() => onToggleFavorite(workout.id)}
            aria-label={isFavorite ? "Remove saved workout" : "Save workout"}
            aria-pressed={isFavorite}
            className="absolute right-3 top-3 z-10 rounded-lg border border-stone-700 bg-stone-950/90 p-2 text-stone-200 transition hover:text-amber-400"
          >
            <Bookmark className={`h-4 w-4 ${isFavorite ? "fill-amber-400 text-amber-400" : ""}`} />
          </button>
        ) : null}

        <span className="absolute bottom-3 left-3 rounded-md border border-stone-700 bg-stone-950/90 px-2.5 py-1 text-xs font-medium text-stone-200">
          {workout.level}
        </span>
      </div>

      <Link href={`/workouts/${encodeURIComponent(workout.id)}`} className="flex flex-1 flex-col p-5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber-400">
        <div className="mb-2 flex flex-wrap items-center gap-2 text-xs font-mono text-stone-400">
          <span className="font-medium text-amber-400">{workout.category}</span>
          <span aria-hidden="true">·</span>
          <span>{workout.duration} mins</span>
          <span aria-hidden="true">·</span>
          <span>{workout.calories} kcal</span>
        </div>
        <h3 className="mb-1.5 line-clamp-1 text-lg font-bold text-stone-100">{workout.title}</h3>
        <p className="mb-4 line-clamp-2 flex-1 text-sm leading-relaxed text-stone-400">
          {workout.tagline || workout.description}
        </p>
        <div className="flex items-center justify-between border-t border-stone-800/60 pt-3 text-xs">
          <span className="truncate text-stone-300">
            <span className="text-stone-500">Focus: </span>
            {(workout.targetMuscles || []).slice(0, 3).join(", ")}
          </span>
          <span className="ml-3 shrink-0 font-medium text-amber-400">View plan →</span>
        </div>
      </Link>
    </article>
  );
}
