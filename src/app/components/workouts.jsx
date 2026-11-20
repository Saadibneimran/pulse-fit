"use client";

import React, { useState } from "react";
import { Bookmark, Dumbbell } from "lucide-react";

export default function WorkoutCard({ workout }) {
  const [isFavorite, setIsFavorite] = useState(false);
  const [imageError, setImageError] = useState(false);

  return (
    <article className="group flex h-full flex-col bg-stone-900/60 border border-stone-800/80 rounded-xl overflow-hidden transition-all duration-200 hover:border-stone-700/80">
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-stone-900">
        {!imageError && workout.image ? (
          <img
            src={workout.image}
            alt={workout.title}
            onError={() => setImageError(true)}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-6 text-stone-500 bg-stone-900">
            <Dumbbell className="w-10 h-10 mb-2 text-stone-600" />
            <span className="text-xs uppercase tracking-wider font-medium text-stone-400">
              {workout.category}
            </span>
          </div>
        )}

        <button
          type="button"
          onClick={(e) => {
            // Card is wrapped in a Link, so stop navigation when saving
            e.preventDefault();
            e.stopPropagation();
            setIsFavorite(!isFavorite);
          }}
          aria-label={isFavorite ? "Remove from saved" : "Save workout"}
          className="absolute top-3 right-3 p-2 rounded-lg bg-stone-950/80 backdrop-blur-md border border-stone-800 text-stone-300 hover:text-amber-400 hover:border-stone-700 transition-colors shadow-sm"
        >
          <Bookmark
            className={`w-4 h-4 ${
              isFavorite ? "fill-amber-400 text-amber-400" : ""
            }`}
          />
        </button>

        <div className="absolute bottom-3 left-3 px-2.5 py-1 rounded-md bg-stone-950/80 backdrop-blur-md border border-stone-800/80 text-xs font-medium text-stone-200">
          {workout.level}
        </div>
      </div>

      <div className="flex flex-col flex-1 p-5">
        <div className="flex flex-wrap items-center gap-1.5 text-xs text-stone-400 mb-2 font-mono tabular-nums">
          <span className="text-amber-400/90 font-medium">
            {workout.category}
          </span>
          <span aria-hidden="true" className="text-stone-600">·</span>
          <span>{workout.duration} mins</span>
          <span aria-hidden="true" className="text-stone-600">·</span>
          <span>{workout.calories} kcal</span>
          <span aria-hidden="true" className="text-stone-600">·</span>
          <span>{workout.exercises ? workout.exercises.length : 0} exercises</span>
        </div>

        <h3 className="text-lg font-bold text-stone-100 mb-1.5 line-clamp-1">
          {workout.title}
        </h3>

        <p className="text-sm text-stone-400 line-clamp-2 mb-4 leading-relaxed flex-1">
          {workout.tagline || workout.description}
        </p>

        <div className="pt-3 border-t border-stone-800/60 flex items-center justify-between text-xs">
          <div className="text-stone-400 truncate max-w-[200px]">
            <span className="text-stone-500">Focus: </span>
            <span className="text-stone-300">
              {(workout.targetMuscles || []).slice(0, 3).join(", ")}
            </span>
          </div>

          <span className="text-xs font-medium text-amber-400 select-none">
            View Plan →
          </span>
        </div>
      </div>
    </article>
  );
}