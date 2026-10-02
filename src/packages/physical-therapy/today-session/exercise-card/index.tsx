'use client';

import { useState } from 'react';
import type { PhysicalTherapyExercise, PhysicalTherapySet } from '@/model';
import { createPhysicalTherapySetThunk } from '@/store/thunks';
import { useAppDispatch } from '@/store';
import { PhysicalTherapySetRow } from './set-row';

type Props = {
  exercise: PhysicalTherapyExercise;
  sets: PhysicalTherapySet[];
  todayKey: string;
};

export const PhysicalTherapyExerciseCard = ({ exercise, sets, todayKey }: Props) => {
  const dispatch = useAppDispatch();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const last = sets[sets.length - 1];

  const addSet = async () => {
    setBusy(true);
    setError(null);
    const status = await dispatch(
      createPhysicalTherapySetThunk({
        exerciseId: exercise.id,
        logDate: todayKey,
        reps: last?.reps ?? 10,
        weight: last?.weight ?? 0,
      }),
    );
    setBusy(false);
    if (status !== 200) setError('Could not add a set.');
  };

  return (
    <section className={styles.card}>
      <div className={styles.header}>
        <div>
          <h3 className={styles.name}>{exercise.name}</h3>
          {exercise.notes && <p className={styles.notes}>{exercise.notes}</p>}
        </div>
        <button type="button" className={styles.addButton} disabled={busy} onClick={() => void addSet()}>
          {busy ? 'Adding…' : 'Add set'}
        </button>
      </div>
      {sets.length === 0 ? (
        <p className={styles.empty}>No sets logged today.</p>
      ) : (
        <div className={styles.sets}>
          {sets.map((set) => (
            <PhysicalTherapySetRow key={set.id} set={set} />
          ))}
        </div>
      )}
      {error && <p className={styles.error}>{error}</p>}
    </section>
  );
};

const styles = {
  card: `rounded-lg border border-gray-200 bg-white p-4 space-y-3`,
  header: `flex items-start justify-between gap-3`,
  name: `text-base font-semibold text-gray-900`,
  notes: `text-sm text-gray-600`,
  addButton: `rounded-md border border-gray-300 bg-white px-3 py-1.5 text-sm font-medium text-gray-800 hover:bg-gray-50 disabled:opacity-50`,
  empty: `text-sm text-gray-500`,
  sets: `space-y-2`,
  error: `text-sm text-red-600`,
} as const;
