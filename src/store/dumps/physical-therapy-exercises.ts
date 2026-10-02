import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { PhysicalTherapyExercise } from '@/model';

const initialState: Record<string, PhysicalTherapyExercise> = {};

export const physicalTherapyExercisesSlice = createSlice({
  name: 'physicalTherapyExercises',
  initialState,
  reducers: {
    setPhysicalTherapyExercises: (
      _state,
      action: PayloadAction<Record<string, PhysicalTherapyExercise>>,
    ) => action.payload,
    upsertPhysicalTherapyExercise: (state, action: PayloadAction<PhysicalTherapyExercise>) => {
      state[action.payload.id] = action.payload;
    },
    removePhysicalTherapyExercise: (state, action: PayloadAction<string>) => {
      delete state[action.payload];
    },
  },
});

export const PhysicalTherapyExercisesActions = physicalTherapyExercisesSlice.actions;
export const physicalTherapyExercisesReducer = physicalTherapyExercisesSlice.reducer;
