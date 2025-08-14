import { useState } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Progress } from './ui/progress';
import { CreditCard, Plus, Trash2, TrendingDown, AlertCircle } from 'lucide-react';

interface Debt {
  id: number;
  name: string;
  total: number;
  paid: number;
  interestRate: number;
}

const DebtTracker = () => {
  const [debts, setDebts] = useState<Debt[]>([
    { id: 1, name: 'Bank Loan', total: 15000, paid: 3000, interestRate: 12 },
    { id: 2, name: 'Mobile Money Loan', total: 2000, paid: 800, interestRate: 8 }
  ]);
  
  const [newDebt, setNewDebt] = useState({
    name: '',
    total: '',
    paid: '',
    interestRate: ''
  });
  
  const [showAddForm, setShowAddForm] = useState(false);

  const formatZMW = (amount: number) => {
    return `ZMW ${amount.toLocaleString()}`;
  };

  const calculateProgress = (debt: Debt) => {
    return (debt.paid / debt.total) * 100;
  };

  const calculateRemaining = (debt: Debt) => {
    return debt.total - debt.paid;
  };

  const getTotalDebt = () => {
    return debts.reduce((sum, debt) => sum + debt.total, 0);
  };

  const getTotalPaid = () => {
    return debts.reduce((sum, debt) => sum + debt.paid, 0);
  };

  const getTotalRemaining = () => {
    return debts.reduce((sum, debt) => sum + calculateRemaining(debt), 0);
  };

  const addDebt = () => {
    if (newDebt.name && newDebt.total && newDebt.paid && newDebt.interestRate) {
      const debt: Debt = {
        id: Date.now(),
        name: newDebt.name,
        total: parseFloat(newDebt.total),
        paid: parseFloat(newDebt.paid),
        interestRate: parseFloat(newDebt.interestRate)
      };
      setDebts([...debts, debt]);
      setNewDebt({ name: '', total: '', paid: '', interestRate: '' });
      setShowAddForm(false);
    }
  };

  const removeDebt = (id: number) => {
    setDebts(debts.filter(debt => debt.id !== id));
  };

  const updatePayment = (id: number, newPaid: number) => {
    setDebts(debts.map(debt => 
      debt.id === id ? { ...debt, paid: Math.min(newPaid, debt.total) } : debt
    ));
  };

  const overallProgress = getTotalDebt() > 0 ? (getTotalPaid() / getTotalDebt()) * 100 : 0;

  return (
    <section className="py-16 px-4">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-4 text-gradient">
            Debt Tracker
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Track your debts and visualize your progress toward financial freedom. Every payment gets you closer to your goals!
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          {/* Overview Card */}
          <Card className="p-6 mb-8 bg-gradient-to-r from-primary/5 to-success/5">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="text-center">
                <h3 className="text-sm font-medium text-muted-foreground mb-1">Total Debt</h3>
                <p className="text-2xl font-bold text-destructive">{formatZMW(getTotalDebt())}</p>
              </div>
              <div className="text-center">
                <h3 className="text-sm font-medium text-muted-foreground mb-1">Paid</h3>
                <p className="text-2xl font-bold text-success">{formatZMW(getTotalPaid())}</p>
              </div>
              <div className="text-center">
                <h3 className="text-sm font-medium text-muted-foreground mb-1">Remaining</h3>
                <p className="text-2xl font-bold text-primary">{formatZMW(getTotalRemaining())}</p>
              </div>
              <div className="text-center">
                <h3 className="text-sm font-medium text-muted-foreground mb-1">Progress</h3>
                <p className="text-2xl font-bold text-gradient">{overallProgress.toFixed(1)}%</p>
              </div>
            </div>
            
            <div className="mt-6">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium">Overall Progress</span>
                <span className="text-sm font-medium">{overallProgress.toFixed(1)}%</span>
              </div>
              <Progress value={overallProgress} className="h-4" />
            </div>
          </Card>

          {/* Debt List */}
          <div className="space-y-6 mb-8">
            {debts.map((debt) => {
              const progress = calculateProgress(debt);
              const remaining = calculateRemaining(debt);
              
              return (
                <Card key={debt.id} className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-gradient-to-r from-destructive/20 to-destructive/10 rounded-xl flex items-center justify-center">
                        <CreditCard className="w-6 h-6 text-destructive" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold">{debt.name}</h3>
                        <p className="text-sm text-muted-foreground">{debt.interestRate}% interest</p>
                      </div>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => removeDebt(debt.id)}
                      className="text-destructive hover:text-destructive"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                    <div>
                      <p className="text-sm text-muted-foreground">Total Debt</p>
                      <p className="text-lg font-bold">{formatZMW(debt.total)}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Amount Paid</p>
                      <div className="flex items-center gap-2">
                        <Input
                          type="number"
                          value={debt.paid}
                          onChange={(e) => updatePayment(debt.id, parseFloat(e.target.value) || 0)}
                          className="w-32"
                        />
                        <span className="text-success font-semibold">ZMW</span>
                      </div>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Remaining</p>
                      <p className="text-lg font-bold text-primary">{formatZMW(remaining)}</p>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium">Progress</span>
                      <span className="text-sm font-medium">{progress.toFixed(1)}%</span>
                    </div>
                    <Progress value={progress} className="h-3" />
                  </div>

                  {progress >= 100 && (
                    <div className="mt-4 p-3 bg-success/10 rounded-lg flex items-center gap-2">
                      <TrendingDown className="w-5 h-5 text-success" />
                      <span className="text-success font-semibold">Debt Paid Off! 🎉</span>
                    </div>
                  )}
                </Card>
              );
            })}
          </div>

          {/* Add Debt Form */}
          {showAddForm ? (
            <Card className="p-6">
              <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                <Plus className="w-5 h-5" />
                Add New Debt
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                <div>
                  <label className="text-sm font-medium mb-2 block">Debt Name</label>
                  <Input
                    placeholder="e.g., Personal Loan"
                    value={newDebt.name}
                    onChange={(e) => setNewDebt({...newDebt, name: e.target.value})}
                  />
                </div>
                <div>
                  <label className="text-sm font-medium mb-2 block">Interest Rate (%)</label>
                  <Input
                    type="number"
                    placeholder="12"
                    value={newDebt.interestRate}
                    onChange={(e) => setNewDebt({...newDebt, interestRate: e.target.value})}
                  />
                </div>
                <div>
                  <label className="text-sm font-medium mb-2 block">Total Amount (ZMW)</label>
                  <Input
                    type="number"
                    placeholder="5000"
                    value={newDebt.total}
                    onChange={(e) => setNewDebt({...newDebt, total: e.target.value})}
                  />
                </div>
                <div>
                  <label className="text-sm font-medium mb-2 block">Amount Paid (ZMW)</label>
                  <Input
                    type="number"
                    placeholder="1000"
                    value={newDebt.paid}
                    onChange={(e) => setNewDebt({...newDebt, paid: e.target.value})}
                  />
                </div>
              </div>

              <div className="flex gap-4">
                <Button className="btn-primary" onClick={addDebt}>
                  Add Debt
                </Button>
                <Button variant="outline" onClick={() => setShowAddForm(false)}>
                  Cancel
                </Button>
              </div>
            </Card>
          ) : (
            <div className="text-center">
              <Button className="btn-primary" onClick={() => setShowAddForm(true)}>
                <Plus className="w-5 h-5 mr-2" />
                Add New Debt
              </Button>
            </div>
          )}

          {/* Tips */}
          <Card className="mt-8 p-6 bg-warning/5 border-warning/20">
            <div className="flex items-start gap-3">
              <AlertCircle className="w-6 h-6 text-warning mt-1" />
              <div>
                <h3 className="font-bold text-warning mb-2">💡 Debt Management Tips</h3>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• Pay high-interest debts first to save money</li>
                  <li>• Make extra payments when possible to reduce interest</li>
                  <li>• Avoid taking new debts while paying off existing ones</li>
                  <li>• Consider debt consolidation for multiple loans</li>
                </ul>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default DebtTracker;