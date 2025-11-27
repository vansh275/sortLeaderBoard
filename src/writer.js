// src/writer.js

import excel from 'exceljs';
import path from 'path';
import * as fs from 'fs'; // Required for directory creation

const OUTPUT_FILE_NAME = 'sorted_leaderboard.xlsx';
const OUTPUT_PATH = path.join(process.cwd(), 'output', OUTPUT_FILE_NAME);

export async function writeLeaderboard(players) {
    // Ensure the output directory exists
    try {
        // Use fs.mkdirSync for quick check/create
        if (!fs.existsSync(path.join(process.cwd(), 'output'))) {
            fs.mkdirSync(path.join(process.cwd(), 'output'), { recursive: true });
        }
    } catch (e) {
        console.error("Could not create output directory:", e.message);
        return;
    }

    const workbook = new excel.Workbook();
    const worksheet = workbook.addWorksheet('Ranked Leaderboard');

    // Define Header Row
    const header = [
        'Rank', 'Name', 'Total Points', 'Total Spent ($m)', 'Tiebreaker Notes'
    ];
    worksheet.addRow(header).font = { bold: true };

    // Define the Red Highlight Style 
    const redFill = {
        type: 'pattern',
        pattern: 'solid',
        // 'FF' is alpha channel (opacity), then RGB (FF0000 is red)
        fgColor: { argb: 'FFFF0000' }
    };

    // Write Data Rows
    players.forEach((player, index) => {
        const rank = index + 1;
        const row = worksheet.addRow([
            rank,
            player.name,
            player.totalPoints,
            player.totalSpent,
            player.highlightRed ? 'Alphabetical Tiebreaker Applied (HIGHLIGHTED)' : ''
        ]);

        // Apply Red Highlight if the flag is set 
        if (player.highlightRed) {
            row.eachCell(cell => {
                // Apply red fill to the entire row
                cell.fill = redFill;
            });
        }
    });

    // Write file to disk
    await workbook.xlsx.writeFile(OUTPUT_PATH);
    console.log(`Successfully Sorted leaderboard and written to: ${OUTPUT_PATH}`);
}