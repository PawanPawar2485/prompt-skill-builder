import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Timer, BarChart3, Trophy, Code, Database, Layers, ArrowRight } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";

const features = [
  { icon: Timer, title: "Timed Tests", desc: "30-minute assessments that simulate real interview conditions" },
  { icon: BarChart3, title: "Real-time Results", desc: "Instant scoring with detailed performance breakdowns" },
  { icon: Trophy, title: "Leaderboard", desc: "Compete with peers and track your ranking globally" },
];

const topics = [
  { icon: Code, title: "Java", count: 120, color: "from-orange-500 to-red-500" },
  { icon: Database, title: "SQL", count: 85, color: "from-blue-500 to-indigo-500" },
  { icon: Layers, title: "Spring Boot", count: 95, color: "from-green-500 to-emerald-500" },
];

const Landing = () => (
  <div className="min-h-screen bg-background">
    <Navbar />

    {/* Hero */}
    <section className="relative pt-32 pb-20 overflow-hidden">
      <div
        className="absolute inset-0 opacity-10"
        style={{ backgroundImage: `url(${heroBg})`, backgroundSize: "cover", backgroundPosition: "center" }}
      />
      <div className="container mx-auto px-4 relative z-10 text-center">
        <div className="inline-flex items-center gap-2 bg-secondary/10 text-secondary px-4 py-1.5 rounded-full text-sm font-medium mb-6 animate-fade-in">
          <Trophy className="w-4 h-4" /> 10,000+ assessments completed
        </div>
        <h1 className="font-display text-5xl md:text-7xl font-bold text-foreground mb-6 animate-fade-in" style={{ animationDelay: "0.1s" }}>
          Test Your Skills in<br />
          <span className="text-gradient">30 Minutes</span>
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 animate-fade-in" style={{ animationDelay: "0.2s" }}>
          Java, SQL, Spring & More — Prove your expertise with timed assessments, get instant results, and climb the leaderboard.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in" style={{ animationDelay: "0.3s" }}>
          <Button size="lg" className="bg-secondary hover:bg-secondary/90 text-secondary-foreground text-lg px-8 animate-pulse-glow" asChild>
            <Link to="/quiz">Start Test <ArrowRight className="ml-2 w-5 h-5" /></Link>
          </Button>
          <Button size="lg" variant="outline" className="text-lg px-8" asChild>
            <Link to="/dashboard">Explore Tests</Link>
          </Button>
        </div>
      </div>
    </section>

    {/* Features */}
    <section className="py-20">
      <div className="container mx-auto px-4">
        <h2 className="font-display text-3xl md:text-4xl font-bold text-center text-foreground mb-4">Why SkillForge?</h2>
        <p className="text-muted-foreground text-center mb-12 max-w-lg mx-auto">Everything you need to assess and improve your technical skills.</p>
        <div className="grid md:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <Card key={f.title} className="group hover:shadow-lg hover:-translate-y-1 transition-all duration-300 animate-fade-in" style={{ animationDelay: `${i * 0.1}s` }}>
              <CardContent className="p-8">
                <div className="w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center mb-4 group-hover:bg-secondary/20 transition-colors">
                  <f.icon className="w-6 h-6 text-secondary" />
                </div>
                <h3 className="font-display text-xl font-semibold text-card-foreground mb-2">{f.title}</h3>
                <p className="text-muted-foreground text-sm">{f.desc}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>

    {/* Topics */}
    <section className="py-20 bg-muted/50">
      <div className="container mx-auto px-4">
        <h2 className="font-display text-3xl md:text-4xl font-bold text-center text-foreground mb-12">Popular Topics</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {topics.map((t, i) => (
            <Card key={t.title} className="overflow-hidden group hover:shadow-lg transition-all duration-300 animate-fade-in cursor-pointer" style={{ animationDelay: `${i * 0.1}s` }}>
              <div className={`h-2 bg-gradient-to-r ${t.color}`} />
              <CardContent className="p-8 flex items-center gap-4">
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${t.color} flex items-center justify-center shrink-0`}>
                  <t.icon className="w-7 h-7 text-white" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-semibold text-card-foreground">{t.title}</h3>
                  <p className="text-muted-foreground text-sm">{t.count} questions</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>

    <Footer />
  </div>
);

export default Landing;
