'use client';

import { Ask } from '@/components/chat/ask';
import { useAsk } from '@/components/chat/use-ask';
import { SystemWizardBanner } from '@/components/system/SystemWizardBanner';
import DotPattern from '@/components/ui/dot-pattern';
import { cn } from '@/lib/utils';


export default function Page () {
  const { loading, disabled, setEngine, ask, engine } = useAsk();

  return (
    <div className="h-screen relative">
      <SystemWizardBanner />
      <div className="lg:h-[calc(100%-var(--ask-referral-height))] h-2/3 p-4 lg:p-0 flex flex-col items-center justify-center gap-4 relative">
        <div className='absolute size-full pointer-events-none flex items-center justify-center'>
          <DotPattern
            className={cn(
              '[mask-image:radial-gradient(300px_circle_at_center,white,transparent)]',
            )}
          />
        </div>
        <h1 className="text-2xl sm:text-4xl font-light text-center">
          Ask anything about
        </h1>
        <Ask className="z-0 px-4 w-full lg:w-2/3" disabled={disabled} loading={loading} ask={ask} engine={engine} setEngine={setEngine} />
      </div>
    </div>
  );
}

