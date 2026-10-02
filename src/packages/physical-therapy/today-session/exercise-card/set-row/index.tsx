'use client';

import { useEffect, useState } from 'react';
import type { PhysicalTherapySet } from '@/model';
import { deletePhysicalTherapySetThunk, updatePhysicalTherapySetThunk } from '@/store/thunks';
import { useAppDispatch } from '@/store';

type Props = {
  set: PhysicalTherapySet;
};

export const PhysicalTherapySetRow = ({ set }: Props) => {
  const dispatch = useAppDispatch();
  const [reps, setReps] = useState(String(set.reps));
  const [weight, setWeight] = useState(formatWeight(set.weight));
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setReps(String(set.reps));
    setWeight(formatWeight(set.weight));
  }, [set.id, set.reps, set.weight]);

  const save = async () => {
    const repsNumber = Number(reps);
    const weightNumber = Number(weight);
    if (!Number.isInteger(repsNumber) || repsNumber < 0) {
      setError('Reps must be a whole number.');
      return;
    }
    if (!Number.isFinite(weightNumber) || weightNumber < 0) {
      setError('Weight must be 0 or more.');
      return;
    }
    if (repsNumber === set.reps && weightNumber === set.weight) {
      setError(null);
      return;
    }

    setBusy(true);
    setError(null);
    const status = await dispatch(
      updatePhysicalTherapySetThunk(set.id, { reps: repsNumber, weight: weightNumber }),
    );
    setBusy(false);
    if (status !== 200) setError('Could not save this set.');
  };

  const remove = async () => {
    setBusy(true);
    setError(null);
    const status = await dispatch(deletePhysicalTherapySetThunk(set.id));
    setBusy(false);
    if (status !== 200) setError('Could not remove this set.');
  };

  return (
    <div className={styles.row}>
      <span className={styles.setNumber}>Set {set.set_number}</span>
      <label className={styles.field}>
        <span className={styles.label}>Reps</span>
        <input
          type="number"
          min={0}
          step={1}
          className={styles.input}
          value={reps}
          disabled={busy}
          onChange={(e) => setReps(e.target.value)}
          onBlur={() => void save()}
        />
      </label>
      <label className={styles.field}>
        <span className={styles.label}>Weight (lb)</span>
        <input
          type="number"
          min={0}
          step={0.5}
          className={styles.input}
          value={weight}
          disabled={busy}
          onChange={(e) => setWeight(e.target.value)}
          onBlur={() => void save()}
        />
      </label>
      <button type="button" className={styles.remove} disabled={busy} onClick={() => void remove()}>
        Remove
      </button>
      {error && <p className={styles.error}>{error}</p>}
    </div>
  );
};

const formatWeight = (weight: number): string => {
  if (Number.isInteger(weight)) return String(weight);
  return String(weight);
};

const styles = {
  row: `grid grid-cols-[4.5rem_1fr_1fr_auto] items-end gap-2 sm:grid-cols-[5rem_8rem_8rem_auto]`,
  setNumber: `pb-2 text-sm font-medium text-gray-700`,
  field: `flex flex-col gap-1`,
  label: `text-xs text-gray-500`,
  input: `w-full rounded-md border border-gray-300 px-2 py-1.5 text-sm`,
  remove: `pb-2 text-sm text-gray-600 underline-offset-2 hover:underline disabled:opacity-50`,
  error: `col-span-full text-xs text-red-600`,
} as const;
