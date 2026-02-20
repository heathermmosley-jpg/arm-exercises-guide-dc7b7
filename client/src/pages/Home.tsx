import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { AlertCircle, Download, Heart, Clock, CheckCircle } from "lucide-react";
import { useState } from "react";
import FeaturedMedia from "@/components/FeaturedMedia";

// Exercise data with CDN URLs
const exercises = [
  {
    id: 1,
    title: "Shoulder Rolls",
    purpose: "Warm-up to improve blood flow and loosen stiff muscles",
    image: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663354290441/UivXaKQNwYfTTmrV.png",
    steps: [
      "Sit in your chair with a tall, straight spine and relax your arms at your sides.",
      "In a slow and controlled circular motion, roll your shoulders forward for 10 repetitions.",
      "Reverse the direction and roll your shoulders backward for another 10 repetitions."
    ],
    reps: "10 forward, 10 backward",
    category: "Warm-up"
  },
  {
    id: 2,
    title: "Shoulder Shrugs",
    purpose: "Relieve tension in shoulders and neck, promote better posture",
    image: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663354290441/dwJUClmNEzqSiuDJ.png",
    steps: [
      "Sit tall with your arms relaxed at your sides.",
      "Inhale and lift your shoulders up toward your ears.",
      "Hold this position for a second, then exhale and slowly lower your shoulders back down.",
      "Repeat for 10-15 repetitions."
    ],
    reps: "10-15 repetitions",
    category: "Tension Relief"
  },
  {
    id: 3,
    title: "Seated Shoulder Press",
    purpose: "Strengthen shoulder muscles",
    image: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663354290441/mLahsWIzhMyRQram.png",
    steps: [
      "Sit in a sturdy chair holding a light dumbbell or water bottle in each hand.",
      "Begin with your elbows bent at a 90-degree angle and the weights at shoulder height.",
      "Press the weights overhead until your arms are fully extended but not locked at the elbows.",
      "Lower the weights back down to the starting position with control.",
      "Perform 8-12 repetitions. You can modify by using lighter weights or no weights at all."
    ],
    reps: "8-12 repetitions",
    category: "Strength"
  },
  {
    id: 4,
    title: "Front Arm Raises",
    purpose: "Strengthen front shoulders and improve mobility",
    image: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663354290441/QkRoBZBAIBnUvWWq.png",
    steps: [
      "Sit with a light weight in each hand, your arms at your sides, and your palms facing your body.",
      "Slowly raise both arms straight out in front of you until they are at shoulder level.",
      "Keep your shoulders down and avoid arching your back.",
      "Lower your arms back down with control.",
      "Repeat for 10-12 repetitions."
    ],
    reps: "10-12 repetitions",
    category: "Strength"
  },
  {
    id: 5,
    title: "Side Arm Raises",
    purpose: "Strengthen side shoulders and improve mobility",
    image: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663354290441/lcuUSwVaqzZFMYVK.png",
    steps: [
      "Sit with a light weight in each hand, your arms at your sides, and your palms facing your body.",
      "Slowly raise both arms out to your sides until they are at shoulder level, forming a 'T' shape.",
      "Keep your shoulders down and avoid arching your back.",
      "Lower your arms back down with control.",
      "Repeat for 10-12 repetitions."
    ],
    reps: "10-12 repetitions",
    category: "Strength"
  },
  {
    id: 6,
    title: "Chest Stretch",
    purpose: "Improve posture and open chest muscles",
    image: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663354290441/VEghShwgPzYaPdRT.png",
    steps: [
      "Sit upright and away from the back of the chair.",
      "Pull your shoulders back and down.",
      "Extend your arms out to the sides.",
      "Gently push your chest forward and up until you feel a comfortable stretch across your chest.",
      "Hold the stretch for 5-10 seconds and repeat 5 times."
    ],
    reps: "5 times, 5-10 seconds each",
    category: "Flexibility"
  },
  {
    id: 7,
    title: "Shoulder Blade Squeeze",
    purpose: "Strengthen upper back and improve posture",
    image: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663354290441/WCmHjDtEExmfyfIa.png",
    steps: [
      "Sit with good posture.",
      "Squeeze your shoulder blades together as if you are trying to hold a pencil between them.",
      "Hold this position for 5 seconds, then release.",
      "Perform 10 repetitions."
    ],
    reps: "10 repetitions",
    category: "Posture"
  },
  {
    id: 8,
    title: "Overhead Reach Stretch",
    purpose: "Increase flexibility and reduce stiffness",
    image: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663354290441/BIqFsntzoKMHXvxE.png",
    steps: [
      "Sit with your feet shoulder-width apart.",
      "Reach your right arm overhead and gently stretch to the left side.",
      "Hold for 10 seconds, then return to the starting position.",
      "Repeat on the other side, reaching your left arm overhead and stretching to the right."
    ],
    reps: "10 seconds each side",
    category: "Flexibility"
  },
  {
    id: 9,
    title: "Upper-Body Twist",
    purpose: "Develop and maintain flexibility in upper back",
    image: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663354290441/yoUAdtwZfFeTdHZQ.png",
    steps: [
      "Sit upright with your feet flat on the floor.",
      "Cross your arms and reach for your shoulders.",
      "Without moving your hips, gently turn your upper body to the left as far as is comfortable.",
      "Hold for 5 seconds, then return to the center.",
      "Repeat on the right side. Do this 5 times on each side."
    ],
    reps: "5 times each side",
    category: "Flexibility"
  },
  {
    id: 10,
    title: "Neck Rotation",
    purpose: "Improve neck mobility and flexibility",
    image: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663354290441/lGkvhwzypsNEFPiv.png",
    steps: [
      "Sit upright with your shoulders down and look straight ahead.",
      "Slowly turn your head to look over your left shoulder as far as is comfortable.",
      "Hold for 5 seconds, then return to the starting position.",
      "Repeat on the right side. Do 3 rotations on each side."
    ],
    reps: "3 times each side",
    category: "Flexibility"
  }
];

const safetyTips = [
  "Use a solid, stable chair without wheels",
  "Keep feet flat on floor with knees at 90 degrees",
  "Wear loose, comfortable clothing",
  "Keep water nearby to stay hydrated",
  "Start slowly and gradually increase repetitions",
  "Consult with your doctor if unsure about suitability"
];

export default function Home() {
  const [completedExercises, setCompletedExercises] = useState<number[]>([]);

  const toggleComplete = (id: number) => {
    setCompletedExercises(prev =>
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const handleDownloadPDF = () => {
    window.open('/shoulder_exercises_guide.pdf', '_blank');
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary/10 via-background to-accent/5 py-16 md:py-24">
        <div className="container">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <Badge className="mb-4 px-4 py-2 text-base bg-primary/20 text-primary border-primary/30">
              <Heart className="w-4 h-4 mr-2 inline" />
              Designed for Seniors
            </Badge>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground">
              Seated Shoulder Exercises
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto">
              Gentle, effective exercises to improve shoulder mobility, strength, and flexibility—all from the comfort of your chair.
            </p>
            <div className="flex flex-wrap gap-4 justify-center pt-4">
              <Button 
                size="lg" 
                className="rounded-full px-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
                onClick={() => document.getElementById('exercises')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Start Exercises
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="rounded-full px-8 shadow-md hover:shadow-lg transition-all duration-300"
                onClick={handleDownloadPDF}
              >
                <Download className="w-5 h-5 mr-2" />
                Download PDF Guide
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="rounded-full px-8 shadow-md hover:shadow-lg transition-all duration-300"
                onClick={() => window.location.href = '/pricing'}
              >
                View Pricing
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Safety Section */}
      <section className="py-16 bg-card">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center gap-3 mb-8">
              <AlertCircle className="w-8 h-8 text-accent" />
              <h2 className="text-3xl font-bold">Important Safety Precautions</h2>
            </div>
            <Card className="p-8 shadow-lg rounded-3xl border-2 border-border">
              <div className="grid md:grid-cols-2 gap-4">
                {safetyTips.map((tip, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                    <p className="text-foreground">{tip}</p>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Exercises Section */}
      <section id="exercises" className="py-16">
        <div className="container">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold mb-4">10 Gentle Exercises</h2>
              <p className="text-xl text-muted-foreground">
                Follow along with clear visual guides and step-by-step instructions
              </p>
              <div className="flex items-center justify-center gap-2 mt-4 text-muted-foreground">
                <Clock className="w-5 h-5" />
                <span>Complete the full routine in 15-20 minutes</span>
              </div>
            </div>

            <div className="space-y-8">
              {exercises.map((exercise, index) => (
                <Card
                  key={exercise.id}
                  className={`overflow-hidden shadow-xl rounded-3xl border-2 transition-all duration-300 hover:shadow-2xl ${
                    completedExercises.includes(exercise.id) ? 'border-primary bg-primary/5' : 'border-border'
                  }`}
                >
                  <div className={`grid md:grid-cols-2 gap-0 ${index % 2 === 0 ? '' : 'md:grid-flow-dense'}`}>
                    {/* Image Section */}
                    <div className={`relative ${index % 2 === 0 ? '' : 'md:col-start-2'}`}>
                      <img
                        src={exercise.image}
                        alt={exercise.title}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute top-4 left-4">
                        <div className="bg-primary text-primary-foreground w-14 h-14 rounded-full flex items-center justify-center text-2xl font-bold shadow-lg">
                          {exercise.id}
                        </div>
                      </div>
                    </div>

                    {/* Content Section */}
                    <div className="p-8 md:p-10 flex flex-col justify-center">
                      <div className="space-y-4">
                        <div>
                          <Badge className="mb-3 bg-secondary text-secondary-foreground">
                            {exercise.category}
                          </Badge>
                          <h3 className="text-2xl md:text-3xl font-bold mb-2">{exercise.title}</h3>
                          <p className="text-muted-foreground italic">{exercise.purpose}</p>
                        </div>

                        <div className="space-y-3">
                          <h4 className="font-semibold text-lg">Steps:</h4>
                          <ol className="space-y-2">
                            {exercise.steps.map((step, idx) => (
                              <li key={idx} className="flex gap-3">
                                <span className="text-primary font-semibold flex-shrink-0">{idx + 1}.</span>
                                <span className="text-foreground/90">{step}</span>
                              </li>
                            ))}
                          </ol>
                        </div>

                        <div className="pt-4 border-t border-border">
                          <div className="flex items-center justify-between">
                            <div className="text-sm text-muted-foreground">
                              <strong className="text-foreground">Repetitions:</strong> {exercise.reps}
                            </div>
                            <Button
                              variant={completedExercises.includes(exercise.id) ? "default" : "outline"}
                              size="sm"
                              className="rounded-full"
                              onClick={() => toggleComplete(exercise.id)}
                            >
                              {completedExercises.includes(exercise.id) ? (
                                <>
                                  <CheckCircle className="w-4 h-4 mr-2" />
                                  Completed
                                </>
                              ) : (
                                'Mark Complete'
                              )}
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Featured in Media Section */}
      <FeaturedMedia />

      {/* Benefits Section */}
      <section className="py-16 bg-gradient-to-br from-primary/5 via-background to-accent/5">
        <div className="container">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold mb-8">Benefits of Regular Practice</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {[
                { title: "Improved Mobility", desc: "Greater ease in daily activities like reaching and lifting" },
                { title: "Increased Strength", desc: "Stronger shoulders help prevent injuries" },
                { title: "Better Posture", desc: "Reduced slouching and more upright posture" },
                { title: "Pain Reduction", desc: "Alleviation of shoulder pain and stiffness" },
                { title: "Enhanced Flexibility", desc: "Wider range of motion in shoulder joints" },
                { title: "Fall Prevention", desc: "Better balance and stability in daily life" }
              ].map((benefit, index) => (
                <Card key={index} className="p-6 shadow-lg rounded-3xl border-2 border-border hover:border-primary transition-all duration-300">
                  <h3 className="font-bold text-xl mb-2 text-primary">{benefit.title}</h3>
                  <p className="text-muted-foreground">{benefit.desc}</p>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Progress Tracker */}
      {completedExercises.length > 0 && (
        <section className="py-8 bg-primary/10 sticky bottom-0 border-t-2 border-primary/20">
          <div className="container">
            <div className="max-w-4xl mx-auto flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="bg-primary text-primary-foreground w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg shadow-lg">
                  {completedExercises.length}
                </div>
                <div>
                  <p className="font-semibold text-foreground">
                    {completedExercises.length} of 10 exercises completed
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {completedExercises.length === 10 ? "Great job! 🎉" : "Keep going!"}
                  </p>
                </div>
              </div>
              {completedExercises.length === 10 && (
                <Button
                  variant="default"
                  className="rounded-full shadow-lg"
                  onClick={() => setCompletedExercises([])}
                >
                  Reset Progress
                </Button>
              )}
            </div>
          </div>
        </section>
      )}

      {/* Footer */}
      <footer className="py-12 bg-card border-t border-border">
        <div className="container">
          <div className="max-w-4xl mx-auto text-center space-y-4">
            <p className="text-muted-foreground">
              Always consult with your doctor or healthcare professional before starting any new exercise program.
            </p>
            <p className="text-sm text-muted-foreground">
              Sources: NHS, SilverSneakers, BOSU
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
