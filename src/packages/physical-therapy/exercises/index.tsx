'use client';

import { useMemo, useState } from 'react';
import type { PhysicalTherapyExercise } from '@/model';
import { deletePhysicalTherapyExerciseThunk } from '@/store/thunks';
import { useAppDispatch, useAppSelector } from '@/store';
import { PhysicalTherapyExerciseRow } from './row';

export const PhysicalTherapyExercisesTable = () => {
  const dispatch = useAppDispatch();
  const dump = useAppSelector((state) => state.physicalTherapyExercises);
  const rows = useMemo(() => Object.values(dump), [dump]);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);

  const sorted = useMemo(
    () =>
      [...rows].sort((a, b) => {
        if (a.sort_order !== b.sort_order) return a.sort_order - b.sort_order;
        return a.name.localeCompare(b.name);
      }),
    [rows],
  );

  const handleDelete = async (exercise: PhysicalTherapyExercise) => {
    if (!window.confirm(`Delete exercise "${exercise.name}" and its sets?`)) return;

    setActionError(null);
    setBusyId(exercise.id);
    const status = await dispatch(deletePhysicalTherapyExerciseThunk(exercise.id));
    setBusyId(null);
    if (status !== 200) {
      setActionError('Failed to delete that exercise.');
    }
  };

  if (sorted.length === 0) {
    return <p className={styles.empty}>No exercises yet. Add one to start logging sets.</p>;
  }

  return (
    <div className={styles.wrapper}>
      {actionError && <p className={styles.error}>{actionError}</p>}
      <table className={styles.table}>
        <thead className={styles.thead}>
          <tr>
            <th className={styles.th}>Name</th>
            <th className={styles.th}>Notes</th>
            <th className={styles.th}>Status</th>
            <th className={styles.thActions}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {sorted.map((row) => (
            <PhysicalTherapyExerciseRow
              key={row.id}
              row={row}
              busy={busyId === row.id}
              onDelete={(exercise) => void handleDelete(exercise)}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
};

const styles = {
  wrapper: `overflow-x-auto rounded-lg border border-gray-200`,
  empty: `text-sm text-gray-600`,
  error: `mb-2 text-sm text-red-600`,
  table: `min-w-full divide-y divide-gray-200`,
  thead: `bg-gray-50`,
  th: `px-3 py-2 text-left text-xs font-medium uppercase tracking-wide text-gray-500`,
  thActions: `px-3 py-2 text-right text-xs font-medium uppercase tracking-wide text-gray-500`,
} as const;
