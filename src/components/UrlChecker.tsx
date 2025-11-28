import { useState } from 'react';
import { checkUrl, type CheckResponse } from '../services/chainpatrol';
import { isValidUrl, normalizeUrl } from '../utils/urlValidation';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Loader } from './ui/loader';

interface UrlCheckerProps {
  onReportClick: (url: string) => void;
}

export function UrlChecker({ onReportClick }: UrlCheckerProps) {
  const [url, setUrl] = useState('');
  const [result, setResult] = useState<CheckResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setResult(null);

    const normalizedUrl = normalizeUrl(url);
    if (!isValidUrl(normalizedUrl)) {
      setError('Please enter a valid URL');
      return;
    }

    setLoading(true);
    try {
      const response = await checkUrl(normalizedUrl);
      setResult(response);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to check URL');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full space-y-6">
      <Card className="border border-border bg-card">
        <CardHeader>
          <CardTitle>URL Safety Check</CardTitle>
          <CardDescription>Enter a URL to check its safety status with ChainPatrol</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="flex gap-3">
              <Input
                type="text"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder="https://example.com"
                className="flex-1"
                disabled={loading}
              />
              <Button type="submit" disabled={loading || !url.trim()} className="min-w-[100px]">
                {loading ? (
                  <span className="flex items-center gap-2">
                    <Loader size="sm" />
                    Checking
                  </span>
                ) : (
                  'Check'
                )}
              </Button>
            </div>
            {error && (
              <div className="flex items-center gap-2 rounded-md bg-destructive/10 border border-destructive/20 p-3 text-sm text-destructive">
                <span className="text-destructive">⚠</span>
                {error}
              </div>
            )}
          </form>
        </CardContent>
      </Card>

      {result && (
        <Card className="border border-border bg-card">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Check Results</CardTitle>
              <Badge
                variant={result.status === 'ALLOWED' ? 'success' : 'destructive'}
                className="px-3 py-1"
              >
                {result.status}
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <p className="text-sm font-medium text-muted-foreground">Source Status</p>
              <div className="space-y-2">
                {result.sources.map((source, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between rounded-md border border-border bg-secondary p-3"
                  >
                    <span className="text-sm font-medium">{source.source}</span>
                    <Badge
                      variant={
                        source.status === 'ALLOWED'
                          ? 'success'
                          : source.status === 'BLOCKED'
                            ? 'destructive'
                            : 'outline'
                      }
                    >
                      {source.status}
                    </Badge>
                  </div>
                ))}
              </div>
            </div>
            <Button
              type="button"
              onClick={() => onReportClick(normalizeUrl(url))}
              variant="outline"
              className="w-full"
            >
              Report this URL
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

