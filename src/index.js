import { parseLeaderboard } from './parser.js';
import { sortPlayer } from './sorter.js';
import { writeLeaderboard } from './writer.js';

async function main() {
    const players = await parseLeaderboard();

    if (players.length === 0) {
        console.log("No player data to verify. Check file path/name.");
        return;
    }

    const sortedPlayers = await sortPlayer(players);

    await writeLeaderboard(sortedPlayers);
}

main();