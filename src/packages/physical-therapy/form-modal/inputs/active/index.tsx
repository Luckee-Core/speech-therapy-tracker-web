'use client';

import { CurrentPhysicalTherapyExerciseActions } from '@/store/current';
import { useAppDispatch, useAppSelector } from '@/store';

export const ActiveInput = () => {
  const dispatch = useAppDispatch();
  const current = useAppSelector((state) => state.currentPhysicalTherapyExercise);

  return (
    <label className={styles.checkboxRow}>
      <input
        type="checkbox"
        checked={current.is_active}
        onChange={(e) =>
          dispatch(
            CurrentPhysicalTherapyExerciseActions.patchCurrentPhysicalTherapyExercise({
              is_active: e.target.checked,
            }),
          )
        }
      />
      Active
    </label>
  );
};

const styles = {
  checkboxRow: `flex items-center gap-2 text-sm text-gray-800`,
} as const;
