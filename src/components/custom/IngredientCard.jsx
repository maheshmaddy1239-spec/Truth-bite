import React from 'react';
import { motion } from 'motion/react';
import { AlertTriangle, CheckCircle2, MinusCircle } from 'lucide-react';

const riskConfig = {
  safe: { color: '#4A7C59', bg: 'bg-paper', label: 'SAFE', icon: CheckCircle2 },
  caution: { color: '#C4B896', bg: 'bg-manila/20', label: 'CAUTION', icon: MinusCircle },
  avoid: { color: '#D93A26', bg: 'bg-stamp/10', label: 'AVOID', icon: AlertTriangle },
};

export default function IngredientCard({ ingredient, index = 0 }) {
  const cfg = riskConfig[ingredient.risk] || riskConfig.safe;
  const Icon = cfg.icon;
  return (
    <motion.div
      id={`ingredient_card-${index}`}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, ease: [0.65, 0, 0.35, 1], delay: index * 0.04 }}
      whileHover={{ y: -4 }}
      className={`relative border-l-4 border-t border-r border-b border-ink/10 p-6 h-full flex flex-col ${cfg.bg}`}
      style={{ borderLeftColor: cfg.color }}
    >
      <div className="flex items-start justify-between gap-4 mb-3">
        <div className="flex-1 min-w-0">
          <div className="font-mono text-xs uppercase tracking-[0.2em] text-dust mb-1">
            {ingredient.code || 'INS N/A'}
          </div>
          <h4 className="font-display text-2xl leading-tight text-ink">{ingredient.name}</h4>
        </div>
        <div className="flex items-center gap-1.5 px-2 py-1 border" style={{ borderColor: cfg.color, color: cfg.color }}>
          <Icon className="w-3.5 h-3.5" />
          <span className="font-mono text-xs tracking-widest">{cfg.label}</span>
        </div>
      </div>
      <p className="text-lg text-ink/70 leading-relaxed flex-1">{ingredient.note}</p>
      <div className="mt-4 pt-4 border-t border-ink/10">
        <div className="flex items-center justify-between">
          <span className="font-mono text-xs uppercase tracking-widest text-dust">Health impact</span>
          <div className="flex gap-1">
            {[1,2,3,4,5].map((n) => (
              <div key={n} className="w-2 h-4" style={{
                backgroundColor: n <= ingredient.impact ? cfg.color : '#C4B896',
                opacity: n <= ingredient.impact ? 1 : 0.3,
              }} />
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
