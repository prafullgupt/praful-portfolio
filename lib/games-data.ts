export type GameCategory = "Puzzle" | "Arcade" | "Brain & Memory" | "Strategy & Math"

export interface GameItem {
  slug: string
  name: string
  shortName: string
  category: GameCategory
  tagline: string
  description: string
  difficulty: "Easy" | "Medium" | "Hard" | "Adaptive"
  controls: string
  badge: string
  iconName: string
  iconImage: string
  accentGradient: string
  instructions: string[]
  tips: string[]
  faqs: { q: string; a: string }[]
}

export const MINI_GAMES: GameItem[] = [
  {
    slug: "turbo-3d-car-racer",
    name: "Turbo 3D Highway Car Racer",
    shortName: "3D Car Racer",
    category: "Arcade",
    tagline: "Race a 3D sports car down a neon highway, weave past traffic, trigger Nitro boost, and stack near-miss combos.",
    description:
      "60fps pseudo-3D perspective highway car racing game built on HTML5 Canvas with dynamic curved roads, oncoming traffic, Nitro boost pickups, near-miss +30 bonuses, and responsive desktop/touch steering.",
    difficulty: "Medium",
    controls: "Arrows / WASD / Touch Steer",
    badge: "3D Racing",
    iconName: "zap",
    iconImage: "/images/games/turbo-3d-car-racer.svg",
    accentGradient: "from-cyan-600 via-blue-700 to-indigo-700",
    instructions: [
      "Press Start 3D Race and steer left or right using Arrow keys, A/D, or the mobile touch buttons/swipe.",
      "Hold Space / Up Arrow / NITRO button to fire twin turbo thrusters and boost speed up to 295 km/h.",
      "Collect ⚡ Nitro & ★ Star pickups and pass close to traffic cars for +30 Near Miss bonuses while keeping your 3 ♥ shields intact.",
    ],
    tips: [
      "Anticipate upcoming curves by watching where the distant skyline horizon shifts.",
      "Save Nitro bursts for straightaways with clear middle-lane sightlines.",
    ],
    faqs: [
      {
        q: "Does 3D Car Racer work on mobile phones?",
        a: "Yes. Use the dedicated Steer Left, NITRO, and Steer Right thumb buttons below the road or drag directly across the highway canvas.",
      },
    ],
  },
  {
    slug: "moto-3d-bike-rush",
    name: "Moto 3D Neon Bike Rush",
    shortName: "3D Bike Rush",
    category: "Arcade",
    tagline: "Lean a cyber superbike through high-speed 3D highway traffic at 320 km/h with Nitro exhaust trails.",
    description:
      "Fast-paced 3D perspective motorcycle racing game featuring dynamic rider lean physics, cyber-night highway curves, tight lane-splitting near misses, Nitro pickups, and 3-shield survival mode.",
    difficulty: "Hard",
    controls: "Arrows / WASD / Touch Lean",
    badge: "3D Superbike",
    iconName: "sparkles",
    iconImage: "/images/games/moto-3d-bike-rush.svg",
    accentGradient: "from-fuchsia-600 via-purple-700 to-cyan-600",
    instructions: [
      "Tap Start 3D Race and lean left/right smoothly to thread between highway lanes.",
      "Use NITRO / Spacebar for blazing 320 km/h acceleration and 1.8x score velocity.",
      "Grab glowing ★ Stars (+60) and ⚡ Nitro Orbs (+35% boost) while protecting your 3 shields.",
    ],
    tips: [
      "Bikes have a sleeker hitbox than cars—use quick center-to-shoulder weaves to farm near-miss combos safely.",
    ],
    faqs: [
      {
        q: "How do I recharge Nitro mid-race?",
        a: "Nitro slowly regenerates automatically when off-boost, and cyan ⚡ Nitro pickups instantly restore +35%.",
      },
    ],
  },
  {
    slug: "ludo-arena-ai",
    name: "Classic Ludo Arena (1v1 & 4-Player AI)",
    shortName: "Ludo Arena",
    category: "Strategy & Math",
    tagline: "Roll the dice, unlock tokens on 6, capture rival pieces on unsafe tiles, and race all 4 tokens home!",
    description:
      "Full 15x15 classic Ludo board featuring both 1v1 Fast Duel and 4-Player AI Bot matches, safe ★ star squares, opponent capture bonus rolls, and automatic turn handling.",
    difficulty: "Adaptive",
    controls: "Roll Dice & Tap Token",
    badge: "1v1 & 4P Ludo",
    iconName: "trophy",
    iconImage: "/images/games/ludo-arena-ai.svg",
    accentGradient: "from-rose-500 via-amber-500 to-emerald-500",
    instructions: [
      "Choose 1v1 Fast Ludo or 4-Player Ludo and tap Roll Dice.",
      "Roll a 6 to unlock a Red token from Home Yard onto the starting star square.",
      "Land on rival tokens (outside ★ safe stars) to send them back to yard and earn a bonus roll!",
    ],
    tips: [
      "Park tokens on ★ safe stars whenever an opponent token is chasing closely behind.",
    ],
    faqs: [
      {
        q: "Do I get an extra roll on a 6 or capture?",
        a: "Yes—rolling a 6, capturing an opponent piece, or reaching the center Home triangle awards a bonus roll.",
      },
    ],
  },
  {
    slug: "chess-master-ai",
    name: "Grandmaster Chess (Vs Smart AI & 2P)",
    shortName: "Chess Master",
    category: "Strategy & Math",
    tagline: "Play full legal Chess against a tactical AI opponent or a friend—with castling, checkmate, and promotion.",
    description:
      "Complete 8x8 browser Chess engine enforcing legal check guards, kingside/queenside castling, pawn promotion, checkmate & stalemate detection, and 2-ply tactical AI search.",
    difficulty: "Hard",
    controls: "Tap Piece & Target Square",
    badge: "Smart Chess AI",
    iconName: "sparkles",
    iconImage: "/images/games/chess-master-ai.svg",
    accentGradient: "from-slate-700 via-indigo-700 to-blue-700",
    instructions: [
      "Select Vs Smart AI (you play White) or 2 Players pass-and-play.",
      "Tap any piece to view legal destination dots and capture highlights.",
      "Protect your King—illegal moves that expose your King to check are automatically prevented.",
    ],
    tips: [
      "Control the central squares (e4, d4, e5, d5) and castle early to safeguard your King.",
    ],
    faqs: [
      {
        q: "Does Chess Master support castling and pawn promotion?",
        a: "Yes, both kingside and queenside castling (when path and king are unattacked) plus automatic Queen promotion are supported.",
      },
    ],
  },
  {
    slug: "block-blast-puzzle",
    name: "Block Blast 10x10 Grid Puzzle",
    shortName: "Block Puzzle",
    category: "Puzzle",
    tagline: "Fit polyomino blocks onto the 10x10 board and clear full rows & columns for massive combo scores.",
    description:
      "Addictive 10x10 spatial block-fitting puzzle with live valid/invalid placement preview, multi-line simultaneous clear combos, and rotating 3-piece trays.",
    difficulty: "Medium",
    controls: "Select Piece & Tap Grid",
    badge: "10x10 Combo",
    iconName: "layers",
    iconImage: "/images/games/block-blast-puzzle.svg",
    accentGradient: "from-cyan-500 via-blue-600 to-purple-600",
    instructions: [
      "Choose one of the 3 shapes from the tray below the board.",
      "Tap (or hover to preview) any open spot on the 10x10 grid to drop the piece.",
      "Fill entire horizontal rows or vertical columns of 10 cells to clear them for combo points.",
    ],
    tips: [
      "Keep a 3x3 open corner ready in case the giant 3x3 square block spawns in the next tray.",
    ],
    faqs: [
      {
        q: "When does the puzzle end?",
        a: "The run finishes when none of the remaining pieces in your 3-piece tray can fit on the board.",
      },
    ],
  },
  {
    slug: "sudoku-classic-9x9",
    name: "Classic 9x9 Sudoku (Easy / Medium / Hard)",
    shortName: "Sudoku 9x9",
    category: "Puzzle",
    tagline: "Solve freshly generated 9x9 Sudoku boards with conflict alerts, pencil notes, hints, and speed timer.",
    description:
      "Mathematically guaranteed valid 9x9 Sudoku generator across three difficulty levels with peer/matching-digit highlights, pencil note mode, error conflict highlights, and instant hints.",
    difficulty: "Adaptive",
    controls: "Tap Cell & Number Pad",
    badge: "Logic 9x9",
    iconName: "grid",
    iconImage: "/images/games/sudoku-classic-9x9.svg",
    accentGradient: "from-emerald-600 via-teal-600 to-cyan-600",
    instructions: [
      "Pick Easy, Medium, or Hard difficulty to generate a fresh 9x9 board.",
      "Tap an empty square and choose digits 1–9 so every row, column, and 3x3 box contains 1–9 once.",
      "Toggle Notes ON to jot down candidate digits before locking in your answer.",
    ],
    tips: [
      "Scan 3x3 boxes where a single digit appears in two neighboring bands to pinpoint the third placement fast.",
    ],
    faqs: [
      {
        q: "Are all Sudoku puzzles solvable?",
        a: "Yes—every board is derived from a verified complete 9x9 grid using valid row/column/digit permutations.",
      },
    ],
  },
  {
    slug: "tic-tac-toe-ai",
    name: "Tic-Tac-Toe vs Smart AI",
    shortName: "Tic-Tac-Toe",
    category: "Strategy & Math",
    tagline: "Play classic X & O against a minimax AI or challenge a friend in pass-and-play mode.",
    description:
      "A crisp responsive Tic-Tac-Toe arena featuring both Unbeatable AI (Minimax strategy) and Local 2-Player mode with instant win line highlights and score tracking.",
    difficulty: "Adaptive",
    controls: "Tap or Click Cell",
    badge: "AI & 2P",
    iconName: "grid",
    iconImage: "/images/games/tic-tac-toe-ai.svg",
    accentGradient: "from-blue-600 via-indigo-600 to-cyan-500",
    instructions: [
      "Choose Smart AI mode (solo) or 2 Players (pass-and-play).",
      "Tap any empty cell on the 3x3 board to place your mark.",
      "Align three matching marks horizontally, vertically, or diagonally to win.",
    ],
    tips: [
      "Occupying the center square gives you control over four possible winning lines.",
      "Try Easy AI first, then test whether you can force a draw against Unbeatable AI.",
    ],
    faqs: [
      {
        q: "Can you beat Unbeatable AI?",
        a: "Unbeatable mode uses Minimax evaluation, so the best possible outcome with optimal play is a draw.",
      },
      {
        q: "Does this game save my win count?",
        a: "Yes, your session wins and overall personal best streak are stored locally in your browser.",
      },
    ],
  },
  {
    slug: "memory-card-match",
    name: "Dev Stack Memory Match",
    shortName: "Memory Match",
    category: "Brain & Memory",
    tagline: "Flip 16 cards to match all 8 developer icon pairs in the fewest moves and fastest time.",
    description:
      "Boost your short-term visual recall with a 4x4 card matrix. Track moves, elapsed seconds, and pair accuracy as cards smoothly flip in 3D.",
    difficulty: "Easy",
    controls: "Tap Cards to Flip",
    badge: "3D Flip",
    iconName: "sparkles",
    iconImage: "/images/games/memory-card-match.svg",
    accentGradient: "from-purple-600 via-pink-600 to-rose-500",
    instructions: [
      "Tap any face-down tile to reveal its symbol.",
      "Tap a second tile to look for a matching pair.",
      "Match all 8 pairs cleanly in as few moves as possible.",
    ],
    tips: [
      "Remember the row and column coordinates of the first four flips to clear pairs quickly.",
    ],
    faqs: [
      {
        q: "How is the score calculated?",
        a: "Lower move counts are better—a perfect 4x4 clear takes close to 8–12 moves.",
      },
    ],
  },
  {
    slug: "snake-arcade",
    name: "Neon Snake Arcade",
    shortName: "Snake Arcade",
    category: "Arcade",
    tagline: "Steer the neon snake to collect glowing apples without crashing into walls or your own tail.",
    description:
      "Responsive retro Snake built for both keyboard (Arrow keys / WASD) and mobile touch (on-screen D-Pad), featuring smooth ticks and high-score saving.",
    difficulty: "Medium",
    controls: "Arrows / WASD / D-Pad",
    badge: "Classic",
    iconName: "zap",
    iconImage: "/images/games/snake-arcade.svg",
    accentGradient: "from-emerald-500 via-teal-600 to-cyan-600",
    instructions: [
      "Press Start and steer using Arrow keys, WASD, or the mobile D-Pad below the board.",
      "Eat energy apples to grow longer and earn +10 points per fruit.",
      "Avoid hitting the arena borders or colliding with your body.",
    ],
    tips: [
      "Trace along outer edges during long runs to keep open space in the center.",
    ],
    faqs: [
      {
        q: "Does Snake work smoothly on smartphones?",
        a: "Yes, dedicated thumb D-Pad buttons below the grid allow fast 4-way control on mobile phones.",
      },
    ],
  },
  {
    slug: "2048-sliding-puzzle",
    name: "2048 Number Merge",
    shortName: "2048 Merge",
    category: "Puzzle",
    tagline: "Slide and merge matching power-of-2 tiles across a 4x4 board to forge the iconic 2048 block.",
    description:
      "Full 4x4 tile-merging engine supporting keyboard arrow keys, touch swipe/pad directions, live score counters, and instant restart.",
    difficulty: "Hard",
    controls: "Arrows / Swipe / Pad",
    badge: "Brainiac",
    iconName: "layers",
    iconImage: "/images/games/2048-sliding-puzzle.svg",
    accentGradient: "from-amber-500 via-orange-600 to-red-500",
    instructions: [
      "Slide all tiles up, down, left, or right using Arrow keys or direction controls.",
      "Matching adjacent numbers merge into their doubled sum (2 -> 4 -> 8 -> ... -> 2048).",
      "Prevent the grid from filling up with unmergeable numbers.",
    ],
    tips: [
      "Keep your highest tile anchored in one corner (such as bottom-right) and feed descending values beside it.",
    ],
    faqs: [
      {
        q: "Can I keep playing after hitting 2048?",
        a: "Yes, once you unlock 2048 you can continue merging toward 4096 and higher scores.",
      },
    ],
  },
  {
    slug: "whack-a-bug",
    name: "Whack-a-Bug Sprint",
    shortName: "Whack-a-Bug",
    category: "Arcade",
    tagline: "Squash popping production bugs before the 30-second release timer runs out—don't tap bombs!",
    description:
      "High-speed 3x3 reflex sprint where bugs give +10 points, golden ships give +25 bonus points, and dangerous red bombs subtract points.",
    difficulty: "Medium",
    controls: "Tap Grid Cells",
    badge: "30s Reflex",
    iconName: "bug",
    iconImage: "/images/games/whack-a-bug.svg",
    accentGradient: "from-rose-600 via-red-600 to-orange-500",
    instructions: [
      "Hit Start Sprint to begin the 30-second countdown.",
      "Tap popping bugs (+10) and golden stars (+25 bonus) quickly.",
      "Avoid tapping bomb cells (-15 penalty).",
    ],
    tips: [
      "Keep your eyes centered on the middle cell so peripheral vision catches corner pops instantly.",
    ],
    faqs: [
      {
        q: "How fast do targets spawn?",
        a: "Targets rotate rapidly every few hundred milliseconds with randomized multi-cell bursts.",
      },
    ],
  },
  {
    slug: "minesweeper-classic",
    name: "Logic Minesweeper 8x8",
    shortName: "Minesweeper",
    category: "Puzzle",
    tagline: "Uncover safe cells using neighbor mine clues, mark hidden bombs with flags, and clear the board.",
    description:
      "Classic 8x8 Minesweeper (10 hidden mines) with guaranteed safe first click, automatic zero-flood reveal, and mobile Flag Mode toggle.",
    difficulty: "Medium",
    controls: "Tap Reveal / Flag Mode",
    badge: "8x8 Grid",
    iconName: "flag",
    iconImage: "/images/games/minesweeper-classic.svg",
    accentGradient: "from-slate-700 via-blue-700 to-indigo-700",
    instructions: [
      "Tap any tile to begin—your first tile is always safe.",
      "Each revealed number tells you how many mines touch that cell across all 8 neighbors.",
      "Toggle Flag Mode (or right-click on desktop) to mark suspected mines safely.",
    ],
    tips: [
      "Look for 1s on corners and edges—if only one unrevealed neighbor remains, it is guaranteed to hold a mine.",
    ],
    faqs: [
      {
        q: "Can I play Minesweeper on a phone without right-click?",
        a: "Yes, use the one-tap Flag Mode switch above the board to place or remove flags effortlessly.",
      },
    ],
  },
  {
    slug: "simon-says-sequence",
    name: "Neon Sequence Memory",
    shortName: "Simon Sequence",
    category: "Brain & Memory",
    tagline: "Watch the glowing quad sequence light up and repeat the exact pattern as each round grows.",
    description:
      "Four vibrant interactive pads test and expand your sequential working memory round by round with progressive speed.",
    difficulty: "Adaptive",
    controls: "Tap Glowing Pads",
    badge: "Recall",
    iconName: "cpu",
    iconImage: "/images/games/simon-says-sequence.svg",
    accentGradient: "from-cyan-500 via-blue-600 to-indigo-600",
    instructions: [
      "Tap Start Round and watch the sequence of highlighted color pads carefully.",
      "Repeat the exact sequence from start to finish once your turn begins.",
      "Each successful round adds one extra step to the pattern.",
    ],
    tips: [
      "Say color names quietly or group patterns into rhythms of 3–4 steps to push past Round 10.",
    ],
    faqs: [
      {
        q: "What counts as a high score here?",
        a: "Surviving past Round 8 puts you in strong recall territory; experts push past Round 15.",
      },
    ],
  },
  {
    slug: "rock-paper-scissors-pro",
    name: "Rock Paper Scissors Arena",
    shortName: "RPS Arena",
    category: "Strategy & Math",
    tagline: "Battle an adaptive opponent across fast rounds with streak tracking and live battle logs.",
    description:
      "Classic 3-hand duel upgraded with animated result reveals, win-percentage tracking, and recent match log.",
    difficulty: "Easy",
    controls: "Tap Weapon Card",
    badge: "Quick Duel",
    iconName: "trophy",
    iconImage: "/images/games/rock-paper-scissors-pro.svg",
    accentGradient: "from-violet-600 via-purple-600 to-pink-600",
    instructions: [
      "Pick Rock, Paper, or Scissors for each duel.",
      "Rock crushes Scissors, Scissors cuts Paper, Paper covers Rock.",
      "Track your live win streak and challenge yourself to reach 5+ wins in a row.",
    ],
    tips: [
      "Watch your recent move history rather than repeating the exact same choice three times.",
    ],
    faqs: [
      {
        q: "Are CPU throws fair?",
        a: "Yes, each throw uses clean randomized selection in your browser.",
      },
    ],
  },
  {
    slug: "word-scramble-dev",
    name: "Tech Word Scramble",
    shortName: "Word Scramble",
    category: "Brain & Memory",
    tagline: "Unscramble scrambled software, cloud, and mobile engineering terms before skipping.",
    description:
      "Sharpen developer vocabulary by decoding scrambled technology keywords (`TYPESCRIPT`, `ALGORITHM`, `KUBERNETES`, `FIREBASE`) with optional hints.",
    difficulty: "Medium",
    controls: "Type & Submit",
    badge: "Dev Quiz",
    iconName: "code",
    iconImage: "/images/games/word-scramble-dev.svg",
    accentGradient: "from-indigo-600 via-blue-600 to-sky-500",
    instructions: [
      "Inspect the scrambled letters and category hint shown on screen.",
      "Type the unscrambled tech term and submit (or tap Reveal Hint if stuck).",
      "Build consecutive solve streaks for higher scores.",
    ],
    tips: [
      "Look for common suffixes like -ING, -SCRIPT, or -BASE when letters look long.",
    ],
    faqs: [
      {
        q: "Are answers case-sensitive?",
        a: "No, uppercase or lowercase inputs match seamlessly.",
      },
    ],
  },
  {
    slug: "reaction-time-tester",
    name: "Millisecond Reflex Lab",
    shortName: "Reaction Lab",
    category: "Arcade",
    tagline: "Measure your true human reaction speed in milliseconds and calculate your 5-round average.",
    description:
      "F1-style reaction light pad: wait for red to turn emerald green, tap immediately, and see your millisecond latency and 5-run benchmark.",
    difficulty: "Easy",
    controls: "Tap Target Zone",
    badge: "ms Timer",
    iconName: "gauge",
    iconImage: "/images/games/reaction-time-tester.svg",
    accentGradient: "from-emerald-600 via-green-600 to-teal-500",
    instructions: [
      "Tap Start Test—the pad turns amber Wait state.",
      "The instant it flashes bright green, tap or click as fast as humanly possible.",
      "Complete multiple rounds to see your rolling average latency.",
    ],
    tips: [
      "Tapping before green resets as False Start—stay calm and avoid guessing.",
    ],
    faqs: [
      {
        q: "What is an average human reaction time?",
        a: "Most web users score between 210ms and 290ms depending on display refresh rate and touch latency.",
      },
    ],
  },
  {
    slug: "speed-math-sprint",
    name: "45s Mental Math Sprint",
    shortName: "Math Sprint",
    category: "Strategy & Math",
    tagline: "Solve rapid-fire arithmetic expressions under clock pressure with streak multipliers.",
    description:
      "Fast 45-second mental calculation challenge mixing addition, subtraction, and multiplication choices with 4 instant answer buttons.",
    difficulty: "Medium",
    controls: "Tap 1 of 4 Options",
    badge: "45s Timed",
    iconName: "calculator",
    iconImage: "/images/games/speed-math-sprint.svg",
    accentGradient: "from-sky-500 via-blue-600 to-indigo-600",
    instructions: [
      "Tap Start Sprint to launch a 45-second round.",
      "Tap the correct option among the four cards immediately.",
      "Every consecutive right answer increases your streak bonus!",
    ],
    tips: [
      "Eliminate wrong choices quickly by checking the last digit (ones place) on multiplication items.",
    ],
    faqs: [
      {
        q: "Does this support mobile tapping?",
        a: "Yes, four large 2x2 answer buttons are sized cleanly for thumb tapping on phones.",
      },
    ],
  },
  {
    slug: "sliding-15-puzzle",
    name: "15-Tile Number Slider",
    shortName: "15-Puzzle",
    category: "Puzzle",
    tagline: "Slide numbered tiles across a 4x4 tray into sorted 1–15 numerical order.",
    description:
      "Mathematically guaranteed solvable 4x4 sliding tile puzzle with highlighted correctly placed tiles, move counter, and quick reshuffle.",
    difficulty: "Hard",
    controls: "Tap Adjacent Tile",
    badge: "Solvable 4x4",
    iconName: "shuffle",
    iconImage: "/images/games/sliding-15-puzzle.svg",
    accentGradient: "from-teal-500 via-emerald-600 to-green-600",
    instructions: [
      "Tap any tile touching the empty slot to slide it into place.",
      "Arrange rows cleanly in order: Row 1 (1–4), Row 2 (5–8), Row 3 (9–12), Row 4 (13–15).",
      "Green highlighted tiles show numbers sitting in their solved target spot.",
    ],
    tips: [
      "Solve Row 1 and Row 2 completely top-to-bottom first before solving the bottom 8 cells together.",
    ],
    faqs: [
      {
        q: "Is every generated board solvable?",
        a: "Yes, shuffling executes legal empty-slot moves from the solved board so every puzzle is 100% solvable.",
      },
    ],
  },
  {
    slug: "number-guess-hi-lo",
    name: "Binary Search Detective",
    shortName: "Binary Guess",
    category: "Strategy & Math",
    tagline: "Pinpoint the secret 1–100 target using High/Low telemetry clues in 7 or fewer guesses.",
    description:
      "Inspired by binary search algorithms: narrow down the secret target range visually with instant warm/cold feedback and turn counter.",
    difficulty: "Easy",
    controls: "Number Input / Submit",
    badge: "Logic O(log N)",
    iconName: "search",
    iconImage: "/images/games/number-guess-hi-lo.svg",
    accentGradient: "from-orange-500 via-amber-600 to-yellow-500",
    instructions: [
      "Enter a number between 1 and 100 and submit.",
      "Read whether the secret number is Higher or Lower, along with the updated valid range bar.",
      "Solve in 7 tries or fewer to achieve optimal Binary Search efficiency!",
    ],
    tips: [
      "Always guess the exact midpoint of the remaining range (start at 50!) to solve any 1–100 target in <= 7 steps.",
    ],
    faqs: [
      {
        q: "Why is 7 guesses optimal for 1 to 100?",
        a: "Because 2^7 = 128 >= 100, binary splitting guarantees finding any integer from 1 to 100 in at most 7 steps.",
      },
    ],
  },
  {
    slug: "typing-speed-wpm",
    name: "Developer Code Typing WPM",
    shortName: "Typing WPM",
    category: "Brain & Memory",
    tagline: "Test your real Words-Per-Minute speed and character accuracy on realistic engineering prompts.",
    description:
      "Live character-by-character typing highlighter measuring exact WPM, accuracy percentage, and snippet completion across dev statements.",
    difficulty: "Medium",
    controls: "Keyboard Typing",
    badge: "Live WPM",
    iconName: "keyboard",
    iconImage: "/images/games/typing-speed-wpm.svg",
    accentGradient: "from-fuchsia-600 via-purple-600 to-indigo-600",
    instructions: [
      "Click inside the typing box and start typing the highlighted text immediately.",
      "Green characters confirm accurate keystrokes; red characters flag typos to fix.",
      "Finish the line to lock in your final WPM score and try the next prompt.",
    ],
    tips: [
      "Focus on steady accuracy above 95% first—rhythm naturally raises your WPM speed.",
    ],
    faqs: [
      {
        q: "How is WPM computed?",
        a: "Standard 5-character word formula: (correct characters / 5) / elapsed minutes.",
      },
    ],
  },
  {
    slug: "brick-breaker-paddle",
    name: "Cyber Brick Breaker",
    shortName: "Brick Breaker",
    category: "Arcade",
    tagline: "Bounce the energy orb with your glass paddle to shatter 30 neon bricks across smooth Canvas frames.",
    description:
      "Hardware-accelerated HTML5 Canvas breakout game with touch-drag & mouse-move paddle tracking, 3 lives, and crisp collision physics.",
    difficulty: "Medium",
    controls: "Move / Drag Paddle",
    badge: "HTML5 Canvas",
    iconName: "gamepad",
    iconImage: "/images/games/brick-breaker-paddle.svg",
    accentGradient: "from-cyan-600 via-blue-600 to-purple-600",
    instructions: [
      "Press Launch Ball to start the Canvas game loop.",
      "Move your mouse or drag your finger across the playfield to steer the paddle.",
      "Clear all bricks before losing all 3 lives to achieve a full stage win.",
    ],
    tips: [
      "Hitting the ball near the edges of the paddle creates steeper angles that break behind upper rows faster.",
    ],
    faqs: [
      {
        q: "Can I steer using touch on phone?",
        a: "Yes, drag your finger horizontally directly on the game canvas to move the paddle smoothly.",
      },
    ],
  },
]

export function getGameBySlug(slug: string): GameItem | undefined {
  return MINI_GAMES.find((g) => g.slug === slug)
}

export function getGameCategories(): GameCategory[] {
  return ["Arcade", "Puzzle", "Brain & Memory", "Strategy & Math"]
}
