import { Wallet } from 'lucide-react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { Card } from '@/components/ui/card';

export function EmptyState() {
  return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <Card className="p-8 max-w-md text-center">
        <div className="flex justify-center mb-6">
          <div className="rounded-full bg-primary/10 p-6">
            <Wallet className="h-12 w-12 text-primary" />
          </div>
        </div>
        
        <h2 className="text-2xl font-semibold mb-3" data-testid="text-connect-title">
          Connect Your Wallet
        </h2>
        
        <p className="text-muted-foreground mb-6">
          Connect your Web3 wallet to start managing your tasks on the blockchain.
          Your tasks will be stored permanently on Base L2.
        </p>
        
        <div className="flex justify-center" data-testid="button-connect-wallet">
          <ConnectButton />
        </div>

        <div className="mt-6 pt-6 border-t">
          <p className="text-sm text-muted-foreground">
            Supported wallets: MetaMask, Coinbase Wallet, WalletConnect
          </p>
        </div>
      </Card>
    </div>
  );
}
