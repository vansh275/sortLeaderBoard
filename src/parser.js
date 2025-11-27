import excel from 'exceljs';
import path from 'path';


const INPUT_FILE_NAME = 'leaderboard.xlsx';
const FILE_PATH = path.join(process.cwd(), 'input', INPUT_FILE_NAME);

// PLAYER RANGE
const FIRST_PLAYER_ROW = 3; //starts at Row 3 ("Cocoa Pops")
const LAST_PLAYER_ROW = 27; //ends at Row 25 ("Wu Racing")

const NAME_COLUMN = 2;
const FIRST_SCORE_COLUMN = 3;
const LAST_SCORE_COLUMN = 24; // R24 is the 22nd event score column
const TOTAL_SPENT_COLUMN = 28; // Confirmed Total Spent column from Table 1

// const EVENT_COUNT = LAST_SCORE_COLUMN - FIRST_SCORE_COLUMN + 1; //how many events has been completed

function cleanScore(cellValue) {
    if (typeof cellValue === 'string') {
        const newCellValue = cellValue.trim().toUpperCase();
        if (newCellValue === 'DSQ' || newCellValue === '-') {
            return 0;
        }
    }
    //for safety if cellvalue is neither number nor string,then also set it to 0
    let score = typeof cellValue === 'number' ? cellValue : 0;
    return Math.max(0, score);
}

export async function parseLeaderboard() {
    const workbook = new excel.Workbook();
    const players = [];

    try {
        await workbook.xlsx.readFile(FILE_PATH);
        const worksheet = workbook.getWorksheet(1);

        if (!worksheet) throw new Error('Worksheet 1 not found.');

        // Loop precisely over the player data rows
        for (let i = FIRST_PLAYER_ROW; i <= LAST_PLAYER_ROW; i++) {
            const row = worksheet.getRow(i); //complete row
            const name = row.getCell(NAME_COLUMN).value ? String(row.getCell(NAME_COLUMN).value).trim() : null;

            if (!name) continue; // Safety check in case of unexpected blanks

            let totalPoints = 0;
            const eventScores = [];
            const scoreCountMap = new Map();

            //iterate on coloums of row and perform actions, Extract, Clean, and Tally Event Scores
            for (let j = FIRST_SCORE_COLUMN; j <= LAST_SCORE_COLUMN; j++) {
                const rawValue = row.getCell(j).value;
                const score = cleanScore(rawValue);
                eventScores.push(score);
                totalPoints += score;

                if (score > 0) {
                    scoreCountMap.set(score, (scoreCountMap.get(score) || 0) + 1);
                }
            }

            //extract Total Spending (From Column 28 of the main table)
            const rawSpent = row.getCell(TOTAL_SPENT_COLUMN).value;
            let spentValue = typeof rawSpent === 'string' ? rawSpent.replace(/[$,m]/g, '').trim() : rawSpent;
            const totalSpent = Number(spentValue) || 0;

            // sort {score,count} with higher score on top and store in array -> scoreOccurrences
            const scoreOccurrences = Array.from(scoreCountMap, ([score, count]) => ({ score, count }))
                .sort((a, b) => b.score - a.score);

            players.push({
                name,
                totalPoints,
                totalSpent,
                highlightRed: false,
                scoreOccurrences
                //eventScores ->can also share this if needed
            });
        }

        console.log(`Parsing completed and found ${players.length} players.`);
        return players;

    } catch (error) {
        console.error('Error occurred during file parsing:', error.message);
        return [];
    }
}