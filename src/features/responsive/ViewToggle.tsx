'use client';

import { useMemo, useState } from 'react';

type Props = {
  initialDevice: 'mobile' | 'desktop';
};

export function ViewToggle({ initialDevice }: Props) {
  const [mode, setMode] = useState<'auto' | 'mobile' | 'desktop'>('auto');

  const effective = useMemo(() => {
    if (mode === 'auto') return initialDevice;
    return mode;
  }, [mode, initialDevice]);

  return (
    <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
      <span style={{ opacity: 0.8 }}>Client toggle:</span>

      <button
        className='btn'
        onClick={() => setMode('auto')}
        disabled={mode === 'auto'}
      >
        Auto
      </button>
      <button
        className='btn'
        onClick={() => setMode('mobile')}
        disabled={mode === 'mobile'}
        style={{ color: mode === 'mobile' ? 'red' : 'inherit' }}
      >
        Force mobile
      </button>
      <button
        className='btn'
        onClick={() => setMode('desktop')}
        disabled={mode === 'desktop'}
        style={{ color: mode === 'desktop' ? 'red' : 'inherit' }}
      >
        Force desktop
      </button>

      <span style={{ marginLeft: 8, opacity: 0.8 }}>
        effective: <b>{effective}</b>
      </span>
    </div>
  );
}
