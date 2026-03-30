import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import Navbar from "@/components/Navbar";
import { BarChart3, Trophy, Target, Code, Database, Layers, Play } from "lucide-react";

const stats = [
  { icon: Target, label: "Tests Taken", value: "12", color: "text-secondary" },
  { icon: BarChart3, label: "Average Score", value: "78%", color: "text-blue-500" },
  { icon: Trophy, label: "Best Score", value: "96%", color: "text-warning" },
];

const quizzes = [
  { icon: Code, title: "Java Fundamentals", questions: 30, time: "30 min", difficulty: "Intermediate", color: "from-orange-500 to-red-500", progress: 60 },
  { icon: Database, title: "SQL Mastery", questions: 25, time: "25 min", difficulty: "Advanced", color: "from-blue-500 to-indigo-500", progress: 40 },
  { icon: Layers, title: "Spring Boot", questions: 30, time: "30 min", difficulty: "Intermediate", color: "from-green-500 to-emerald-500", progress: 0 },
];

const Dashboard = () => (
  <div className="min-h-screen bg-background">
    <Navbar />
    <div className="pt-24 pb-12">
      <div className="container mx-auto px-4">
        {/* Welcome */}
        <div className="mb-8 animate-fade-in">
          <h1 className="font-display text-3xl font-bold text-foreground">Welcome back, Developer! 👋</h1>
          <p className="text-muted-foreground mt-1">Ready to test your skills today?</p>
        </div>

        {/* Stats */}
        <div className="grid sm:grid-cols-3 gap-4 mb-10">
          {stats.map((s, i) => (
            <Card key={s.label} className="animate-fade-in hover:shadow-md transition-shadow" style={{ animationDelay: `${i * 0.1}s` }}>
              <CardContent className="p-6 flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-muted flex items-center justify-center">
                  <s.icon className={`w-6 h-6 ${s.color}`} />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">{s.label}</p>
                  <p className="font-display text-2xl font-bold text-card-foreground">{s.value}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Available Quizzes */}
        <h2 className="font-display text-2xl font-bold text-foreground mb-6">Available Quizzes</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {quizzes.map((q, i) => (
            <Card key={q.title} className="overflow-hidden group hover:shadow-lg hover:-translate-y-1 transition-all duration-300 animate-fade-in" style={{ animationDelay: `${i * 0.1 + 0.3}s` }}>
              <div className={`h-2 bg-gradient-to-r ${q.color}`} />
              <CardHeader className="pb-2">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${q.color} flex items-center justify-center`}>
                    <q.icon className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <CardTitle className="text-lg">{q.title}</CardTitle>
                    <p className="text-xs text-muted-foreground">{q.questions} questions · {q.time}</p>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">{q.difficulty}</span>
                  <span className="text-muted-foreground">{q.progress}% done</span>
                </div>
                <Progress value={q.progress} className="h-2" />
                <Button className="w-full bg-secondary hover:bg-secondary/90 text-secondary-foreground" asChild>
                  <Link to="/quiz">
                    <Play className="w-4 h-4 mr-2" /> {q.progress > 0 ? "Continue" : "Start"}
                  </Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  </div>
);

export default Dashboard;
