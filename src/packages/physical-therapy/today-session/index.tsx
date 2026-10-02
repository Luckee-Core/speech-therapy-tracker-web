'use client';

import { useMemo } from 'react';
import { useAppSelector } from '@/store';
import { getLocalDateKey } from '@/utils/date';
import { PhysicalTherapyExerciseCard } from './exercise-card';

export const PhysicalTherapyTodaySession = () => {
  const exercisesDump = useAppSelector((state) => state.physicalTherapyExercises);
  const setsDump = useAppSelector((state) => state.physicalTherapySets);
  const todayKey = useMemo(() => getLocalDateKey(), []);

  const exercises = useMemo(
    () =>
      Object.values(exercisesDump)
        .filter((exercise) => exercise.is_active)
        .sort((a, b) => {
          if (a.sort_order !== b.sort_order) return a.sort_order - b.sort_order;
          return a.name.localeCompare(b.name);
        }),
    [exercisesDump],
  );

  const setsByExercise = useMemo(() => {
    const grouped = new Map<string, typeof setsDump[string][]>();
    for (const set of Object.values(setsDump)) {
      if (set.log_date.slice(0, 10) !== todayKey) continue;
      const list = grouped.get(set.exercise_id) ?? [];
      list.push(set);
      grouped.set(set.exercise_id, list);
    }
    for (const list of grouped.values()) {
      list.sort((a, b) => a.set_number - b.set_number);
    }
    return grouped;
  }, [setsDump, todayKey]);

  if (exercises.length === 0) {
    return <p className={styles.empty}>Add an active exercise to log today’s sets.</p>;
  }

  return (
    <div className={styles.list}>
      {exercises.map((exercise) => (
        <PhysicalTherapyExerciseCard
          key={exercise.id}
          exercise={exercise}
          sets={setsByExercise.get(exercise.id) ?? []}
          todayKey={todayKey}
        />
      ))}
    </div>
  );
};

const styles = {
  list: `space-y-3`,
  empty: `text-sm text-gray-600`,
} as const;
