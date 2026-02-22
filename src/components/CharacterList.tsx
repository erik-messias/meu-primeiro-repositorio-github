import { useEffect, useState } from 'react';
import { Plus, Scroll, Loader2 } from 'lucide-react';
import { useAuth } from './AuthProvider';
import { CharacterCard } from './CharacterCard';
import { CharacterForm } from './CharacterForm';
import {
  subscribeToCharacters,
  createCharacter,
  updateCharacter,
  deleteCharacter,
} from '../services/characters';
import type { Character } from '../types/character';

export function CharacterList() {
  const { user } = useAuth();
  const [characters, setCharacters] = useState<Character[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingCharacter, setEditingCharacter] = useState<Character | undefined>();
  const [error, setError] = useState('');

  useEffect(() => {
    if (!user) return;

    const unsubscribe = subscribeToCharacters(
      user.uid,
      (chars) => {
        setCharacters(chars);
        setLoading(false);
      },
      (err) => {
        setError(err.message);
        setLoading(false);
      }
    );

    return unsubscribe;
  }, [user]);

  async function handleSave(data: Omit<Character, 'id' | 'userId' | 'createdAt' | 'updatedAt'>) {
    if (!user) return;
    setError('');

    try {
      if (editingCharacter?.id) {
        await updateCharacter(editingCharacter.id, data);
      } else {
        await createCharacter({
          ...data,
          userId: user.uid,
          createdAt: Date.now(),
          updatedAt: Date.now(),
        });
      }
      setShowForm(false);
      setEditingCharacter(undefined);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save character');
    }
  }

  async function handleDelete(id: string) {
    if (!confirm('Are you sure you want to delete this character?')) return;
    setError('');

    try {
      await deleteCharacter(id);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete character');
    }
  }

  function handleEdit(character: Character) {
    setEditingCharacter(character);
    setShowForm(true);
  }

  function handleCloseForm() {
    setShowForm(false);
    setEditingCharacter(undefined);
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="w-8 h-8 animate-spin" style={{ color: 'var(--color-primary)' }} />
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-2xl font-bold text-white">Your Characters</h2>
          <p className="mt-1 text-sm" style={{ color: 'var(--color-text-muted)' }}>
            {characters.length} character{characters.length !== 1 ? 's' : ''} forged
          </p>
        </div>
        <button
          onClick={() => setShowForm(true)}
          className="flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium text-white transition-colors cursor-pointer border-none"
          style={{ backgroundColor: 'var(--color-primary)' }}
        >
          <Plus className="w-4 h-4" />
          New Character
        </button>
      </div>

      {error && (
        <div className="mb-6 p-3 rounded-lg text-sm"
          style={{ backgroundColor: 'rgba(239, 68, 68, 0.1)', color: 'var(--color-danger)', border: '1px solid rgba(239, 68, 68, 0.2)' }}>
          {error}
        </div>
      )}

      {/* Character Grid */}
      {characters.length === 0 ? (
        <div className="text-center py-20">
          <Scroll className="w-16 h-16 mx-auto mb-4" style={{ color: 'var(--color-border)' }} />
          <h3 className="text-lg font-medium text-white mb-2">No characters yet</h3>
          <p className="mb-6" style={{ color: 'var(--color-text-muted)' }}>
            Create your first character to begin your adventure!
          </p>
          <button
            onClick={() => setShowForm(true)}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium text-white transition-colors cursor-pointer border-none"
            style={{ backgroundColor: 'var(--color-primary)' }}
          >
            <Plus className="w-4 h-4" />
            Create Character
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {characters.map((character) => (
            <CharacterCard
              key={character.id}
              character={character}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}

      {/* Form Modal */}
      {showForm && (
        <CharacterForm
          character={editingCharacter}
          onSave={handleSave}
          onClose={handleCloseForm}
        />
      )}
    </div>
  );
}
