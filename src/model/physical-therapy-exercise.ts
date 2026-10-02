export type PhysicalTherapyExercise = {
  id: string;
  name: string;
  notes: string | null;
  is_active: boolean;
  sort_order: number;
  created_at: string;
  updated_at: string;
};

export const EMPTY_PHYSICAL_THERAPY_EXERCISE: PhysicalTherapyExercise = {
  id: '',
  name: '',
  notes: null,
  is_active: true,
  sort_order: 0,
  created_at: '',
  updated_at: '',
};
