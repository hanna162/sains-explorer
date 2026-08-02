import { LearningObject } from '../types';

let cachedData: Record<number, LearningObject[]> = {};

export async function fetchYearData(year: number): Promise<LearningObject[]> {
  if (cachedData[year]) return cachedData[year];
  
  try {
    const res = await fetch(`/interactive_engine/year${year}/ie_science_year${year}.json`);
    if (!res.ok) throw new Error(`Failed to fetch year ${year}`);
    const data: LearningObject[] = await res.json();
    cachedData[year] = data;
    return data;
  } catch (err) {
    console.error('Error fetching database:', err);
    return [];
  }
}

export async function fetchAllData(): Promise<LearningObject[]> {
  const promises = [1, 2, 3, 4, 5, 6].map(fetchYearData);
  const results = await Promise.all(promises);
  return results.flat();
}
