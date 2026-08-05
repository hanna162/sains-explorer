import { LearningObject } from '../types';

let cachedData: Record<number, LearningObject[]> = {};

export async function fetchYearData(year: number): Promise<LearningObject[]> {
  if (cachedData[year]) return cachedData[year];
  
  try {
    const res = await fetch(`/interactive_engine/year${year}/ie_science_year${year}.json`);
    if (!res.ok) throw new Error(`Failed to fetch year ${year}`);
    
    // Check if the response is JSON (prevent HTML fallback parsing errors)
    const contentType = res.headers.get("content-type");
    if (contentType && contentType.includes("text/html")) {
      console.warn(`Data for year ${year} not found (received HTML).`);
      return [];
    }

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

export async function fetchYearNotes(year: number): Promise<any[]> {
  try {
    const res = await fetch(`/learning_notes/year${year}/science_notes_year${year}.json`);
    if (!res.ok) throw new Error(`Failed to fetch notes for year ${year}`);
    
    const contentType = res.headers.get("content-type");
    if (contentType && contentType.includes("text/html")) {
      console.warn(`Learning notes for year ${year} not found (received HTML).`);
      return [];
    }

    return await res.json();
  } catch (err) {
    console.error('Error fetching learning notes:', err);
    return [];
  }
}
