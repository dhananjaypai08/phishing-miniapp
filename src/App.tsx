import { sdk } from '@farcaster/miniapp-sdk';
import { useEffect, useState } from 'react';
import { UrlChecker } from './components/UrlChecker';
import { ReportForm } from './components/ReportForm';

function App() {
  const [reportUrl, setReportUrl] = useState<string | null>(null);
  const [showSuccess, setShowSuccess] = useState(false);

  useEffect(() => {
    sdk.actions.ready();
  }, []);

  const handleReportClick = (url: string) => {
    setReportUrl(url);
  };

  const handleReportClose = () => {
    setReportUrl(null);
  };

  const handleReportSuccess = () => {
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto max-w-2xl px-4 py-8 sm:px-6 lg:px-8">
        <header className="mb-12 text-center">
          <div className="mb-4 flex justify-center">
            <div className="rounded-full bg-primary/10 p-3">
              <span className="text-2xl text-primary">🛡</span>
            </div>
          </div>
          <h1 className="mb-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            URL Safety Checker
          </h1>
          <p className="text-muted-foreground">Verify URLs with ChainPatrol security network</p>
        </header>

        <main>
          <UrlChecker onReportClick={handleReportClick} />
        </main>

        {showSuccess && (
          <div className="fixed bottom-8 left-1/2 z-50 -translate-x-1/2">
            <div className="flex items-center gap-2 rounded-lg border border-green-500/20 bg-green-500/10 px-4 py-3 text-sm font-medium text-green-400 shadow-lg backdrop-blur-sm">
              <span>✓</span>
              Report submitted successfully
            </div>
          </div>
        )}

        {reportUrl && (
          <ReportForm
            url={reportUrl}
            onClose={handleReportClose}
            onSuccess={handleReportSuccess}
          />
        )}
      </div>
    </div>
  );
}

export default App;
