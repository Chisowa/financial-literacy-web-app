import { ArrowRight, Calculator, TrendingUp, Award } from 'lucide-react';
import { Button } from './ui/button';

const HeroSection = () => {
  return (
    <section className="relative py-16 px-4 bg-gradient-to-br from-primary/5 via-background to-success/5 overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-32 h-32 bg-primary rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 right-10 w-40 h-40 bg-success rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto text-center relative">
        {/* Main heading */}
        <div className="animate-slide-up">
          <h1 className="text-4xl md:text-6xl font-display font-bold mb-6">
            Master Your <span className="text-gradient">Money</span>
            <br />
            Build Your <span className="text-gradient">Future</span>
          </h1>
          
          <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Learn financial literacy through interactive lessons, track your progress with ZMW budgeting tools, 
            and earn badges as you build wealth in Zambia.
          </p>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12 animate-bounce-in">
          <Button className="btn-primary text-lg px-8 py-4">
            Start Learning
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
          <Button variant="outline" className="text-lg px-8 py-4 border-2 hover:bg-accent">
            Take Quiz
          </Button>
        </div>

        {/* Feature cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          <div className="card-interactive text-center">
            <div className="w-16 h-16 bg-gradient-to-r from-primary to-primary-glow rounded-2xl flex items-center justify-center mx-auto mb-4 animate-pulse-glow">
              <Calculator className="w-8 h-8 text-primary-foreground" />
            </div>
            <h3 className="text-xl font-display font-bold mb-2">Budget Calculator</h3>
            <p className="text-muted-foreground">Track income and expenses in ZMW with interactive sliders</p>
          </div>

          <div className="card-interactive text-center">
            <div className="w-16 h-16 bg-gradient-to-r from-success to-blue-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <TrendingUp className="w-8 h-8 text-success-foreground" />
            </div>
            <h3 className="text-xl font-display font-bold mb-2">Debt Tracker</h3>
            <p className="text-muted-foreground">Visualize progress and plan debt-free future</p>
          </div>

          <div className="card-interactive text-center">
            <div className="w-16 h-16 bg-gradient-to-r from-warning to-primary rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Award className="w-8 h-8 text-warning-foreground" />
            </div>
            <h3 className="text-xl font-display font-bold mb-2">Earn Badges</h3>
            <p className="text-muted-foreground">Complete lessons and track your financial journey</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;