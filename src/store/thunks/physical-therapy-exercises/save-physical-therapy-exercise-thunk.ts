import {
  createPhysicalTherapyExercise,
  updatePhysicalTherapyExercise,
} from '@/api/physical-therapy-exercises';
import { PhysicalTherapyExercisesBuilderActions } from '@/store/builders';
import { CurrentPhysicalTherapyExerciseActions } from '@/store/current';
import { PhysicalTherapyExercisesActions } from '@/store/dumps';
import type { AppThunk } from '@/store/types';

/**
 * Creates or updates the exercise in currentPhysicalTherapyExercise.
 */
export const savePhysicalTherapyExerciseThunk =
  (): AppThunk<Promise<200 | 400 | 500>> =>
  async (dispatch, getState) => {
    const current = getState().currentPhysicalTherapyExercise;
    const name = current.name.trim();

    dispatch(PhysicalTherapyExercisesBuilderActions.setSaveError(''));
    dispatch(PhysicalTherapyExercisesBuilderActions.setSaveStatus('saving'));

    if (!name) {
      dispatch(PhysicalTherapyExercisesBuilderActions.setSaveError('Name is required'));
      dispatch(PhysicalTherapyExercisesBuilderActions.setSaveStatus('error'));
      return 400;
    }

    const payload = {
      name,
      notes: current.notes?.trim() || null,
      is_active: current.is_active,
      sort_order: current.sort_order,
    };

    const result =
      current.id === ''
        ? await createPhysicalTherapyExercise(payload)
        : await updatePhysicalTherapyExercise(current.id, payload);

    if (!result.ok) {
      dispatch(PhysicalTherapyExercisesBuilderActions.setSaveError(result.error.message));
      dispatch(PhysicalTherapyExercisesBuilderActions.setSaveStatus('error'));
      return result.status >= 500 ? 500 : 400;
    }

    dispatch(PhysicalTherapyExercisesActions.upsertPhysicalTherapyExercise(result.data));
    dispatch(CurrentPhysicalTherapyExerciseActions.setCurrentPhysicalTherapyExercise(result.data));
    dispatch(PhysicalTherapyExercisesBuilderActions.setSaveStatus('success'));
    return 200;
  };
