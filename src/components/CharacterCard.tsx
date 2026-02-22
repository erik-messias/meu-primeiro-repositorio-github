import { Pencil, Trash2, Shield, Heart, Sparkles } from 'lucide-react';
import type { Character } from '../types/character';

interface CharacterCardProps {
  character: Character;
  onEdit: (character: Character) => void;
  onDelete: (id: string) => void;
}

function getModifier(value: number): string {
  const mod = Math.floor((value - 10) / 2);
  return mod >= 0 ? `+${mod}` : `${mod}`;
}

const classColors: Record<string, string> = {
  Barbarian: '#dc2626',
  Bard: '#d946ef',
  Cleric: '#f59e0b',
  Druid: '#22c55e',
  Fighter: '#b45309',
  Monk: '#06b6d4',
  Paladin: '#eab308',
  Ranger: '#16a34a',
  Rogue: '#6b7280',
  Sorcerer: '#ef4444',
  Warlock: '#7c3aed',
  Wizard: '#3b82f6',
};

export function CharacterCard({ character, onEdit, onDelete }: CharacterCardProps) {
  const classColor = classColors[character.class] || 'var(--color-primary)';

  return (
    <div className="rounded-xl overflow-hidden transition-all hover:-translate-y-1 hover:shadow-xl"
      style={{ backgroundColor: 'var(--color-surface)', border: '1px solid var(--color-border)' }}>
      {/* Header */}
      <div className="px-5 py-4 flex items-center justify-between"
        style={{ borderBottom: `2px solid ${classColor}` }}>
        <div>
          <h3 className="text-lg font-bold text-white">{character.name}</h3>
          <p className="text-sm" style={{ color: 'var(--color-text-muted)' }}>
            {character.race} {character.class}
          </p>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="px-2.5 py-1 rounded-full text-xs font-bold text-white"
            style={{ backgroundColor: classColor }}>
            Lv {character.level}
          </span>
        </div>
      </div>

      {/* Stats */}
      <div className="px-5 py-4">
        <div className="flex items-center gap-4 mb-4">
          <div className="flex items-center gap-1.5">
            <Heart className="w-4 h-4" style={{ color: '#ef4444' }} />
            <span className="text-sm font-medium text-white">{character.hitPoints} HP</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Shield className="w-4 h-4" style={{ color: '#3b82f6' }} />
            <span className="text-sm font-medium text-white">
              {10 + Math.floor((character.attributes.dexterity - 10) / 2)} AC
            </span>
          </div>
        </div>

        {/* Attributes grid */}
        <div className="grid grid-cols-3 gap-2 mb-4">
          {Object.entries(character.attributes).map(([key, value]) => (
            <div key={key} className="text-center p-2 rounded-lg"
              style={{ backgroundColor: 'var(--color-bg)' }}>
              <div className="text-xs uppercase font-medium" style={{ color: 'var(--color-text-muted)' }}>
                {key.slice(0, 3)}
              </div>
              <div className="text-lg font-bold text-white">{value}</div>
              <div className="text-xs" style={{ color: classColor }}>
                {getModifier(value)}
              </div>
            </div>
          ))}
        </div>

        {/* Background */}
        {character.background && (
          <div className="flex items-start gap-2 mb-3">
            <Sparkles className="w-4 h-4 mt-0.5 shrink-0" style={{ color: 'var(--color-secondary)' }} />
            <p className="text-sm" style={{ color: 'var(--color-text-muted)' }}>
              {character.background}
            </p>
          </div>
        )}
      </div>

      {/* Actions */}
      <div className="px-5 py-3 flex items-center justify-end gap-2"
        style={{ borderTop: '1px solid var(--color-border)' }}>
        <button
          onClick={() => onEdit(character)}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm transition-colors cursor-pointer bg-transparent"
          style={{ color: 'var(--color-text-muted)', border: '1px solid var(--color-border)' }}
        >
          <Pencil className="w-3.5 h-3.5" />
          Edit
        </button>
        <button
          onClick={() => character.id && onDelete(character.id)}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm transition-colors cursor-pointer bg-transparent"
          style={{ color: 'var(--color-danger)', border: '1px solid rgba(239, 68, 68, 0.3)' }}
        >
          <Trash2 className="w-3.5 h-3.5" />
          Delete
        </button>
      </div>
    </div>
  );
}
