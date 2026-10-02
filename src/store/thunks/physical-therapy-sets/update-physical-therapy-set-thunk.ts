import { updatePhysicalTherapySet } from '@/api/physical-therapy-sets';
import { PhysicalTherapySetsActions } from '@/store/dumps';
import type { AppThunk } from '@/store/types';

type UpdateSetInput = {
  reps: number;
  weight: number;
};

/**
 * Saves reps and weight on an existing set.
 */
export const updatePhysicalTherapySetThunk =
  (id: string, input: UpdateSetInput): AppThunk<Promise<200 | 400 | 500>> =>
  async (dispatch) => {
    const result = await updatePhysicalTherapySet(id, input);
    if (!result.ok) {
      return result.status >= 500 ? 500 : 400;
    }
    dispatch(PhysicalTherapySetsActions.upsertPhysicalTherapySet(result.data));
    return 200;
  };
