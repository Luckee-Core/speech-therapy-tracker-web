'use client';

import { PhysicalTherapyExercisesBuilderActions } from '@/store/builders';
import { CurrentPhysicalTherapyExerciseActions } from '@/store/current';
import { useAppDispatch } from '@/store';
import { PhysicalTherapyExercisesTable } from './exercises';
import { PhysicalTherapyExerciseFormModal } from './form-modal';
import { PhysicalTherapyTodaySession } from './today-session';

export const PhysicalTherapyPage = () => {
  const dispatch = useAppDispatch();

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>Physical therapy</h1>
          <p className={styles.subtitle}>
            Add exercises, then log reps and weight for each set today.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            dispatch(CurrentPhysicalTherapyExerciseActions.resetCurrentPhysicalTherapyExercise());
            dispatch(PhysicalTherapyExercisesBuilderActions.setIsCreateOpen(true));
          }}
          className={styles.primaryButton}
        >
          Add exercise
        </button>
      </div>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Today</h2>
        <PhysicalTherapyTodaySession />
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Exercises</h2>
        <PhysicalTherapyExercisesTable />
      </section>

      <PhysicalTherapyExerciseFormModal />
    </div>
  );
};

const styles = {
  page: `space-y-6`,
  header: `flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between`,
  title: `text-2xl font-semibold text-gray-900`,
  subtitle: `text-sm text-gray-600 max-w-2xl`,
  primaryButton: `rounded-md bg-gray-900 px-4 py-2 text-sm font-medium text-white hover:bg-gray-800`,
  section: `space-y-3`,
  sectionTitle: `text-sm font-semibold uppercase tracking-wide text-gray-500`,
} as const;
