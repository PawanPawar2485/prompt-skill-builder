import Navbar from "@/components/Navbar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Trophy, Medal } from "lucide-react";

const leaders = [
  { rank: 1, name: "Priya Sharma", score: 96, category: "Java" },
  { rank: 2, name: "Alex Chen", score: 94, category: "Spring Boot" },
  { rank: 3, name: "Maria Garcia", score: 92, category: "SQL" },
  { rank: 4, name: "James Wilson", score: 89, category: "Java" },
  { rank: 5, name: "Fatima Al-Rashid", score: 87, category: "SQL" },
  { rank: 6, name: "Raj Patel", score: 85, category: "Spring Boot" },
  { rank: 7, name: "Sarah Johnson", score: 83, category: "Java" },
  { rank: 8, name: "Yuki Tanaka", score: 81, category: "SQL" },
];

const rankStyles: Record<number, string> = {
  1: "bg-yellow-500",
  2: "bg-gray-400",
  3: "bg-amber-700",
};

const Leaderboard = () => (
  <div className="min-h-screen bg-background">
    <Navbar />
    <div className="pt-24 pb-12">
      <div className="container mx-auto px-4 max-w-3xl">
        <div className="text-center mb-10 animate-fade-in">
          <Trophy className="w-12 h-12 text-secondary mx-auto mb-4" />
          <h1 className="font-display text-3xl md:text-4xl font-bold text-foreground">Leaderboard</h1>
          <p className="text-muted-foreground mt-2">Top performers across all assessments</p>
        </div>

        <Card className="shadow-lg animate-fade-in" style={{ animationDelay: "0.1s" }}>
          <CardHeader className="pb-0">
            <CardTitle className="text-lg">Global Rankings</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <div className="divide-y divide-border">
              {leaders.map((l, i) => (
                <div
                  key={l.rank}
                  className={`flex items-center gap-4 p-4 hover:bg-muted/50 transition-colors animate-slide-in ${l.rank <= 3 ? "bg-muted/30" : ""}`}
                  style={{ animationDelay: `${i * 0.05}s` }}
                >
                  <div className="w-10 flex justify-center">
                    {l.rank <= 3 ? (
                      <div className={`w-8 h-8 rounded-full ${rankStyles[l.rank]} flex items-center justify-center`}>
                        <Medal className="w-4 h-4 text-white" />
                      </div>
                    ) : (
                      <span className="font-display font-bold text-muted-foreground">{l.rank}</span>
                    )}
                  </div>
                  <div className="flex-1">
                    <p className={`font-medium ${l.rank <= 3 ? "text-foreground font-semibold" : "text-foreground"}`}>{l.name}</p>
                    <p className="text-xs text-muted-foreground">{l.category}</p>
                  </div>
                  <span className="font-display text-lg font-bold text-foreground">{l.score}%</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  </div>
);

export default Leaderboard;
