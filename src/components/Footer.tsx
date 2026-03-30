import { BookOpen } from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => (
  <footer className="bg-primary text-primary-foreground py-16">
    <div className="container mx-auto px-4">
      <div className="grid md:grid-cols-4 gap-8 mb-12">
        <div>
          <div className="flex items-center gap-2 font-display text-xl font-bold mb-4">
            <div className="w-8 h-8 rounded-lg bg-secondary flex items-center justify-center">
              <BookOpen className="w-4 h-4 text-secondary-foreground" />
            </div>
            SkillForge
          </div>
          <p className="text-sm text-primary-foreground/60">
            Assess your technical skills with timed tests and compete on the leaderboard.
          </p>
        </div>
        {[
          { title: "Platform", links: [["Tests", "/dashboard"], ["Leaderboard", "/leaderboard"], ["Dashboard", "/dashboard"]] },
          { title: "Topics", links: [["Java", "#"], ["SQL", "#"], ["Spring Boot", "#"]] },
          { title: "Company", links: [["About", "#"], ["Contact", "#"], ["Privacy", "#"]] },
        ].map((col) => (
          <div key={col.title}>
            <h4 className="font-display font-semibold mb-4">{col.title}</h4>
            <ul className="space-y-2">
              {col.links.map(([label, to]) => (
                <li key={label}>
                  <Link to={to} className="text-sm text-primary-foreground/60 hover:text-secondary transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-primary-foreground/10 pt-8 text-center text-sm text-primary-foreground/40">
        © 2026 SkillForge. All rights reserved.
      </div>
    </div>
  </footer>
);

export default Footer;
