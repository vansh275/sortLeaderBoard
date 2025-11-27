import { countbackSort } from "./countback.js";
export async function sortPlayer(players) {
    players.sort(function (a, b) {
        //high score check
        if (a.totalPoints !== b.totalPoints) {
            return b.totalPoints - a.totalPoints;
        }

        //low spent check
        if (a.totalSpent !== b.totalSpent) {
            return a.totalSpent - b.totalSpent;
        }

        //in case of tie logic called
        const t = countbackSort(a, b);
        return t;
    });
    return players;
}