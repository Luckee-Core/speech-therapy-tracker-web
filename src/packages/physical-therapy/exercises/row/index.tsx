'use client';

import type { PhysicalTherapyExercise } from '@/model';
import { CurrentPhysicalTherapyExerciseActions } from '@/store/current';
import { useAppDispatch } from '@/store';

type Props = {
  row: PhysicalTherapyExercise;
  busy: boolean;
  onDelete: (exercise: PhysicalTherapyExercise) => void;
};

export const PhysicalTherapyExerciseRow = ({ row, busy, onDelete }: Props) => {
  const dispatch = useAppDispatch();

  return (
    <tr className={styles.row}>
      <td className={styles.td}>{row.name}</td>
      <td className={styles.td}>{row.notes || '—'}</td>
      <td className={styles.td}>{row.is_active ? 'Active' : 'Inactive'}</td>
      <td className={styles.tdActions}>
        <div className={styles.actions}>
          <button
            type="button"
            className={styles.linkButton}
            onClick={() =>
              dispatch(CurrentPhysicalTherapyExerciseActions.setCurrentPhysicalTherapyExercise(row))
            }
            disabled={busy}
          >
            Edit
          </button>
          <button
            type="button"
            className={styles.linkButton}
            onClick={() => onDelete(row)}
            disabled={busy}
          >
            Delete
          </button>
        </div>
      </td>
    </tr>
  );
};

const styles = {
  row: `border-t border-gray-200`,
  td: `px-3 py-2 text-sm text-gray-800`,
  tdActions: `px-3 py-2 text-right`,
  actions: `flex justify-end gap-3`,
  linkButton: `text-sm text-gray-700 underline-offset-2 hover:underline disabled:opacity-50`,
} as const;
