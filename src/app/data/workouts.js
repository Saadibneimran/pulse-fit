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
    image: "/images/1st.png",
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
    image: "/images/4th.png",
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
    image: "/images/3rd.png",
    exercises: [
      { name: "Bench Press", sets: 4, reps: "6-8" },
      { name: "Pull-up", sets: 4, reps: "8" },
      { name: "Overhead Press", sets: 3, reps: "8" },
      { name: "Barbell Curl", sets: 3, reps: "10" },
    ],
  },
  {
    id: "dumbbell-circuit",
    title: "Dumbbell Strength Circuit",
    category: "Strength",
    level: "Beginner",
    duration: 28,
    calories: 220,
    tagline: "A simple dumbbell circuit for your whole body.",
    description:
      "Move through controlled dumbbell basics at a steady pace. Rest for 60 seconds between rounds and choose a weight that lets you keep good form.",
    targetMuscles: ["Legs", "Chest", "Back", "Arms"],
    image: "/images/2nd.png",
    exercises: [
      { name: "Dumbbell Goblet Squat", sets: 3, reps: "10" },
      { name: "Dumbbell Floor Press", sets: 3, reps: "10" },
      { name: "One-arm Dumbbell Row", sets: 3, reps: "10 each side" },
      { name: "Dumbbell Romanian Deadlift", sets: 3, reps: "10" },
    ],
  },
  {
    id: "cardio-core-express",
    title: "Cardio Core Express",
    category: "Cardio",
    level: "Intermediate",
    duration: 20,
    calories: 210,
    tagline: "Short intervals to get your heart and core working.",
    description:
      "Complete each movement for 35 seconds, then rest for 25 seconds. Finish all four movements and repeat for three rounds, scaling the pace to your fitness level.",
    targetMuscles: ["Core", "Legs", "Shoulders"],
    image: "/images/4th.png",
    exercises: [
      { name: "High Knees", sets: 3, reps: "35 sec" },
      { name: "Mountain Climbers", sets: 3, reps: "35 sec" },
      { name: "Reverse Lunge", sets: 3, reps: "35 sec" },
      { name: "Plank Shoulder Taps", sets: 3, reps: "35 sec" },
    ],
  },
  {
    id: "posterior-chain-builder",
    title: "Posterior Chain Builder",
    category: "Strength",
    level: "Advanced",
    duration: 40,
    calories: 340,
    tagline: "A focused session for glutes, hamstrings, and back.",
    description:
      "Build a controlled hinge pattern with a focused posterior-chain session. Start with a manageable load, keep each rep smooth, and rest 90 seconds between sets.",
    targetMuscles: ["Glutes", "Hamstrings", "Lower back"],
    image: "/images/5th.png",
    exercises: [
      { name: "Deadlift", sets: 4, reps: "5" },
      { name: "Dumbbell Romanian Deadlift", sets: 3, reps: "8" },
      { name: "Glute Bridge", sets: 3, reps: "12" },
      { name: "Bird Dog", sets: 3, reps: "10 each side" },
    ],
  },
  {
    id: "outdoor-full-body",
    title: "Outdoor Full-body Session",
    category: "Full Body",
    level: "Beginner",
    duration: 25,
    calories: 190,
    tagline: "A flexible full-body session you can do outside.",
    description:
      "Use a bench or sturdy step for support and work at a comfortable pace. Complete three rounds, resting as needed between exercises.",
    targetMuscles: ["Legs", "Chest", "Core"],
    image: "/images/1st.png",
    exercises: [
      { name: "Bodyweight Squat", sets: 3, reps: "12" },
      { name: "Incline Push-up", sets: 3, reps: "8-12" },
      { name: "Step-up", sets: 3, reps: "10 each side" },
      { name: "Standing March", sets: 3, reps: "30 sec" },
    ],
  },
];

export function getWorkoutById(id) {
  return workouts.find((workout) => workout.id === String(id));
}
