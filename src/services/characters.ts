import {
  collection,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  query,
  where,
  orderBy,
  onSnapshot,
  type Unsubscribe,
} from 'firebase/firestore';
import { db } from './firebase';
import type { Character } from '../types/character';

const COLLECTION_NAME = 'characters';

export function subscribeToCharacters(
  userId: string,
  callback: (characters: Character[]) => void,
  onError?: (error: Error) => void
): Unsubscribe {
  const q = query(
    collection(db, COLLECTION_NAME),
    where('userId', '==', userId),
    orderBy('updatedAt', 'desc')
  );

  return onSnapshot(
    q,
    (snapshot) => {
      const characters: Character[] = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      })) as Character[];
      callback(characters);
    },
    (error) => {
      console.error('Error fetching characters:', error);
      onError?.(error);
    }
  );
}

export async function createCharacter(
  character: Omit<Character, 'id'>
): Promise<string> {
  const docRef = await addDoc(collection(db, COLLECTION_NAME), character);
  return docRef.id;
}

export async function updateCharacter(
  id: string,
  data: Partial<Character>
): Promise<void> {
  const docRef = doc(db, COLLECTION_NAME, id);
  await updateDoc(docRef, { ...data, updatedAt: Date.now() });
}

export async function deleteCharacter(id: string): Promise<void> {
  const docRef = doc(db, COLLECTION_NAME, id);
  await deleteDoc(docRef);
}
