import Header from '../components/Header';
import HeroSection from '../components/HeroSection';
import BudgetCalculator from '../components/BudgetCalculator';
import DebtTracker from '../components/DebtTracker';
import QuizSection from '../components/QuizSection';

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <HeroSection />
        <BudgetCalculator />
        <DebtTracker />
        <QuizSection />
      </main>
      
      {/* Footer */}
      <footer className="bg-card border-t border-border py-8">
        <div className="container mx-auto px-4 text-center">
          <p className="text-muted-foreground">
            FinLit Zambia - Empowering Financial Literacy for All Zambians 🇿🇲
          </p>
          <p className="text-sm text-muted-foreground mt-2">
            Built with ❤️ for the Zambian community
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
