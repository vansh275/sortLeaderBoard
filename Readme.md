# sortLeaderBoard

A simple utility to sort and display a leaderboard — making it easier to rank participants based on scores and view standings clearly.

## 🚀 What This Project Does

- Takes in a list of participants (names) along with their scores.  
- Sorts the participants in descending order of their scores.  
- Outputs a clean, sorted leaderboard showing rankings.  
- Useful for contests, games, competitions, or any scenario where you want to maintain a ranking based on scores.

## 📦 Files / Project Structure
```
    sortLeaderBoard/
    │
    ├── input/
    │   └── leaderboard.xlsx       # The provided input file
    │
    ├── output/
    │   └── sorted_leaderboard.xlsx # The generated result
    │
    ├── src/
    │   ├── index.js               # Entry point
    │   ├── parser.js              # Reads Excel, cleans data, merges tables
    │   ├── sorter.js              # Core Logic: The main sorting algorithm
    │   ├── countback.js           # Helper: Specific logic for the complex "Countback" tiebreaker
    │   └── writer.js              # Output: Generates the final Excel file with formatting
    │
    ├── package.json               
    └── README.md
```
_Note: Structure is based on what is present currently in repo — you can update/expand it if you add more modules or files._

## 🧑‍💻 How to Use / Run

1. Clone the repository:
   ```bash
   git clone https://github.com/vansh275/sortLeaderBoard.git
   cd sortLeaderBoard
   ```

2. Install dependencies (if any — for example, if you use a JS runtime or additional packages):
   ```bash
   npm install
   ```

3. Run the script (or node file) that handles the input and outputs the sorted leaderboard.  
   For example (modify as per actual file name):
   ```bash
   node src/index.js
   ```

4. Provide input (e.g. via a JSON, text or console prompt) — names and scores — and the script will print out a sorted leaderboard.

## 🧑‍💻 About / Author

This project is authored by **Vansh Rajput** — a full-stack developer and competitive programmer. It reflects a simple yet useful utility to manage leaderboards for contests or games.

---
