import { useLocation, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { CheckCircle2, XCircle, RotateCcw, Home, Trophy } from "lucide-react";

const Results = () => {
  const location = useLocation();
  const { score = 7, total = 10 } = (location.state as { score: number; total: number }) || {};
  const pct = Math.round((score / total) * 100);
  const incorrect = total - score;

  const getGrade = () => {
    if (pct >= 90) return { label: "Excellent!", color: "text-secondary" };
    if (pct >= 70) return { label: "Good Job!", color: "text-blue-500" };
    if (pct >= 50) return { label: "Keep Practicing", color: "text-warning" };
    return { label: "Needs Improvement", color: "text-destructive" };
  };

  const grade = getGrade();

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-lg animate-scale-in">
        <Card className="shadow-2xl overflow-hidden">
          <div className="bg-primary p-8 text-center text-primary-foreground">
            <Trophy className="w-16 h-16 mx-auto mb-4 text-secondary" />
            <h1 className="font-display text-3xl font-bold mb-1">Quiz Complete!</h1>
            <p className={`font-display text-xl font-semibold ${grade.color}`}>{grade.label}</p>
          </div>
          <CardContent className="p-8 space-y-6">
            <div className="text-center">
              <p className="font-display text-6xl font-bold text-foreground">{score}<span className="text-3xl text-muted-foreground">/{total}</span></p>
              <p className="text-muted-foreground mt-1">{pct}% correct</p>
            </div>

            <Progress value={pct} className="h-3" />

            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-center gap-3 p-4 rounded-xl bg-secondary/10">
                <CheckCircle2 className="w-8 h-8 text-secondary" />
                <div>
                  <p className="font-display text-2xl font-bold text-foreground">{score}</p>
                  <p className="text-sm text-muted-foreground">Correct</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-4 rounded-xl bg-destructive/10">
                <XCircle className="w-8 h-8 text-destructive" />
                <div>
                  <p className="font-display text-2xl font-bold text-foreground">{incorrect}</p>
                  <p className="text-sm text-muted-foreground">Incorrect</p>
                </div>
              </div>
            </div>

            <div className="flex gap-3">
              <Button className="flex-1 bg-secondary hover:bg-secondary/90 text-secondary-foreground" asChild>
                <Link to="/quiz"><RotateCcw className="w-4 h-4 mr-2" /> Retake Test</Link>
              </Button>
              <Button variant="outline" className="flex-1" asChild>
                <Link to="/dashboard"><Home className="w-4 h-4 mr-2" /> Dashboard</Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Results;
