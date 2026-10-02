import { getApiClient } from '@/api/client';
import {
  fromCaughtError,
  fromExpressBody,
  fromExpressListBody,
  fromExpressVoidBody,
} from '@/api/_shared/express-response';
import type { ApiResponse } from '@/api/types';
import type { PhysicalTherapySet } from '@/model';

type ListBody = { success: boolean; data?: PhysicalTherapySet[]; error?: string };
type EntityBody = { success: boolean; data?: PhysicalTherapySet; error?: string };
type VoidBody = { success: boolean; error?: string };

export type CreatePhysicalTherapySetPayload = {
  exercise_id: string;
  log_date: string;
  reps: number;
  weight: number;
};

export type UpdatePhysicalTherapySetPayload = {
  reps?: number;
  weight?: number;
};

/**
 * Loads all physical therapy sets from Express.
 */
export const getAllPhysicalTherapySets = async (): Promise<ApiResponse<PhysicalTherapySet[]>> => {
  try {
    const { data } = await getApiClient().get<ListBody>('/api/data/physical-therapy-sets');
    return fromExpressListBody(data, 'Failed to load physical therapy sets');
  } catch (error: unknown) {
    return fromCaughtError(error, 'Failed to load physical therapy sets');
  }
};

/**
 * Creates a physical therapy set. The server assigns the set number.
 */
export const createPhysicalTherapySet = async (
  payload: CreatePhysicalTherapySetPayload,
): Promise<ApiResponse<PhysicalTherapySet>> => {
  try {
    const { data } = await getApiClient().post<EntityBody>('/api/data/physical-therapy-sets', payload);
    return fromExpressBody(data, 'Failed to add set');
  } catch (error: unknown) {
    return fromCaughtError(error, 'Failed to add set');
  }
};

/**
 * Updates reps and weight on a physical therapy set.
 */
export const updatePhysicalTherapySet = async (
  id: string,
  payload: UpdatePhysicalTherapySetPayload,
): Promise<ApiResponse<PhysicalTherapySet>> => {
  try {
    const { data } = await getApiClient().patch<EntityBody>(
      `/api/data/physical-therapy-sets/${id}`,
      payload,
    );
    return fromExpressBody(data, 'Failed to update set');
  } catch (error: unknown) {
    return fromCaughtError(error, 'Failed to update set');
  }
};

/**
 * Deletes a physical therapy set by id.
 */
export const deletePhysicalTherapySet = async (id: string): Promise<ApiResponse<null>> => {
  try {
    const { data } = await getApiClient().delete<VoidBody>(`/api/data/physical-therapy-sets/${id}`);
    return fromExpressVoidBody(data, 'Failed to delete set');
  } catch (error: unknown) {
    return fromCaughtError(error, 'Failed to delete set');
  }
};
