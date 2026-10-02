import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { PhysicalTherapySet } from '@/model';

const initialState: Record<string, PhysicalTherapySet> = {};

export const physicalTherapySetsSlice = createSlice({
  name: 'physicalTherapySets',
  initialState,
  reducers: {
    setPhysicalTherapySets: (_state, action: PayloadAction<Record<string, PhysicalTherapySet>>) =>
      action.payload,
    upsertPhysicalTherapySet: (state, action: PayloadAction<PhysicalTherapySet>) => {
      state[action.payload.id] = action.payload;
    },
    removePhysicalTherapySet: (state, action: PayloadAction<string>) => {
      delete state[action.payload];
    },
  },
});

export const PhysicalTherapySetsActions = physicalTherapySetsSlice.actions;
export const physicalTherapySetsReducer = physicalTherapySetsSlice.reducer;
