import { getApiClient } from '@/api/client';
import {
  fromCaughtError,
  fromExpressBody,
  fromExpressListBody,
  fromExpressVoidBody,
} from '@/api/_shared/express-response';
import type { ApiResponse } from '@/api/types';
import type { PhysicalTherapyExercise } from '@/model';

type ListBody = { success: boolean; data?: PhysicalTherapyExercise[]; error?: string };
type EntityBody = { success: boolean; data?: PhysicalTherapyExercise; error?: string };
type VoidBody = { success: boolean; error?: string };

export type CreatePhysicalTherapyExercisePayload = {
  name: string;
  notes?: string | null;
  is_active?: boolean;
  sort_order?: number;
};

export type UpdatePhysicalTherapyExercisePayload = Partial<CreatePhysicalTherapyExercisePayload>;

/**
 * Loads all physical therapy exercises from Express.
 */
export const getAllPhysicalTherapyExercises = async (): Promise<
  ApiResponse<PhysicalTherapyExercise[]>
> => {
  try {
    const { data } = await getApiClient().get<ListBody>('/api/data/physical-therapy-exercises');
    return fromExpressListBody(data, 'Failed to load physical therapy exercises');
  } catch (error: unknown) {
    return fromCaughtError(error, 'Failed to load physical therapy exercises');
  }
};

/**
 * Creates a physical therapy exercise.
 */
export const createPhysicalTherapyExercise = async (
  payload: CreatePhysicalTherapyExercisePayload,
): Promise<ApiResponse<PhysicalTherapyExercise>> => {
  try {
    const { data } = await getApiClient().post<EntityBody>(
      '/api/data/physical-therapy-exercises',
      payload,
    );
    return fromExpressBody(data, 'Failed to create physical therapy exercise');
  } catch (error: unknown) {
    return fromCaughtError(error, 'Failed to create physical therapy exercise');
  }
};

/**
 * Updates a physical therapy exercise by id.
 */
export const updatePhysicalTherapyExercise = async (
  id: string,
  payload: UpdatePhysicalTherapyExercisePayload,
): Promise<ApiResponse<PhysicalTherapyExercise>> => {
  try {
    const { data } = await getApiClient().patch<EntityBody>(
      `/api/data/physical-therapy-exercises/${id}`,
      payload,
    );
    return fromExpressBody(data, 'Failed to update physical therapy exercise');
  } catch (error: unknown) {
    return fromCaughtError(error, 'Failed to update physical therapy exercise');
  }
};

/**
 * Deletes a physical therapy exercise by id.
 */
export const deletePhysicalTherapyExercise = async (id: string): Promise<ApiResponse<null>> => {
  try {
    const { data } = await getApiClient().delete<VoidBody>(
      `/api/data/physical-therapy-exercises/${id}`,
    );
    return fromExpressVoidBody(data, 'Failed to delete physical therapy exercise');
  } catch (error: unknown) {
    return fromCaughtError(error, 'Failed to delete physical therapy exercise');
  }
};
