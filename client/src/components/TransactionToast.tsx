import { ExternalLink, Loader2, CheckCircle2, XCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { getExplorerUrl } from '@/lib/web3/utils';

interface TransactionToastProps {
  hash?: `0x${string}`;
  chainId: number;
  status: 'pending' | 'success' | 'error';
  title: string;
  description?: string;
}

export function TransactionToast({ hash, chainId, status, title, description }: TransactionToastProps) {
  const explorerUrl = hash ? getExplorerUrl(chainId, hash) : '';

  return (
    <div className="flex items-start gap-3">
      <div className="mt-0.5">
        {status === 'pending' && <Loader2 className="h-5 w-5 animate-spin text-primary" />}
        {status === 'success' && <CheckCircle2 className="h-5 w-5 text-success" />}
        {status === 'error' && <XCircle className="h-5 w-5 text-destructive" />}
      </div>
      
      <div className="flex-1 space-y-1">
        <p className="text-sm font-semibold">{title}</p>
        {description && (
          <p className="text-sm text-muted-foreground">{description}</p>
        )}
        {hash && (
          <Button
            variant="link"
            size="sm"
            className="h-auto p-0 text-xs"
            asChild
          >
            <a
              href={explorerUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1"
            >
              View on BaseScan
              <ExternalLink className="h-3 w-3" />
            </a>
          </Button>
        )}
      </div>
    </div>
  );
}
