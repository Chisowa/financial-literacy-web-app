import { useState } from 'react';
import { Slider } from './ui/slider';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { PiggyBank, AlertTriangle, CheckCircle, TrendingUp } from 'lucide-react';

const BudgetCalculator = () => {
  const [income, setIncome] = useState(3000);
  const [housing, setHousing] = useState(1200);
  const [food, setFood] = useState(800);
  const [transport, setTransport] = useState(400);
  const [utilities, setUtilities] = useState(300);
  const [other, setOther] = useState(200);

  const totalExpenses = housing + food + transport + utilities + other;
  const remaining = income - totalExpenses;
  const savingsRate = income > 0 ? (remaining / income) * 100 : 0;

  const formatZMW = (amount: number) => {
    return `ZMW ${amount.toLocaleString()}`;
  };

  const getBudgetStatus = () => {
    if (remaining > 0 && savingsRate >= 20) {
      return { icon: CheckCircle, color: 'text-success', bg: 'bg-success/10', message: 'Excellent! You\'re saving well!' };
    } else if (remaining > 0) {
      return { icon: TrendingUp, color: 'text-warning', bg: 'bg-warning/10', message: 'Good! Try to save 20% of income.' };
    } else {
      return { icon: AlertTriangle, color: 'text-destructive', bg: 'bg-destructive/10', message: 'Warning: Expenses exceed income!' };
    }
  };

  const status = getBudgetStatus();
  const StatusIcon = status.icon;

  return (
    <section className="py-16 px-4">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-4 text-gradient">
            ZMW Budget Calculator
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Plan your monthly budget in Zambian Kwacha. Adjust the sliders to see how your expenses affect your savings.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {/* Input Controls */}
          <Card className="p-6 space-y-8">
            <h3 className="text-2xl font-display font-bold flex items-center gap-2">
              <PiggyBank className="w-6 h-6 text-primary" />
              Monthly Budget
            </h3>

            {/* Income */}
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <label className="text-lg font-semibold">Monthly Income</label>
                <span className="text-xl font-bold text-primary">{formatZMW(income)}</span>
              </div>
              <Slider
                value={[income]}
                onValueChange={(value) => setIncome(value[0])}
                max={10000}
                min={1000}
                step={100}
                className="w-full"
              />
            </div>

            {/* Expenses */}
            <div className="space-y-6">
              <h4 className="text-lg font-semibold text-muted-foreground">Monthly Expenses</h4>
              
              {/* Housing */}
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <label className="font-medium">Housing & Rent</label>
                  <span className="font-bold">{formatZMW(housing)}</span>
                </div>
                <Slider
                  value={[housing]}
                  onValueChange={(value) => setHousing(value[0])}
                  max={3000}
                  min={200}
                  step={50}
                  className="w-full"
                />
              </div>

              {/* Food */}
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <label className="font-medium">Food & Groceries</label>
                  <span className="font-bold">{formatZMW(food)}</span>
                </div>
                <Slider
                  value={[food]}
                  onValueChange={(value) => setFood(value[0])}
                  max={2000}
                  min={300}
                  step={50}
                  className="w-full"
                />
              </div>

              {/* Transport */}
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <label className="font-medium">Transport</label>
                  <span className="font-bold">{formatZMW(transport)}</span>
                </div>
                <Slider
                  value={[transport]}
                  onValueChange={(value) => setTransport(value[0])}
                  max={1000}
                  min={100}
                  step={25}
                  className="w-full"
                />
              </div>

              {/* Utilities */}
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <label className="font-medium">Utilities</label>
                  <span className="font-bold">{formatZMW(utilities)}</span>
                </div>
                <Slider
                  value={[utilities]}
                  onValueChange={(value) => setUtilities(value[0])}
                  max={800}
                  min={100}
                  step={25}
                  className="w-full"
                />
              </div>

              {/* Other */}
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <label className="font-medium">Other Expenses</label>
                  <span className="font-bold">{formatZMW(other)}</span>
                </div>
                <Slider
                  value={[other]}
                  onValueChange={(value) => setOther(value[0])}
                  max={1000}
                  min={0}
                  step={25}
                  className="w-full"
                />
              </div>
            </div>
          </Card>

          {/* Results */}
          <Card className="p-6">
            <h3 className="text-2xl font-display font-bold mb-6">Budget Summary</h3>

            {/* Status Alert */}
            <div className={`${status.bg} ${status.color} p-4 rounded-xl mb-6 flex items-center gap-3`}>
              <StatusIcon className="w-6 h-6" />
              <span className="font-semibold">{status.message}</span>
            </div>

            {/* Summary Numbers */}
            <div className="space-y-4 mb-8">
              <div className="flex justify-between items-center p-4 bg-muted rounded-xl">
                <span className="font-medium">Total Income</span>
                <span className="text-xl font-bold text-primary">{formatZMW(income)}</span>
              </div>
              
              <div className="flex justify-between items-center p-4 bg-muted rounded-xl">
                <span className="font-medium">Total Expenses</span>
                <span className="text-xl font-bold">{formatZMW(totalExpenses)}</span>
              </div>
              
              <div className="flex justify-between items-center p-4 bg-gradient-to-r from-success/10 to-success/5 rounded-xl border border-success/20">
                <span className="font-medium">Remaining</span>
                <span className={`text-xl font-bold ${remaining >= 0 ? 'text-success' : 'text-destructive'}`}>
                  {formatZMW(remaining)}
                </span>
              </div>

              <div className="flex justify-between items-center p-4 bg-primary/5 rounded-xl">
                <span className="font-medium">Savings Rate</span>
                <span className="text-xl font-bold text-primary">{savingsRate.toFixed(1)}%</span>
              </div>
            </div>

            {/* Savings Goal */}
            <div className="p-4 bg-warning/10 rounded-xl mb-6">
              <h4 className="font-semibold text-warning mb-2">💡 Smart Tip</h4>
              <p className="text-sm text-muted-foreground">
                Try to save at least 20% of your income. That's {formatZMW(income * 0.2)} per month!
              </p>
            </div>

            <Button className="btn-primary w-full">
              Save This Budget Plan
            </Button>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default BudgetCalculator;
