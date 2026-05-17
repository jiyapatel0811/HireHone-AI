/**
 * HIREHONE SCORING ENGINE
 * Calculates a deterministic match score based on extracted AI data vs Job Requirements.
 */

export const calculateMatchScore = (candidateData, requiredSkillsStr, targetExperience) => {
    let score = 0;
    
    // 1. Format required skills into an array
    const requiredSkills = requiredSkillsStr.toLowerCase().split(',').map(s => s.trim());
    const candidateSkills = candidateData.extractedSkills.map(s => s.toLowerCase());

    // --- WEIGHT 1: SKILL MATCHING (60% of total score) ---
    let skillsMatched = 0;
    requiredSkills.forEach(reqSkill => {
        // Basic fuzzy match: If resume skill contains required skill (e.g. "React.js" contains "React")
        const hasSkill = candidateSkills.some(cSkill => cSkill.includes(reqSkill) || reqSkill.includes(cSkill));
        if (hasSkill) skillsMatched++;
    });
    
    const skillScore = (skillsMatched / requiredSkills.length) * 60;
    score += skillScore;

    // --- WEIGHT 2: EXPERIENCE MATCHING (40% of total score) ---
    let expScore = 0;
    const candExp = candidateData.yearsOfExperience;
    
    if (targetExperience.toLowerCase().includes('fresher')) {
        // Freshers are not penalized for 0 years. 
        expScore = candExp <= 2 ? 40 : 20; // Overqualified penalty
    } else if (targetExperience.toLowerCase().includes('junior')) {
        expScore = (candExp >= 1 && candExp <= 3) ? 40 : (candExp > 3 ? 30 : 10);
    } else if (targetExperience.toLowerCase().includes('senior')) {
        expScore = candExp >= 5 ? 40 : (candExp * 8); // Partial credit for years they do have
    } else {
        expScore = 30; // Default baseline if undefined
    }

    score += expScore;

    // Return the final rounded score (capped between 0 and 100)
    return Math.min(Math.max(Math.round(score), 0), 100);
};