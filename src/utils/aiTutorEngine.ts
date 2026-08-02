import { LearningObject, TopicStat } from '../types';

export class AITutorEngine {
  static getFeedback(isCorrect: boolean, item: LearningObject, language: 'bm' | 'en'): { message: string, explanation: string } {
    if (isCorrect) {
      const praisesBM = ["Bagus!", "Tepat sekali!", "Hebat!", "Tahniah!", "Terbaik!"];
      const praisesEN = ["Great!", "Exactly!", "Awesome!", "Congratulations!", "Excellent!"];
      const praise = language === 'bm' 
        ? praisesBM[Math.floor(Math.random() * praisesBM.length)] 
        : praisesEN[Math.floor(Math.random() * praisesEN.length)];
      
      const explanation = language === 'bm' ? item.explanation_bm : item.explanation_en;
      return { message: praise, explanation };
    } else {
      const encouragesBM = ["Hampir tepat.", "Cuba lagi!", "Jangan putus asa.", "Mari kita lihat petunjuk."];
      const encouragesEN = ["Almost there.", "Try again!", "Don't give up.", "Let's look at a hint."];
      const encourage = language === 'bm' 
        ? encouragesBM[Math.floor(Math.random() * encouragesBM.length)] 
        : encouragesEN[Math.floor(Math.random() * encouragesEN.length)];
      
      const hint = language === 'bm' ? item.hint_bm : item.hint_en;
      const explanation = language === 'bm' ? item.explanation_bm : item.explanation_en;
      return { 
        message: encourage, 
        explanation: `${language === 'bm' ? 'Petunjuk' : 'Hint'}: ${hint}\n\n${language === 'bm' ? 'Penerangan' : 'Explanation'}: ${explanation}`
      };
    }
  }

  static analyzeWeakness(topicStats: Record<string, TopicStat>): string[] {
    // Find topics where wrong > correct, or total attempts > 0 and correct ratio < 50%
    const weakTopics: string[] = [];
    for (const [topic, stat] of Object.entries(topicStats || {})) {
      if (stat.totalAttempts > 0) {
        const correctRatio = stat.correct / stat.totalAttempts;
        if (correctRatio < 0.5) {
          weakTopics.push(topic);
        }
      }
    }
    return weakTopics;
  }
  
  static askQuestion(query: string, allData: LearningObject[], language: 'bm' | 'en'): string {
    const q = query.toLowerCase();
    const matches = allData.filter(d => 
       d.topic.toLowerCase().includes(q) || 
       d.subtopic.toLowerCase().includes(q) || 
       d.question_bm.toLowerCase().includes(q) ||
       d.question_en.toLowerCase().includes(q) ||
       d.objective.toLowerCase().includes(q)
    );
    
    if (matches.length === 0) {
       return language === 'bm' 
          ? "Maaf, maklumat ini tiada dalam modul pembelajaran semasa."
          : "Sorry, this information is not in the current learning module.";
    }
    
    // Sort by most relevant (just pick the first one for simplicity, or we could rank)
    const bestMatch = matches[0];
    const explanation = language === 'bm' ? bestMatch.explanation_bm : bestMatch.explanation_en;
    const topic = bestMatch.topic;
    
    if (language === 'bm') {
       return `Berdasarkan topik **${topic}**, konsep utamanya ialah:\n\n${explanation}`;
    } else {
       return `Based on the topic **${topic}**, the main concept is:\n\n${explanation}`;
    }
  }
}
