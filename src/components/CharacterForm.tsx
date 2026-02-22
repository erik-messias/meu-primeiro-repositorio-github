import { useState } from 'react';
import { X, Save, Dices } from 'lucide-react';
import type { Character, CharacterAttributes } from '../types/character';
import { RACES, CLASSES, DEFAULT_ATTRIBUTES } from '../types/character';

interface CharacterFormProps {
  character?: Character;
  onSave: (data: Omit<Character, 'id' | 'userId' | 'createdAt' | 'updatedAt'>) => void;
  onClose: () => void;
}

export function CharacterForm({ character, onSave, onClose }: CharacterFormProps) {
  const [name, setName] = useState(character?.name || '');
  const [race, setRace] = useState(character?.race || RACES[0]);
  const [charClass, setCharClass] = useState(character?.class || CLASSES[0]);
  const [level, setLevel] = useState(character?.level || 1);
  const [attributes, setAttributes] = useState<CharacterAttributes>(
    character?.attributes || { ...DEFAULT_ATTRIBUTES }
  );
  const [hitPoints, setHitPoints] = useState(character?.hitPoints || 10);
  const [background, setBackground] = useState(character?.background || '');
  const [notes, setNotes] = useState(character?.notes || '');

  function rollAttributes() {
    const roll = () => {
      const dice = Array.from({ length: 4 }, () => Math.floor(Math.random() * 6) + 1);
      dice.sort((a, b) => a - b);
      return dice[1] + dice[2] + dice[3]; // drop lowest
    };
    setAttributes({
      strength: roll(),
      dexterity: roll(),
      constitution: roll(),
      intelligence: roll(),
      wisdom: roll(),
      charisma: roll(),
    });
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    onSave({
      name,
      race,
      class: charClass,
      level,
      attributes,
      hitPoints,
      background,
      notes,
    });
  }

  function updateAttribute(key: keyof CharacterAttributes, value: number) {
    setAttributes((prev) => ({ ...prev, [key]: Math.max(1, Math.min(30, value)) }));
  }

  const inputStyle = {
    backgroundColor: 'var(--color-bg)',
    border: '1px solid var(--color-border)',
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ backgroundColor: 'rgba(0, 0, 0, 0.7)' }}>
      <div className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl shadow-2xl"
        style={{ backgroundColor: 'var(--color-surface)', border: '1px solid var(--color-border)' }}>
        <div className="sticky top-0 px-6 py-4 flex items-center justify-between"
          style={{ backgroundColor: 'var(--color-surface)', borderBottom: '1px solid var(--color-border)' }}>
          <h2 className="text-xl font-bold text-white">
            {character ? 'Edit Character' : 'Create Character'}
          </h2>
          <button onClick={onClose}
            className="p-2 rounded-lg transition-colors cursor-pointer bg-transparent border-none"
            style={{ color: 'var(--color-text-muted)' }}>
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Basic Info */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1.5" style={{ color: 'var(--color-text-muted)' }}>
                Character Name *
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="w-full px-4 py-2.5 rounded-lg text-white outline-none"
                style={inputStyle}
                placeholder="Enter name"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1.5" style={{ color: 'var(--color-text-muted)' }}>
                Level
              </label>
              <input
                type="number"
                value={level}
                onChange={(e) => setLevel(Math.max(1, Math.min(20, Number(e.target.value))))}
                min={1}
                max={20}
                className="w-full px-4 py-2.5 rounded-lg text-white outline-none"
                style={inputStyle}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1.5" style={{ color: 'var(--color-text-muted)' }}>
                Race
              </label>
              <select
                value={race}
                onChange={(e) => setRace(e.target.value)}
                className="w-full px-4 py-2.5 rounded-lg text-white outline-none"
                style={inputStyle}
              >
                {RACES.map((r) => (
                  <option key={r} value={r}>{r}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1.5" style={{ color: 'var(--color-text-muted)' }}>
                Class
              </label>
              <select
                value={charClass}
                onChange={(e) => setCharClass(e.target.value)}
                className="w-full px-4 py-2.5 rounded-lg text-white outline-none"
                style={inputStyle}
              >
                {CLASSES.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Hit Points */}
          <div>
            <label className="block text-sm font-medium mb-1.5" style={{ color: 'var(--color-text-muted)' }}>
              Hit Points
            </label>
            <input
              type="number"
              value={hitPoints}
              onChange={(e) => setHitPoints(Math.max(1, Number(e.target.value)))}
              min={1}
              className="w-full px-4 py-2.5 rounded-lg text-white outline-none"
              style={inputStyle}
            />
          </div>

          {/* Attributes */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <label className="text-sm font-medium" style={{ color: 'var(--color-text-muted)' }}>
                Attributes
              </label>
              <button
                type="button"
                onClick={rollAttributes}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors cursor-pointer"
                style={{ backgroundColor: 'var(--color-primary)', color: 'white', border: 'none' }}
              >
                <Dices className="w-4 h-4" />
                Roll 4d6
              </button>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {(Object.keys(attributes) as (keyof CharacterAttributes)[]).map((key) => (
                <div key={key} className="p-3 rounded-lg text-center" style={{ backgroundColor: 'var(--color-bg)' }}>
                  <label className="block text-xs uppercase font-medium mb-2"
                    style={{ color: 'var(--color-text-muted)' }}>
                    {key}
                  </label>
                  <input
                    type="number"
                    value={attributes[key]}
                    onChange={(e) => updateAttribute(key, Number(e.target.value))}
                    min={1}
                    max={30}
                    className="w-full text-center text-lg font-bold text-white rounded-lg px-2 py-1.5 outline-none"
                    style={inputStyle}
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Background & Notes */}
          <div>
            <label className="block text-sm font-medium mb-1.5" style={{ color: 'var(--color-text-muted)' }}>
              Background
            </label>
            <input
              type="text"
              value={background}
              onChange={(e) => setBackground(e.target.value)}
              className="w-full px-4 py-2.5 rounded-lg text-white outline-none"
              style={inputStyle}
              placeholder="e.g., Noble, Outlander, Sage..."
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1.5" style={{ color: 'var(--color-text-muted)' }}>
              Notes
            </label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={3}
              className="w-full px-4 py-2.5 rounded-lg text-white outline-none resize-y"
              style={inputStyle}
              placeholder="Additional notes about your character..."
            />
          </div>

          {/* Actions */}
          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-lg text-sm font-medium transition-colors cursor-pointer bg-transparent"
              style={{ color: 'var(--color-text-muted)', border: '1px solid var(--color-border)' }}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium text-white transition-colors cursor-pointer border-none"
              style={{ backgroundColor: 'var(--color-primary)' }}
            >
              <Save className="w-4 h-4" />
              {character ? 'Update Character' : 'Create Character'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
