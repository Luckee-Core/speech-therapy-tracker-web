import { deletePhysicalTherapySet } from '@/api/physical-therapy-sets';
import { PhysicalTherapySetsActions } from '@/store/dumps';
import type { AppThunk } from '@/store/types';

/**
 * Deletes a physical therapy set.
 */
export const deletePhysicalTherapySetThunk =
  (id: string): AppThunk<Promise<200 | 400 | 500>> =>
  async (dispatch) => {
    const result = await deletePhysicalTherapySet(id);
    if (!result.ok) {
      return result.status >= 500 ? 500 : 400;
    }
    dispatch(PhysicalTherapySetsActions.removePhysicalTherapySet(id));
    return 200;
  };
