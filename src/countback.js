export function countbackSort(a, b) {
    const i = a.scoreOccurrences.length;
    const j = b.scoreOccurrences.length;
    let ii = 0, ji = 0;
    while (ii < i && ji < j) {
        const ascore = a.scoreOccurrences[ii].score;
        const bscore = b.scoreOccurrences[ji].score;
        const acnt = a.scoreOccurrences[ii].count;
        const bcnt = b.scoreOccurrences[ji].count;
        if (ascore !== bscore) {
            return bscore - ascore;
        }
        if (acnt !== bcnt) {
            return bcnt - acnt;
        }
        ii++; ji++;
    }
    if (ii === i && ji !== j) {
        return 1;
    }

    if (ji === j && ii !== i) {
        return -1;
    }
    //a  rationale,other criteria - ratio of Total Points to Total Spending. The player with the higher ratio is ranked higher.
    const aRation = a.totalPoints / (a.totalSpent === 0 ? 0.0001 : a.totalSpent);
    const bRation = b.totalPoints / (b.totalSpent === 0 ? 0.0001 : b.totalSpent);
    if (aRation !== bRation) {
        return bRation - aRation;
    }

    //last sort based on name
    a.highlightRed = true;
    b.highlightRed = true;

    // localeCompare for reliable alphabetical comparison
    return a.name.localeCompare(b.name);
}