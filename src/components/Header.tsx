import { Badge, Coins, Menu, User } from 'lucide-react';
import { Button } from './ui/button';

const Header = () => {
  return (
    <header className="sticky top-0 z-50 bg-card/80 backdrop-blur-md border-b border-border shadow-sm">
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-r from-primary to-primary-glow rounded-xl flex items-center justify-center shadow-lg">
              <Coins className="w-6 h-6 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-xl font-display font-bold text-gradient">FinLit Zambia</h1>
              <p className="text-xs text-muted-foreground">Financial Freedom for All</p>
            </div>
          </div>

          {/* Progress & Profile */}
          <div className="flex items-center gap-4">
            {/* Progress Badge */}
            <div className="hidden sm:flex items-center gap-2 bg-success/10 px-3 py-1 rounded-full">
              <Badge className="w-4 h-4 text-success" />
              <span className="text-sm font-medium text-success">Level 2</span>
            </div>

            {/* Menu Button */}
            <Button variant="ghost" size="sm" className="rounded-full">
              <User className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;