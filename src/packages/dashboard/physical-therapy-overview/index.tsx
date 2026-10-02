'use client';

import { useMemo } from 'react';
import Link from 'next/link';
import { PHYSICAL_THERAPY_PATH } from '@/config/routes';
import { useAppSelector } from '@/store';
import { getLocalDateKey } from '@/utils/date';

export const PhysicalTherapyOverview = () => {
  const exercisesDump = useAppSelector((state) => state.physicalTherapyExercises);
  const setsDump = useAppSelector((state) => state.physicalTherapySets);
  const todayKey = useMemo(() => getLocalDateKey(), []);

  const activeCount = useMemo(
    () => Object.values(exercisesDump).filter((exercise) => exercise.is_active).length,
    [exercisesDump],
  );

  const todaySetCount = useMemo(
    () =>
      Object.values(setsDump).filter((set) => set.log_date.slice(0, 10) === todayKey).length,
    [setsDump, todayKey],
  );

  return (
    <section className={styles.section}>
      <div className={styles.sectionHeader}>
        <h2 className={styles.sectionTitle}>
          Physical therapy
          {todaySetCount > 0 && <span className={styles.badge}>{todaySetCount} sets</span>}
        </h2>
        <Link href={PHYSICAL_THERAPY_PATH} className={styles.link}>
          Open
        </Link>
      </div>
      <p className={styles.body}>
        {activeCount === 0
          ? 'No exercises yet.'
          : `${activeCount} active exercise${activeCount === 1 ? '' : 's'} · ${todaySetCount} set${todaySetCount === 1 ? '' : 's'} today`}
      </p>
    </section>
  );
};

const styles = {
  section: `
    rounded-lg border border-gray-200 bg-white p-3
    space-y-2
  `,
  sectionHeader: `flex items-center justify-between gap-3`,
  sectionTitle: `text-sm font-semibold text-gray-900 flex items-center gap-2`,
  badge: `rounded-full bg-gray-800 px-2 py-0.5 text-xs font-medium text-white`,
  link: `text-xs text-gray-700 underline-offset-2 hover:underline`,
  body: `text-xs text-gray-600`,
} as const;
