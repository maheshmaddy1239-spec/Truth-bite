import React from 'react';

export default function LabelTearDivider({ color = '#0F0D0B', flip = false }) {
  return (
    <div className="relative w-full h-8 overflow-hidden" aria-hidden="true">
      <div
        className="absolute inset-0"
        style={{
          backgroundColor: color,
          clipPath: flip
            ? 'polygon(0 100%, 6% 40%, 14% 100%, 24% 30%, 34% 90%, 46% 20%, 58% 100%, 68% 40%, 78% 80%, 88% 20%, 100% 100%)'
            : 'polygon(0 0, 6% 60%, 14% 0, 24% 70%, 34% 10%, 46% 80%, 58% 0, 68% 60%, 78% 20%, 88% 80%, 100% 0)',
        }}
      />
    </div>
  );
}
