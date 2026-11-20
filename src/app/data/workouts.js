export const workouts = [
  {
    id: "1",
    title: "Full Body Blast",
    category: "Strength",
    level: "Beginner",
    duration: 30,
    calories: 250,
    tagline: "A simple full-body routine to build a base.",
    description:
      "A balanced routine that trains your legs, chest and back in one session. Perfect if you are just starting out.",
    targetMuscles: ["Chest", "Legs", "Back"],
    image: "/workouts/full-body.jpg",
    exercises: [
      { name: "Bodyweight Squat", sets: 3, reps: "12" },
      { name: "Push-up", sets: 3, reps: "10" },
      { name: "Dumbbell Row", sets: 3, reps: "12" },
      { name: "Plank", sets: 3, reps: "30 sec" },
    ],
  },
  {
    id: "2",
    title: "HIIT Fat Burner",
    category: "Cardio",
    level: "Intermediate",
    duration: 25,
    calories: 320,
    tagline: "Short, intense intervals that torch calories.",
    description:
      "Alternate 40 seconds of work with 20 seconds of rest. Keep intensity high and form clean.",
    targetMuscles: ["Legs", "Core", "Shoulders"],
    image: "/workouts/hiit.jpg",
    exercises: [
      { name: "Jump Squat", sets: 4, reps: "40 sec" },
      { name: "Mountain Climber", sets: 4, reps: "40 sec" },
      { name: "Burpee", sets: 4, reps: "40 sec" },
      { name: "High Knees", sets: 4, reps: "40 sec" },
    ],
  },
  {
    id: "3",
    title: "Upper Body Power",
    category: "Strength",
    level: "Advanced",
    duration: 45,
    calories: 380,
    tagline: "Heavy compound lifts for chest, back and arms.",
    description:
      "A heavy upper-body session built around compound lifts. Rest 90 seconds between sets.",
    targetMuscles: ["Chest", "Back", "Arms"],
    image: "/workouts/upper-body.jpg",
    exercises: [
      { name: "Bench Press", sets: 4, reps: "6-8" },
      { name: "Pull-up", sets: 4, reps: "8" },
      { name: "Overhead Press", sets: 3, reps: "8" },
      { name: "Barbell Curl", sets: 3, reps: "10" },
    ],
  },
];

export function getWorkoutById(id) {
  return workouts.find((w) => w.id === String(id));
}