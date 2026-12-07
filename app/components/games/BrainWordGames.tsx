"use client"

import React, { useState, useEffect, useCallback, useRef } from "react"
import { Play, RotateCcw, Sparkles, CheckCircle2 } from "lucide-react"
import type { InteractiveGameProps } from "./BoardGames"
import { playGameSfx } from "./gameSfx"

/* ============================================================================
   11. ROCK PAPER SCISSORS ARENA
============================================================================ */
type Weapon = "Rock" | "Paper" | "Scissors"
const WEAPONS: { name: Weapon; icon: string }[] = [
  { name: "Rock", icon: "🪨" },
  { name: "Paper", icon: "📄" },
  { name: "Scissors", icon: "✂️" },
]

export function RockPaperScissorsGame({ onScore }: InteractiveGameProps) {
  const [wins, setWins] = useState(0)
  const [losses, setLosses] = useState(0)
  const [draws, setDraws] = useState(0)
  const [streak, setStreak] = useState(0)
  const [lastRound, setLastRound] = useState<{
    player: Weapon
    cpu: Weapon
    outcome: "Win" | "Lose" | "Draw"
  } | null>(null)

  const throwWeapon = (player: Weapon) => {
    const cpu = WEAPONS[Math.floor(Math.random() * 3)].name
    let outcome: "Win" | "Lose" | "Draw" = "Draw"
    if (player !== cpu) {
      const playerWins =
        (player === "Rock" && cpu === "Scissors") ||
        (player === "Paper" && cpu === "Rock") ||
        (player === "Scissors" && cpu === "Paper")
      outcome = playerWins ? "Win" : "Lose"
    }
    if (outcome === "Win") {
      const nw = wins + 1
      const nextStreak = streak + 1
      setWins(nw)
      setStreak(nextStreak)
      playGameSfx("score")
      onScore?.(nw * 50 + nextStreak * 15)
    } else if (outcome === "Lose") {
      setLosses((l) => l + 1)
      setStreak(0)
      playGameSfx("fail")
    } else {
      setDraws((d) => d + 1)
      playGameSfx("click")
    }
    setLastRound({ player, cpu, outcome })
  }

  const reset = () => {
    setWins(0)
    setLosses(0)
    setDraws(0)
    setStreak(0)
    setLastRound(null)
  }

  return (
    <div className="flex flex-col items-center gap-5">
      <div className="flex flex-wrap justify-center gap-2 text-xs font-bold">
        <span className="px-3 py-1.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300">
          Wins: {wins}
        </span>
        <span className="px-3 py-1.5 rounded-xl bg-rose-50 dark:bg-rose-950/60 text-rose-600 dark:text-rose-300">
          Losses: {losses}
        </span>
        <span className="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
          Draws: {draws}
        </span>
        <span className="px-3 py-1.5 rounded-xl bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300">
          Streak: {streak}x
        </span>
        <button
          type="button"
          onClick={reset}
          className="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200"
        >
          Reset
        </button>
      </div>

      <div className="grid grid-cols-3 gap-3 w-full max-w-md">
        {WEAPONS.map((w) => (
          <button
            key={w.name}
            type="button"
            onClick={() => throwWeapon(w.name)}
            className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-blue-500 shadow-sm hover:shadow-md transition-all active:scale-95 flex flex-col items-center gap-2"
          >
            <span className="text-3xl sm:text-4xl">{w.icon}</span>
            <span className="text-xs sm:text-sm font-extrabold text-slate-800 dark:text-white">
              {w.name}
            </span>
          </button>
        ))}
      </div>

      {lastRound && (
        <div className="p-4 rounded-2xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-center w-full max-w-md">
          <p className="text-xs text-slate-500 dark:text-slate-400">
            You chose <strong>{lastRound.player}</strong> • CPU chose <strong>{lastRound.cpu}</strong>
          </p>
          <p
            className={`text-lg font-black mt-1 ${
              lastRound.outcome === "Win"
                ? "text-emerald-600 dark:text-emerald-400"
                : lastRound.outcome === "Lose"
                  ? "text-rose-600 dark:text-rose-400"
                  : "text-amber-600 dark:text-amber-400"
            }`}
          >
            {lastRound.outcome === "Win"
              ? "Victory!"
              : lastRound.outcome === "Lose"
                ? "CPU Wins!"
                : "Draw Round!"}
          </p>
        </div>
      )}
    </div>
  )
}

/* ============================================================================
   12. TECH WORD SCRAMBLE
============================================================================ */
const TECH_WORDS = [
  { word: "TYPESCRIPT", hint: "Strongly typed superset of JavaScript" },
  { word: "REACTNATIVE", hint: "Cross-platform mobile framework for Android & iOS" },
  { word: "FIREBASE", hint: "Google real-time app backend & analytics platform" },
  { word: "ALGORITHM", hint: "Step-by-step computational problem-solving procedure" },
  { word: "NEXTJS", hint: "Full-stack React framework with static export & SSR" },
  { word: "DATABASE", hint: "Structured storage system for persistent records" },
  { word: "SECURITY", hint: "SSL pinning, tokens, and vulnerability protection" },
  { word: "KUBERNETES", hint: "Container orchestration engine for scaling apps" },
  { word: "KOTLIN", hint: "Modern concise Android primary language" },
  { word: "COMPONENT", hint: "Reusable modular building block in UI architecture" },
  { word: "FINTECH", hint: "Digital lending, UPI, and payment card engineering" },
  { word: "CLOUDFLARE", hint: "Edge CDN, DNS, and zero-trust security layer" },
  { word: "TAILWIND", hint: "Utility-first CSS framework for rapid UI styling" },
  { word: "CRASHLYTICS", hint: "Real-time mobile crash and stability reporter" },
  { word: "ANDROID", hint: "World's largest mobile operating system" },
]

function scrambleWord(word: string): string {
  const arr = word.split("")
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[arr[i], arr[j]] = [arr[j], arr[i]]
  }
  const joined = arr.join("")
  return joined === word ? arr.reverse().join("") : joined
}

export function WordScrambleGame({ onScore }: InteractiveGameProps) {
  const [index, setIndex] = useState(0)
  const [scrambled, setScrambled] = useState(() =>
    TECH_WORDS[0].word.split("").reverse().join("")
  )
  const [guess, setGuess] = useState("")
  const [showHint, setShowHint] = useState(false)
  const [score, setScore] = useState(0)
  const [streak, setStreak] = useState(0)
  const [feedback, setFeedback] = useState<"none" | "correct" | "wrong">("none")
  const nextTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    setScrambled(scrambleWord(TECH_WORDS[0].word))
    return () => {
      if (nextTimerRef.current) clearTimeout(nextTimerRef.current)
    }
  }, [])

  const current = TECH_WORDS[index]

  const loadWord = (nextIdx: number) => {
    const wrapped = nextIdx % TECH_WORDS.length
    setIndex(wrapped)
    setScrambled(scrambleWord(TECH_WORDS[wrapped].word))
    setGuess("")
    setShowHint(false)
    setFeedback("none")
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (guess.trim().toUpperCase() === current.word) {
      const nextStreak = streak + 1
      const nextScore = score + (showHint ? 50 : 100) + nextStreak * 10
      setStreak(nextStreak)
      setScore(nextScore)
      onScore?.(nextScore)
      setFeedback("correct")
      playGameSfx("score")
      if (nextTimerRef.current) clearTimeout(nextTimerRef.current)
      nextTimerRef.current = setTimeout(() => loadWord(index + 1), 600)
    } else {
      setStreak(0)
      setFeedback("wrong")
      playGameSfx("fail")
    }
  }

  return (
    <div className="flex flex-col items-center gap-4 max-w-md mx-auto">
      <div className="flex flex-wrap items-center justify-center gap-2 text-xs font-bold">
        <span className="px-3 py-1.5 rounded-xl bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300">
          Score: {score}
        </span>
        <span className="px-3 py-1.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300">
          Streak: {streak}x
        </span>
        <button
          type="button"
          onClick={() => setShowHint(true)}
          className="px-3 py-1.5 rounded-xl bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-800"
        >
          Show Hint
        </button>
        <button
          type="button"
          onClick={() => {
            setStreak(0)
            loadWord(index + 1)
          }}
          className="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
        >
          Skip
        </button>
      </div>

      <div className="w-full p-6 rounded-2xl bg-slate-900 text-white text-center border border-slate-700">
        <p className="text-xs text-slate-400 uppercase tracking-widest mb-2">
          Unscramble {current.word.length}-Letter Tech Term
        </p>
        <p className="text-2xl sm:text-3xl font-mono font-black tracking-[0.22em] text-cyan-300 break-all">
          {scrambled}
        </p>
        {showHint && <p className="text-xs text-amber-300 mt-3">Hint: {current.hint}</p>}
      </div>

      <form onSubmit={handleSubmit} className="flex w-full gap-2">
        <input
          type="text"
          value={guess}
          onChange={(e) => setGuess(e.target.value)}
          placeholder="Type unscrambled word..."
          className="flex-1 px-4 py-2.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm font-bold uppercase text-slate-900 dark:text-white"
        />
        <button
          type="submit"
          className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs sm:text-sm font-bold"
        >
          Check
        </button>
      </form>

      {feedback === "correct" && (
        <p className="text-xs font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
          <CheckCircle2 size={14} /> Spot on! Loading next keyword...
        </p>
      )}
      {feedback === "wrong" && (
        <p className="text-xs font-bold text-rose-600 dark:text-rose-400">
          Not quite—try rearranging the letters!
        </p>
      )}
    </div>
  )
}

/* ============================================================================
   13. 45s MENTAL MATH SPRINT
============================================================================ */
function makeMathQuestion() {
  const ops = ["+", "-", "*"] as const
  const op = ops[Math.floor(Math.random() * ops.length)]
  const a = op === "*" ? Math.floor(Math.random() * 12) + 2 : Math.floor(Math.random() * 45) + 5
  const b = op === "*" ? Math.floor(Math.random() * 12) + 2 : Math.floor(Math.random() * 35) + 3
  const ans = op === "+" ? a + b : op === "-" ? a - b : a * b
  const options = new Set<number>([ans])
  while (options.size < 4) {
    const offset = Math.floor(Math.random() * 15) - 7
    if (offset !== 0) options.add(ans + offset)
  }
  return {
    prompt: `${a} ${op === "*" ? "×" : op} ${b}`,
    ans,
    choices: [...options].sort(() => Math.random() - 0.5),
  }
}

export function SpeedMathSprintGame({ onScore }: InteractiveGameProps) {
  const [question, setQuestion] = useState<{ prompt: string; ans: number; choices: number[] }>(() => ({
    prompt: "12 + 15",
    ans: 27,
    choices: [24, 27, 29, 31],
  }))
  const [score, setScore] = useState(0)
  const [streak, setStreak] = useState(0)
  const [answered, setAnswered] = useState(0)
  const [correctCount, setCorrectCount] = useState(0)
  const [timeLeft, setTimeLeft] = useState(45)
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    setQuestion(makeMathQuestion())
  }, [])

  useEffect(() => {
    if (!playing) return
    const timer = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          setPlaying(false)
          playGameSfx("win")
          return 0
        }
        return t - 1
      })
    }, 1000)
    return () => clearInterval(timer)
  }, [playing])

  const answer = (val: number) => {
    if (!playing) return
    setAnswered((a) => a + 1)
    if (val === question.ans) {
      const nextStreak = streak + 1
      const points = 10 + Math.min(30, nextStreak * 2)
      const ns = score + points
      setStreak(nextStreak)
      setCorrectCount((c) => c + 1)
      setScore(ns)
      onScore?.(ns)
      playGameSfx("score")
    } else {
      setStreak(0)
      playGameSfx("fail")
    }
    setQuestion(makeMathQuestion())
  }

  const acc = answered > 0 ? Math.round((correctCount / answered) * 100) : 100

  return (
    <div className="flex flex-col items-center gap-4 max-w-md mx-auto">
      <div className="flex flex-wrap items-center justify-center gap-2 text-xs font-bold">
        <span className="px-3 py-1.5 rounded-xl bg-rose-50 dark:bg-rose-950/60 text-rose-600 dark:text-rose-300">
          Time: {timeLeft}s
        </span>
        <span className="px-3 py-1.5 rounded-xl bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300">
          Score: {score}
        </span>
        <span className="px-3 py-1.5 rounded-xl bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300">
          Streak: {streak}x
        </span>
        <span className="px-3 py-1.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300">
          {acc}% Acc
        </span>
        <button
          type="button"
          onClick={() => {
            setScore(0)
            setStreak(0)
            setAnswered(0)
            setCorrectCount(0)
            setTimeLeft(45)
            setQuestion(makeMathQuestion())
            setPlaying(true)
            playGameSfx("click")
          }}
          className="inline-flex items-center gap-1 px-4 py-1.5 rounded-xl bg-blue-600 text-white"
        >
          <Play size={13} /> {playing ? "Restart" : "Start Sprint"}
        </button>
      </div>

      <div className="w-full h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-cyan-500 to-blue-600 transition-all duration-1000 linear"
          style={{ width: `${(timeLeft / 45) * 100}%` }}
        />
      </div>

      <div className="w-full p-6 rounded-2xl bg-slate-900 text-white text-center border border-slate-700">
        <p className="text-3xl sm:text-4xl font-black font-mono tracking-wider">
          {playing ? `${question.prompt} = ?` : timeLeft === 0 ? `Final: ${score}` : "Ready?"}
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3 w-full">
        {question.choices.map((c) => (
          <button
            key={c}
            type="button"
            disabled={!playing}
            onClick={() => answer(c)}
            className="py-4 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-blue-500 text-lg font-black text-slate-900 dark:text-white disabled:opacity-50 active:scale-95 transition-all"
          >
            {c}
          </button>
        ))}
      </div>
    </div>
  )
}

/* ============================================================================
   14. BINARY SEARCH DETECTIVE (1-100)
============================================================================ */
export function NumberGuessGame({ onScore }: InteractiveGameProps) {
  const [target, setTarget] = useState(() => Math.floor(Math.random() * 100) + 1)
  const [low, setLow] = useState(1)
  const [high, setHigh] = useState(100)
  const [input, setInput] = useState("50")
  const [attempts, setAttempts] = useState<{ val: number; dir: "up" | "down" | "hit" }[]>([])
  const [clue, setClue] = useState("Pick a number between 1 and 100 (try 50 first!)")
  const [won, setWon] = useState(false)

  const submitGuess = (e: React.FormEvent) => {
    e.preventDefault()
    if (won) return
    const val = Number(input)
    if (!Number.isInteger(val) || val < 1 || val > 100) return

    if (val === target) {
      const nextAttempts = [...attempts, { val, dir: "hit" as const }]
      setAttempts(nextAttempts)
      setWon(true)
      setClue(`Found ${target} in ${nextAttempts.length} tries!`)
      playGameSfx("win")
      onScore?.(Math.max(100, 800 - nextAttempts.length * 80))
    } else if (val < target) {
      const nextLow = Math.max(low, val + 1)
      setAttempts((prev) => [...prev, { val, dir: "up" }])
      setLow(nextLow)
      setClue(`Go Higher! Search range: ${nextLow} to ${high}`)
      setInput(String(Math.floor((nextLow + high) / 2)))
      playGameSfx("click")
    } else {
      const nextHigh = Math.min(high, val - 1)
      setAttempts((prev) => [...prev, { val, dir: "down" }])
      setHigh(nextHigh)
      setClue(`Go Lower! Search range: ${low} to ${nextHigh}`)
      setInput(String(Math.floor((low + nextHigh) / 2)))
      playGameSfx("click")
    }
  }

  const reset = () => {
    setTarget(Math.floor(Math.random() * 100) + 1)
    setLow(1)
    setHigh(100)
    setInput("50")
    setAttempts([])
    setClue("Pick a number between 1 and 100 (try 50 first!)")
    setWon(false)
  }

  return (
    <div className="flex flex-col items-center gap-4 max-w-md mx-auto">
      <div className="w-full p-4 rounded-2xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
        <div className="flex justify-between text-xs font-bold text-slate-600 dark:text-slate-300 mb-2">
          <span>Active Range: {low} – {high}</span>
          <span>Guesses: {attempts.length}</span>
        </div>
        <div className="w-full h-3 rounded-full bg-slate-200 dark:bg-slate-800 relative overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-amber-500 to-orange-500 rounded-full transition-all"
            style={{ marginLeft: `${low - 1}%`, width: `${Math.max(2, high - low + 1)}%` }}
          />
        </div>
      </div>

      <p className={`text-sm font-bold text-center ${won ? "text-emerald-600 dark:text-emerald-400" : "text-slate-700 dark:text-slate-300"}`}>
        {clue}
      </p>

      <form onSubmit={submitGuess} className="flex w-full gap-2">
        <input
          type="number"
          min={1}
          max={100}
          value={input}
          disabled={won}
          onChange={(e) => setInput(e.target.value)}
          className="flex-1 px-4 py-2.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm font-bold text-slate-900 dark:text-white"
        />
        <button
          type="submit"
          disabled={won}
          className="px-5 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs sm:text-sm font-bold disabled:opacity-50"
        >
          Guess
        </button>
        <button
          type="button"
          onClick={reset}
          className="p-2.5 rounded-xl bg-slate-900 dark:bg-blue-600 text-white"
          title="New Secret Number"
        >
          <RotateCcw size={16} />
        </button>
      </form>

      {attempts.length > 0 && (
        <div className="flex flex-wrap justify-center gap-1.5">
          {attempts.map((a, idx) => (
            <span
              key={idx}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-bold ${
                a.dir === "hit"
                  ? "bg-emerald-500 text-white"
                  : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
              }`}
            >
              {a.val} {a.dir === "up" ? "↑" : a.dir === "down" ? "↓" : "✓"}
            </span>
          ))}
        </div>
      )}
    </div>
  )
}

/* ============================================================================
   15. DEVELOPER CODE TYPING WPM
============================================================================ */
const TYPING_PROMPTS = [
  "const router = useRouter(); export default function App() { return <Home />; }",
  "React Native Reanimated enables fluid 60fps gestures on the UI thread cleanly.",
  "Always enforce SSL pinning and short-lived JWT refresh queues in FinTech apps.",
  "export async function generateStaticParams() { return posts.map((p) => ({ slug: p.slug })); }",
  "Never trust client-side payment callbacks without verifying server HMAC webhooks.",
  "Use hardware-backed Keychain and Keystore storage rather than plaintext AsyncStorage.",
]

export function TypingSpeedGame({ onScore }: InteractiveGameProps) {
  const [promptIdx, setPromptIdx] = useState(0)
  const [typed, setTyped] = useState("")
  const [startedAt, setStartedAt] = useState<number | null>(null)
  const [finishedWpm, setFinishedWpm] = useState<number | null>(null)

  const targetText = TYPING_PROMPTS[promptIdx]

  const computeStats = useCallback(
    (text: string) => {
      if (!startedAt || text.length === 0) return { wpm: 0, acc: 100 }
      let correct = 0
      for (let i = 0; i < text.length; i++) {
        if (text[i] === targetText[i]) correct++
      }
      const mins = Math.max(0.01, (Date.now() - startedAt) / 60000)
      const wpm = Math.round(correct / 5 / mins)
      const acc = Math.round((correct / text.length) * 100)
      return { wpm, acc }
    },
    [startedAt, targetText]
  )

  const stats = computeStats(typed)

  const handleChange = (val: string) => {
    if (finishedWpm !== null) return
    if (!startedAt && val.length > 0) setStartedAt(Date.now())
    setTyped(val)
    if (val === targetText) {
      const { wpm } = computeStats(val)
      setFinishedWpm(wpm)
      playGameSfx("win")
      onScore?.(wpm)
    }
  }

  const nextPrompt = () => {
    setPromptIdx((p) => (p + 1) % TYPING_PROMPTS.length)
    setTyped("")
    setStartedAt(null)
    setFinishedWpm(null)
  }

  const progress = Math.min(100, Math.round((typed.length / targetText.length) * 100))

  return (
    <div className="flex flex-col gap-4 max-w-2xl mx-auto">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold">
        <div className="flex gap-2">
          <span className="px-3 py-1.5 rounded-xl bg-purple-50 dark:bg-purple-950/60 text-purple-700 dark:text-purple-300">
            WPM: {finishedWpm ?? stats.wpm}
          </span>
          <span className="px-3 py-1.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300">
            Accuracy: {stats.acc}%
          </span>
          <span className="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200">
            {progress}%
          </span>
        </div>
        <button
          type="button"
          onClick={nextPrompt}
          className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-xl bg-blue-600 text-white"
        >
          <Sparkles size={13} /> Next Prompt
        </button>
      </div>

      <div className="p-4 rounded-2xl bg-slate-900 border border-slate-700 font-mono text-sm leading-relaxed select-none">
        {targetText.split("").map((ch, idx) => {
          const entered = typed[idx]
          const isCaret = idx === typed.length && finishedWpm === null
          const cls =
            entered === undefined
              ? isCaret
                ? "text-white underline decoration-cyan-400 decoration-2 underline-offset-4 bg-cyan-500/20 rounded"
                : "text-slate-400"
              : entered === ch
                ? "text-emerald-400"
                : "text-rose-400 bg-rose-500/25 rounded"
          return (
            <span key={idx} className={cls}>
              {ch}
            </span>
          )
        })}
      </div>

      <textarea
        rows={2}
        value={typed}
        onChange={(e) => handleChange(e.target.value)}
        placeholder="Click here and type the snippet above..."
        className="w-full p-3.5 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 font-mono text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50"
      />

      {finishedWpm !== null && (
        <p className="text-sm font-extrabold text-emerald-600 dark:text-emerald-400">
          Snippet Completed! Speed: {finishedWpm} WPM ({stats.acc}% Accuracy)
        </p>
      )}
    </div>
  )
}
