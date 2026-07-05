import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { cn } from '@/lib/utils';

const Card = React.memo(function Card({ card, index, hovered, setHovered }) {
  const content = (
    <div
      onMouseEnter={() => setHovered(index)}
      onMouseLeave={() => setHovered(null)}
      className={cn(
        'relative bg-ink overflow-hidden h-72 md:h-96 w-full transition-all duration-500 ease-out slash-corner-tr',
        hovered !== null && hovered !== index && 'blur-[2px] scale-[0.98] opacity-70'
      )}
    >
      <img src={card.src} alt={card.title} className="object-cover absolute inset-0 w-full h-full" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent" />
      <div className="absolute top-4 left-4 font-mono text-xs uppercase tracking-[0.3em] text-paper/70">
        {card.caseNumber}
      </div>
      <div className="absolute bottom-0 left-0 right-0 p-6">
        <div className="font-mono text-xs text-stamp mb-2 uppercase tracking-widest">{card.date}</div>
        <div className="text-2xl md:text-3xl font-display text-paper leading-tight">
          {card.title}
        </div>
        <div className={cn('mt-3 flex items-center gap-2 text-paper text-lg transition-opacity duration-300', hovered === index ? 'opacity-100' : 'opacity-0')}>
          Read investigation <span>→</span>
        </div>
      </div>
    </div>
  );
  return card.href ? <Link to={card.href} className="block h-full">{content}</Link> : content;
});

export function FocusCards({ cards }) {
  const [hovered, setHovered] = useState(null);
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full">
      {cards.map((card, index) => (
        <Card key={card.title} card={card} index={index} hovered={hovered} setHovered={setHovered} />
      ))}
    </div>
  );
}
