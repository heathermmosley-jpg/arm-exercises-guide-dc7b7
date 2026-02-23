import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { AlertCircle, Download, Heart, Clock, CheckCircle } from "lucide-react";
import { useState } from "react";
import FeaturedMedia from "@/components/FeaturedMedia";
import { useLocation } from "wouter";

// Exercise data with CDN URLs
const exercises = [
  {
    id: 1,
    title: "Seated Bicep Curls with Dumbbells",
    purpose: "Build bicep strength and improve arm functionality",
    image: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663354290441/UivXaKQNwYfTTmrV.png",
    steps: [
      "Sit tall in a sturdy chair with your feet flat on the floor.",
      "Hold a light dumbbell in each hand with your arms at your sides, palms facing forward.",
      "Bend your elbows to curl the weights up toward your shoulders.",
      "Pause briefly at the top, then slowly lower back down with control.",
      "Repeat for 12-15 repetitions."
    ],
    reps: "12-15 repetitions",
    category: "Biceps"
  },
  {
    id: 2,
    title: "Seated Row with Resistance Band",
    purpose: "Strengthen back and arms, improve posture",
    image: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663354290441/dwJUClmNEzqSiuDJ.png",
    steps: [
      "Sit tall with legs extended, heels on floor.",
      "Place resistance band around the soles of your feet.",
      "Grab the band ends with both hands, arms extended.",
      "Bend elbows and pull the band toward your core, squeezing shoulder blades.",
      "Slowly return to starting position with control.",
      "Repeat for 10-12 repetitions."
    ],
    reps: "10-12 repetitions",
    category: "Back & Arms"
  },
  {
    id: 3,
    title: "Triceps Kickback",
    purpose: "Tone the back of the arms and reduce arm jiggle",
    image: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663354290441/mLahsWIzhMyRQram.png",
    steps: [
      "Sit in a sturdy chair and hold a dumbbell in your right hand.",
      "Place your left hand on the chair for support.",
      "Lean forward slightly, keeping your back flat.",
      "Row the weight up to your waist, then straighten your arm to raise it behind you.",
      "Pause briefly, then slowly return to starting position.",
      "Complete all reps on one side, then switch to the other arm."
    ],
    reps: "12-15 repetitions per arm",
    category: "Triceps"
  },
  {
    id: 4,
    title: "Arm Circles",
    purpose: "Improve shoulder mobility and arm coordination",
    image: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663354290441/UivXaKQNwYfTTmrV.png",
    steps: [
      "Sit tall in a sturdy chair with good posture.",
      "Extend both arms out to your sides at shoulder height.",
      "Make slow, controlled circular motions with your arms.",
      "Start with small circles and gradually increase the size.",
      "Perform 20 circles forward, then 20 circles backward."
    ],
    reps: "20 each direction",
    category: "Mobility"
  },
  {
    id: 5,
    title: "Bicep Curls with Resistance Band",
    purpose: "Build arm strength without weights",
    image: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663354290441/dwJUClmNEzqSiuDJ.png",
    steps: [
      "Sit tall in a chair and stand on the center of the resistance band.",
      "Grab the band handles with both hands, arms at your sides, palms facing forward.",
      "Keep your torso stationary and elbows tucked close to your sides.",
      "Bend your elbows to curl the band up toward your shoulders.",
      "Pause briefly at the top, then slowly lower back down.",
      "Repeat for 12-15 repetitions."
    ],
    reps: "12-15 repetitions",
    category: "Biceps"
  },
  {
    id: 6,
    title: "Overhead Press (Seated)",
    purpose: "Strengthen shoulders and upper arms",
    image: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663354290441/mLahsWIzhMyRQram.png",
    steps: [
      "Sit tall in a sturdy chair with feet flat on the floor.",
      "Hold a dumbbell in each hand at shoulder height, elbows bent at 90 degrees.",
      "Brace your core and keep your torso stationary.",
      "Press the weights upward and slightly forward until arms are nearly fully extended.",
      "Pause briefly at the top, then slowly lower back to shoulder height.",
      "Repeat for 10-12 repetitions."
    ],
    reps: "10-12 repetitions",
    category: "Shoulders"
  },
  {
    id: 7,
    title: "Scaption Shoulder Raise",
    purpose: "Target shoulder muscles and improve mobility",
    image: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663354290441/UivXaKQNwYfTTmrV.png",
    steps: [
      "Sit tall in a sturdy chair with feet flat on the floor.",
      "Hold a dumbbell in each hand with arms at your sides, palms facing forward.",
      "Brace your core and keep your torso stationary.",
      "Raise the weights diagonally in front of your body at approximately 45 degrees.",
      "Raise until your arms are parallel to the floor.",
      "Pause briefly, then slowly lower back to starting position.",
      "Repeat for 12-15 repetitions."
    ],
    reps: "12-15 repetitions",
    category: "Shoulders"
  },
  {
    id: 8,
    title: "Seated Arm Sways",
    purpose: "Improve arm mobility and core stability",
    image: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663354290441/dwJUClmNEzqSiuDJ.png",
    steps: [
      "Sit tall in a sturdy chair with good posture.",
      "Extend both arms out in front of your body at shoulder height.",
      "Keep your elbows slightly bent throughout the movement.",
      "Swing your arms side to side in a controlled manner.",
      "Move from your shoulders, not your elbows.",
      "Perform 20 swings in each direction."
    ],
    reps: "20 each direction",
    category: "Mobility"
  },
  {
    id: 9,
    title: "Horizontal Arm Lifts",
    purpose: "Strengthen shoulders and upper back",
    image: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663354290441/mLahsWIzhMyRQram.png",
    steps: [
      "Sit tall in a sturdy chair with feet flat on the floor.",
      "Let your arms hang at your sides with a slight bend in your elbows.",
      "Raise both arms out to your sides to shoulder height.",
      "Keep your elbows slightly bent throughout the movement.",
      "Pause briefly at the top when your arms are parallel to the floor.",
      "Slowly lower your arms back to your sides.",
      "Repeat for 12-15 repetitions."
    ],
    reps: "12-15 repetitions",
    category: "Shoulders"
  },
  {
    id: 10,
    title: "Seated Tricep Dips (Chair-Assisted)",
    purpose: "Tone the back of the arms and strengthen upper body",
    image: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663354290441/UivXaKQNwYfTTmrV.png",
    steps: [
      "Sit in a sturdy chair with armrests.",
      "Place your hands on the armrests beside your hips, fingers pointing forward.",
      "Your feet should be flat on the floor.",
      "Press downward on the armrests to lift your bottom slightly off the seat.",
      "Lower your body back down toward the seat, bending your elbows.",
      "Pause briefly at the bottom, then press back up to the starting position.",
      "Repeat for 8-12 repetitions."
    ],
    reps: "8-12 repetitions",
    category: "Triceps"
  }
];

const benefits = [
  {
    icon: Heart,
    title: "Improved Arm Strength",
    description: "Build functional strength for daily activities like lifting and carrying."
  },
  {
    icon: Clock,
    title: "Quick & Convenient",
    description: "Complete routines in 15-20 minutes, right from your chair at home."
  },
  {
    icon: CheckCircle,
    title: "Safe & Gentle",
    description: "Exercises designed specifically for seniors with modifications available."
  },
  {
    icon: Heart,
    title: "Better Mobility",
    description: "Increase range of motion and flexibility in your arms and shoulders."
  },
  {
    icon: Heart,
    title: "Boost Independence",
    description: "Maintain the strength needed to live independently and confidently."
  },
  {
    icon: Heart,
    title: "Prevent Falls",
    description: "Strong arms improve balance and reduce fall risk significantly."
  }
];

export default function Home() {
  const [, navigate] = useLocation();
  const [completedExercises, setCompletedExercises] = useState<number[]>([]);

  const toggleExercise = (id: number) => {
    setCompletedExercises(prev =>
      prev.includes(id) ? prev.filter(ex => ex !== id) : [...prev, id]
    );
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Hero Section */}
      <section className="relative py-20 px-4 bg-gradient-to-br from-emerald-50 to-teal-50 border-b border-emerald-200">
        <div className="container max-w-4xl mx-auto">
          <div className="text-center space-y-6">
            <Badge className="mx-auto bg-emerald-100 text-emerald-700 hover:bg-emerald-200">
              10 Seated Arm Exercises
            </Badge>
            <h1 className="text-5xl md:text-6xl font-bold text-slate-900">
              Arm Exercises for Seniors
            </h1>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              Strengthen your forearms and biceps with gentle, seated exercises designed specifically for older adults. Build strength, improve mobility, and maintain independence.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Button 
                size="lg" 
                className="bg-emerald-600 hover:bg-emerald-700 text-white"
                onClick={() => navigate("/pricing")}
              >
                View Pricing Plans
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="border-emerald-300 text-emerald-700 hover:bg-emerald-50"
                onClick={() => navigate("/blog")}
              >
                Read Our Blog
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 px-4 bg-white">
        <div className="container max-w-5xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12 text-slate-900">
            Why Arm Exercises Matter for Seniors
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {benefits.map((benefit, idx) => {
              const Icon = benefit.icon;
              return (
                <Card key={idx} className="p-6 border-emerald-100 hover:shadow-lg transition-shadow">
                  <Icon className="w-8 h-8 text-emerald-600 mb-4" />
                  <h3 className="font-semibold text-lg mb-2 text-slate-900">{benefit.title}</h3>
                  <p className="text-slate-600">{benefit.description}</p>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Safety Guidelines */}
      <section className="py-12 px-4 bg-emerald-50 border-y border-emerald-200">
        <div className="container max-w-3xl mx-auto">
          <div className="flex gap-4 items-start">
            <AlertCircle className="w-6 h-6 text-emerald-600 flex-shrink-0 mt-1" />
            <div>
              <h3 className="font-bold text-lg text-slate-900 mb-2">Safety First</h3>
              <ul className="space-y-2 text-slate-700">
                <li>✓ Consult your healthcare provider before starting any new exercise program</li>
                <li>✓ Warm up for 5 minutes before exercising with gentle movements</li>
                <li>✓ Move slowly and deliberately, avoiding jerky motions</li>
                <li>✓ Breathe steadily throughout—never hold your breath</li>
                <li>✓ Stop immediately if you experience pain, dizziness, or shortness of breath</li>
                <li>✓ Start with light weights (1-3 lbs) and progress gradually</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Exercises Section */}
      <section className="py-16 px-4 bg-white">
        <div className="container max-w-5xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12 text-slate-900">
            10 Arm Exercises for Seniors
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {exercises.map((exercise) => (
              <Card 
                key={exercise.id} 
                className="overflow-hidden border-emerald-100 hover:shadow-lg transition-all cursor-pointer"
                onClick={() => toggleExercise(exercise.id)}
              >
                <div className="aspect-video bg-slate-100 overflow-hidden">
                  <img 
                    src={exercise.image} 
                    alt={exercise.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <Badge className="mb-2 bg-emerald-100 text-emerald-700">
                        {exercise.category}
                      </Badge>
                      <h3 className="font-bold text-lg text-slate-900">{exercise.title}</h3>
                    </div>
                    {completedExercises.includes(exercise.id) && (
                      <CheckCircle className="w-5 h-5 text-emerald-600 flex-shrink-0" />
                    )}
                  </div>
                  <p className="text-sm text-slate-600 mb-3">{exercise.purpose}</p>
                  <div className="space-y-2 mb-4">
                    <p className="text-sm font-semibold text-slate-700">Steps:</p>
                    <ul className="text-sm text-slate-600 space-y-1">
                      {exercise.steps.slice(0, 2).map((step, idx) => (
                        <li key={idx} className="flex gap-2">
                          <span className="text-emerald-600 font-semibold">{idx + 1}.</span>
                          <span>{step}</span>
                        </li>
                      ))}
                      {exercise.steps.length > 2 && (
                        <li className="text-emerald-600 italic">+{exercise.steps.length - 2} more steps</li>
                      )}
                    </ul>
                  </div>
                  <p className="text-sm font-semibold text-emerald-600">
                    Reps: {exercise.reps}
                  </p>
                </div>
              </Card>
            ))}
          </div>
          <div className="mt-8 text-center">
            <p className="text-slate-600 mb-4">
              Progress: {completedExercises.length} of {exercises.length} exercises completed
            </p>
            <Button 
              size="lg"
              className="bg-emerald-600 hover:bg-emerald-700 text-white"
              onClick={() => navigate("/pricing")}
            >
              <Download className="w-4 h-4 mr-2" />
              Download Complete PDF Guide
            </Button>
          </div>
        </div>
      </section>

      {/* Featured Media */}
      <FeaturedMedia />

      {/* CTA Section */}
      <section className="py-16 px-4 bg-gradient-to-r from-emerald-600 to-teal-600">
        <div className="container max-w-3xl mx-auto text-center text-white">
          <h2 className="text-4xl font-bold mb-4">Ready to Get Started?</h2>
          <p className="text-lg mb-8 opacity-90">
            Choose your plan and get instant access to the complete arm exercises guide with detailed instructions, printable workout cards, and more.
          </p>
          <Button 
            size="lg"
            className="bg-white text-emerald-600 hover:bg-slate-100 font-semibold"
            onClick={() => navigate("/pricing")}
          >
            View All Plans
          </Button>
        </div>
      </section>
    </div>
  );
}
