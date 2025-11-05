import { ConnectButton } from '@rainbow-me/rainbowkit';
import { CheckSquare, Moon, Sun } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useTheme } from 'next-themes';

export function Header() {
  const { theme, setTheme } = useTheme();

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between px-4 md:px-6">
        <div className="flex items-center gap-2" data-testid="link-home">
          <CheckSquare className="h-6 w-6 text-primary" data-testid="icon-logo" />
          <h1 className="text-xl font-semibold" data-testid="text-app-title">
            On-Chain Tasks
          </h1>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            data-testid="button-theme-toggle"
            aria-label="Toggle theme"
          >
            <Sun className="h-5 w-5 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" data-testid="icon-sun" />
            <Moon className="absolute h-5 w-5 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" data-testid="icon-moon" />
            <span className="sr-only">Toggle theme</span>
          </Button>
          
          <div data-testid="container-wallet-connect">
            <ConnectButton />
          </div>
        </div>
      </div>
    </header>
  );
}
