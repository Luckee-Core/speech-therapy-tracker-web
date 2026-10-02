import { deletePhysicalTherapyExercise } from '@/api/physical-therapy-exercises';
import { CurrentPhysicalTherapyExerciseActions } from '@/store/current';
import { PhysicalTherapyExercisesActions, PhysicalTherapySetsActions } from '@/store/dumps';
import type { AppThunk } from '@/store/types';

/**
 * Deletes a physical therapy exercise and its sets from the dumps.
 */
export const deletePhysicalTherapyExerciseThunk =
  (id: string): AppThunk<Promise<200 | 400 | 500>> =>
  async (dispatch, getState) => {
    const result = await deletePhysicalTherapyExercise(id);
    if (!result.ok) {
      return result.status >= 500 ? 500 : 400;
    }
    dispatch(PhysicalTherapyExercisesActions.removePhysicalTherapyExercise(id));
    const sets = getState().physicalTherapySets;
    for (const set of Object.values(sets)) {
      if (set.exercise_id === id) {
        dispatch(PhysicalTherapySetsActions.removePhysicalTherapySet(set.id));
      }
    }
    if (getState().currentPhysicalTherapyExercise.id === id) {
      dispatch(CurrentPhysicalTherapyExerciseActions.resetCurrentPhysicalTherapyExercise());
    }
    return 200;
  };
