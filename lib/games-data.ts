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
  accentGradient: string
  instructions: string[]
  tips: string[]
  faqs: { q: string; a: string }[]
}

export const MINI_GAMES: GameItem[] = [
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
