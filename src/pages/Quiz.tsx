import { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Timer, ChevronLeft, ChevronRight, Send } from "lucide-react";

const questions = [
  { q: "Which keyword is used to define a class in Java?", options: ["class", "Class", "define", "struct"], answer: 0 },
  { q: "What is the default value of an int variable in Java?", options: ["null", "0", "undefined", "1"], answer: 1 },
  { q: "Which method is the entry point of a Java application?", options: ["start()", "init()", "main()", "run()"], answer: 2 },
  { q: "What does JVM stand for?", options: ["Java Virtual Machine", "Java Variable Method", "Java Visual Machine", "Java Version Manager"], answer: 0 },
  { q: "Which SQL clause is used to filter results?", options: ["FILTER", "WHERE", "HAVING", "SELECT"], answer: 1 },
  { q: "What does the 'final' keyword do in Java?", options: ["Makes a variable constant", "Ends a loop", "Closes a file", "Declares a function"], answer: 0 },
  { q: "Which JOIN returns all rows from both tables?", options: ["INNER JOIN", "LEFT JOIN", "FULL OUTER JOIN", "CROSS JOIN"], answer: 2 },
  { q: "What annotation marks a Spring Boot main class?", options: ["@Component", "@SpringBootApplication", "@RestController", "@Service"], answer: 1 },
  { q: "Which collection doesn't allow duplicates in Java?", options: ["List", "Queue", "Set", "Array"], answer: 2 },
  { q: "What HTTP method is used to update a resource?", options: ["GET", "POST", "PUT", "DELETE"], answer: 2 },
];

const Quiz = () => {
  const navigate = useNavigate();
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<(number | null)[]>(Array(questions.length).fill(null));
  const [timeLeft, setTimeLeft] = useState(30 * 60); // 30 minutes

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          clearInterval(timer);
          handleSubmit();
          return 0;
        }
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleSubmit = useCallback(() => {
    const score = answers.reduce((acc, a, i) => acc + (a === questions[i].answer ? 1 : 0), 0);
    navigate("/results", { state: { score, total: questions.length, answers } });
  }, [answers, navigate]);

  const mins = Math.floor(timeLeft / 60);
  const secs = timeLeft % 60;
  const progress = ((current + 1) / questions.length) * 100;

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Top bar */}
      <div className="border-b border-border bg-card sticky top-0 z-40">
        <div className="container mx-auto px-4 py-3 flex items-center justify-between">
          <span className="text-sm font-medium text-muted-foreground">
            Question {current + 1} of {questions.length}
          </span>
          <div className={`flex items-center gap-2 font-display font-bold text-lg ${timeLeft < 300 ? "text-destructive" : "text-foreground"}`}>
            <Timer className="w-5 h-5" />
            {String(mins).padStart(2, "0")}:{String(secs).padStart(2, "0")}
          </div>
        </div>
        <Progress value={progress} className="h-1 rounded-none" />
      </div>

      {/* Question */}
      <div className="flex-1 flex items-center justify-center p-4">
        <div className="w-full max-w-2xl animate-fade-in" key={current}>
          <Card className="shadow-lg">
            <CardContent className="p-8">
              <h2 className="font-display text-xl md:text-2xl font-semibold text-card-foreground mb-8">{questions[current].q}</h2>
              <div className="space-y-3">
                {questions[current].options.map((opt, i) => (
                  <button
                    key={i}
                    onClick={() => {
                      const newAnswers = [...answers];
                      newAnswers[current] = i;
                      setAnswers(newAnswers);
                    }}
                    className={`w-full text-left p-4 rounded-xl border-2 transition-all duration-200 text-sm font-medium ${
                      answers[current] === i
                        ? "border-secondary bg-secondary/10 text-foreground"
                        : "border-border hover:border-secondary/50 text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    <span className="inline-flex items-center justify-center w-7 h-7 rounded-lg bg-muted text-xs font-bold mr-3">
                      {String.fromCharCode(65 + i)}
                    </span>
                    {opt}
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Navigation */}
          <div className="flex justify-between mt-6">
            <Button variant="outline" onClick={() => setCurrent(Math.max(0, current - 1))} disabled={current === 0}>
              <ChevronLeft className="w-4 h-4 mr-1" /> Previous
            </Button>
            {current < questions.length - 1 ? (
              <Button className="bg-secondary hover:bg-secondary/90 text-secondary-foreground" onClick={() => setCurrent(current + 1)}>
                Next <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            ) : (
              <Button className="bg-secondary hover:bg-secondary/90 text-secondary-foreground" onClick={handleSubmit}>
                Submit <Send className="w-4 h-4 ml-1" />
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Quiz;
