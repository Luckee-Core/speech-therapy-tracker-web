import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import { EMPTY_PHYSICAL_THERAPY_EXERCISE, type PhysicalTherapyExercise } from '@/model';

const initialState: PhysicalTherapyExercise = EMPTY_PHYSICAL_THERAPY_EXERCISE;

export const currentPhysicalTherapyExerciseSlice = createSlice({
  name: 'currentPhysicalTherapyExercise',
  initialState,
  reducers: {
    setCurrentPhysicalTherapyExercise: (_state, action: PayloadAction<PhysicalTherapyExercise>) =>
      action.payload,
    patchCurrentPhysicalTherapyExercise: (
      state,
      action: PayloadAction<Partial<PhysicalTherapyExercise>>,
    ) => ({
      ...state,
      ...action.payload,
    }),
    resetCurrentPhysicalTherapyExercise: () => EMPTY_PHYSICAL_THERAPY_EXERCISE,
  },
});

export const CurrentPhysicalTherapyExerciseActions = currentPhysicalTherapyExerciseSlice.actions;
export const currentPhysicalTherapyExerciseReducer = currentPhysicalTherapyExerciseSlice.reducer;
