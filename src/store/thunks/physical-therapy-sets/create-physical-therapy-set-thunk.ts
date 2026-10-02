import { createPhysicalTherapySet } from '@/api/physical-therapy-sets';
import { PhysicalTherapySetsActions } from '@/store/dumps';
import type { AppThunk } from '@/store/types';

type CreateSetInput = {
  exerciseId: string;
  logDate: string;
  reps: number;
  weight: number;
};

/**
 * Adds a set for an exercise on a date.
 */
export const createPhysicalTherapySetThunk =
  (input: CreateSetInput): AppThunk<Promise<200 | 400 | 500>> =>
  async (dispatch) => {
    const result = await createPhysicalTherapySet({
      exercise_id: input.exerciseId,
      log_date: input.logDate,
      reps: input.reps,
      weight: input.weight,
    });
    if (!result.ok) {
      return result.status >= 500 ? 500 : 400;
    }
    dispatch(PhysicalTherapySetsActions.upsertPhysicalTherapySet(result.data));
    return 200;
  };
