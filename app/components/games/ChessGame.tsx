"use client"

import React, { useCallback, useEffect, useMemo, useState } from "react"
import { RotateCcw, Sparkles, Undo2 } from "lucide-react"
import type { InteractiveGameProps } from "./BoardGames"
import { playGameSfx } from "./gameSfx"

type PieceColor = "w" | "b"
type PieceType = "p" | "n" | "b" | "r" | "q" | "k"

interface ChessPiece {
  color: PieceColor
  type: PieceType
  moved?: boolean
}

type ChessBoard = (ChessPiece | null)[][]

interface ChessMove {
  fromR: number
  fromC: number
  toR: number
  toC: number
  castle?: "king" | "queen"
}

interface HistorySnapshot {
  board: ChessBoard
  turn: PieceColor
  lastMove: { fromR: number; fromC: number; toR: number; toC: number } | null
  capturedByWhite: PieceType[]
  capturedByBlack: PieceType[]
}

const PIECE_UNICODE: Record<PieceColor, Record<PieceType, string>> = {
  w: { k: "♔", q: "♕", r: "♖", b: "♗", n: "♘", p: "♙" },
  b: { k: "♚", q: "♛", r: "♜", b: "♝", n: "♞", p: "♟" },
}

const PIECE_VALUES: Record<PieceType, number> = {
  p: 100,
  n: 320,
  b: 330,
  r: 500,
  q: 900,
  k: 20000,
}

const CAPTURE_POINTS: Record<PieceType, number> = {
  p: 1,
  n: 3,
  b: 3,
  r: 5,
  q: 9,
  k: 0,
}

const FILES = ["a", "b", "c", "d", "e", "f", "g", "h"]

function createInitialBoard(): ChessBoard {
  const back: PieceType[] = ["r", "n", "b", "q", "k", "b", "n", "r"]
  const board: ChessBoard = Array.from({ length: 8 }, () => Array<ChessPiece | null>(8).fill(null))
  for (let c = 0; c < 8; c += 1) {
    board[0][c] = { color: "b", type: back[c], moved: false }
    board[1][c] = { color: "b", type: "p", moved: false }
    board[6][c] = { color: "w", type: "p", moved: false }
    board[7][c] = { color: "w", type: back[c], moved: false }
  }
  return board
}

function cloneBoard(b: ChessBoard): ChessBoard {
  return b.map((row) => row.map((cell) => (cell ? { ...cell } : null)))
}

function getPseudoMoves(board: ChessBoard, r: number, c: number, includeCastle = true): ChessMove[] {
  const piece = board[r][c]
  if (!piece) return []
  const moves: ChessMove[] = []
  const enemy: PieceColor = piece.color === "w" ? "b" : "w"
  const inBounds = (rr: number, cc: number) => rr >= 0 && rr < 8 && cc >= 0 && cc < 8

  if (piece.type === "p") {
    const dir = piece.color === "w" ? -1 : 1
    const startRow = piece.color === "w" ? 6 : 1
    if (inBounds(r + dir, c) && !board[r + dir][c]) {
      moves.push({ fromR: r, fromC: c, toR: r + dir, toC: c })
      if (r === startRow && !board[r + 2 * dir][c]) {
        moves.push({ fromR: r, fromC: c, toR: r + 2 * dir, toC: c })
      }
    }
    for (const dc of [-1, 1]) {
      const nr = r + dir
      const nc = c + dc
      if (inBounds(nr, nc) && board[nr][nc]?.color === enemy) {
        moves.push({ fromR: r, fromC: c, toR: nr, toC: nc })
      }
    }
  } else if (piece.type === "n") {
    const jumps = [[-2, -1], [-2, 1], [-1, -2], [-1, 2], [1, -2], [1, 2], [2, -1], [2, 1]]
    for (const [dr, dc] of jumps) {
      const nr = r + dr
      const nc = c + dc
      if (inBounds(nr, nc) && board[nr][nc]?.color !== piece.color) {
        moves.push({ fromR: r, fromC: c, toR: nr, toC: nc })
      }
    }
  } else if (piece.type === "b" || piece.type === "r" || piece.type === "q") {
    const dirs: [number, number][] = []
    if (piece.type === "b" || piece.type === "q") dirs.push([-1, -1], [-1, 1], [1, -1], [1, 1])
    if (piece.type === "r" || piece.type === "q") dirs.push([-1, 0], [1, 0], [0, -1], [0, 1])
    for (const [dr, dc] of dirs) {
      let nr = r + dr
      let nc = c + dc
      while (inBounds(nr, nc)) {
        const target = board[nr][nc]
        if (!target) {
          moves.push({ fromR: r, fromC: c, toR: nr, toC: nc })
        } else {
          if (target.color === enemy) moves.push({ fromR: r, fromC: c, toR: nr, toC: nc })
          break
        }
        nr += dr
        nc += dc
      }
    }
  } else if (piece.type === "k") {
    for (let dr = -1; dr <= 1; dr += 1) {
      for (let dc = -1; dc <= 1; dc += 1) {
        if (dr === 0 && dc === 0) continue
        const nr = r + dr
        const nc = c + dc
        if (inBounds(nr, nc) && board[nr][nc]?.color !== piece.color) {
          moves.push({ fromR: r, fromC: c, toR: nr, toC: nc })
        }
      }
    }
    if (includeCastle && !piece.moved) {
      const row = piece.color === "w" ? 7 : 0
      if (r === row && c === 4) {
        const kRook = board[row][7]
        if (kRook?.type === "r" && kRook.color === piece.color && !kRook.moved && !board[row][5] && !board[row][6]) {
          moves.push({ fromR: row, fromC: 4, toR: row, toC: 6, castle: "king" })
        }
        const qRook = board[row][0]
        if (
          qRook?.type === "r" &&
          qRook.color === piece.color &&
          !qRook.moved &&
          !board[row][1] &&
          !board[row][2] &&
          !board[row][3]
        ) {
          moves.push({ fromR: row, fromC: 4, toR: row, toC: 2, castle: "queen" })
        }
      }
    }
  }
  return moves
}

function findKing(board: ChessBoard, color: PieceColor): [number, number] | null {
  for (let r = 0; r < 8; r += 1) {
    for (let c = 0; c < 8; c += 1) {
      if (board[r][c]?.color === color && board[r][c]?.type === "k") return [r, c]
    }
  }
  return null
}

function isKingInCheck(board: ChessBoard, color: PieceColor): boolean {
  const king = findKing(board, color)
  if (!king) return true
  const [kr, kc] = king
  const enemy: PieceColor = color === "w" ? "b" : "w"
  for (let r = 0; r < 8; r += 1) {
    for (let c = 0; c < 8; c += 1) {
      if (board[r][c]?.color === enemy) {
        const attacks = getPseudoMoves(board, r, c, false)
        if (attacks.some((m) => m.toR === kr && m.toC === kc)) return true
      }
    }
  }
  return false
}

function applyMove(board: ChessBoard, move: ChessMove): ChessBoard {
  const next = cloneBoard(board)
  const piece = next[move.fromR][move.fromC]
  if (!piece) return next
  next[move.fromR][move.fromC] = null
  const promoted: ChessPiece =
    piece.type === "p" && (move.toR === 0 || move.toR === 7)
      ? { color: piece.color, type: "q", moved: true }
      : { ...piece, moved: true }
  next[move.toR][move.toC] = promoted

  if (move.castle === "king") {
    const rook = next[move.fromR][7]
    next[move.fromR][7] = null
    if (rook) next[move.fromR][5] = { ...rook, moved: true }
  } else if (move.castle === "queen") {
    const rook = next[move.fromR][0]
    next[move.fromR][0] = null
    if (rook) next[move.fromR][3] = { ...rook, moved: true }
  }
  return next
}

function getAllLegalMoves(board: ChessBoard, color: PieceColor): ChessMove[] {
  const legal: ChessMove[] = []
  for (let r = 0; r < 8; r += 1) {
    for (let c = 0; c < 8; c += 1) {
      if (board[r][c]?.color === color) {
        const pseudo = getPseudoMoves(board, r, c, true)
        for (const m of pseudo) {
          if (m.castle) {
            if (isKingInCheck(board, color)) continue
            const passCol = m.castle === "king" ? 5 : 3
            const midBoard = applyMove(board, { fromR: m.fromR, fromC: m.fromC, toR: m.fromR, toC: passCol })
            if (isKingInCheck(midBoard, color)) continue
          }
          const after = applyMove(board, m)
          if (!isKingInCheck(after, color)) legal.push(m)
        }
      }
    }
  }
  return legal
}

function evaluateBoard(board: ChessBoard): number {
  let score = 0
  for (let r = 0; r < 8; r += 1) {
    for (let c = 0; c < 8; c += 1) {
      const p = board[r][c]
      if (!p) continue
      const centerBonus = (3.5 - Math.abs(3.5 - r)) * 4 + (3.5 - Math.abs(3.5 - c)) * 4
      const val = PIECE_VALUES[p.type] + centerBonus
      score += p.color === "b" ? val : -val
    }
  }
  return score
}

function pickBestBlackMove(board: ChessBoard): ChessMove | null {
  const moves = getAllLegalMoves(board, "b")
  if (moves.length === 0) return null
  let bestMove = moves[0]
  let bestScore = -Infinity

  for (const m of moves) {
    const afterBlack = applyMove(board, m)
    const whiteReplies = getAllLegalMoves(afterBlack, "w")
    if (whiteReplies.length === 0) {
      return isKingInCheck(afterBlack, "w") ? m : bestMove
    }
    let worstForBlack = Infinity
    for (const wm of whiteReplies.slice(0, 26)) {
      const afterWhite = applyMove(afterBlack, wm)
      const val = evaluateBoard(afterWhite)
      if (val < worstForBlack) worstForBlack = val
    }
    const jitter = Math.random() * 6
    if (worstForBlack + jitter > bestScore) {
      bestScore = worstForBlack + jitter
      bestMove = m
    }
  }
  return bestMove
}

export function ChessMasterGame({ onScore }: InteractiveGameProps) {
  const [mode, setMode] = useState<"ai" | "2p">("ai")
  const [board, setBoard] = useState<ChessBoard>(() => createInitialBoard())
  const [turn, setTurn] = useState<PieceColor>("w")
  const [selected, setSelected] = useState<[number, number] | null>(null)
  const [lastMove, setLastMove] = useState<{ fromR: number; fromC: number; toR: number; toC: number } | null>(null)
  const [capturedByWhite, setCapturedByWhite] = useState<PieceType[]>([])
  const [capturedByBlack, setCapturedByBlack] = useState<PieceType[]>([])
  const [history, setHistory] = useState<HistorySnapshot[]>([])
  const [statusMsg, setStatusMsg] = useState("White to move")
  const [gameResult, setGameResult] = useState<string | null>(null)

  const legalMoves = useMemo(() => getAllLegalMoves(board, turn), [board, turn])
  const checkedKingPos = useMemo(() => {
    if (!isKingInCheck(board, turn)) return null
    return findKing(board, turn)
  }, [board, turn])

  const selectedMoves = useMemo(() => {
    if (!selected) return []
    return legalMoves.filter((m) => m.fromR === selected[0] && m.fromC === selected[1])
  }, [legalMoves, selected])

  const materialBalance = useMemo(() => {
    const wPts = capturedByWhite.reduce((sum, p) => sum + CAPTURE_POINTS[p], 0)
    const bPts = capturedByBlack.reduce((sum, p) => sum + CAPTURE_POINTS[p], 0)
    return wPts - bPts
  }, [capturedByWhite, capturedByBlack])

  const commitMove = useCallback(
    (move: ChessMove, currentBoard: ChessBoard, currentTurn: PieceColor) => {
      const capturedPiece = currentBoard[move.toR][move.toC]
      const snap: HistorySnapshot = {
        board: cloneBoard(currentBoard),
        turn: currentTurn,
        lastMove,
        capturedByWhite: [...capturedByWhite],
        capturedByBlack: [...capturedByBlack],
      }
      setHistory((prev) => [...prev, snap])

      if (capturedPiece) {
        if (currentTurn === "w") {
          setCapturedByWhite((prev) => [...prev, capturedPiece.type])
        } else {
          setCapturedByBlack((prev) => [...prev, capturedPiece.type])
        }
        playGameSfx("capture")
      } else {
        playGameSfx("click")
      }

      const nextBoard = applyMove(currentBoard, move)
      const nextTurn: PieceColor = currentTurn === "w" ? "b" : "w"
      const nextLegal = getAllLegalMoves(nextBoard, nextTurn)
      const inCheck = isKingInCheck(nextBoard, nextTurn)

      setBoard(nextBoard)
      setLastMove({ fromR: move.fromR, fromC: move.fromC, toR: move.toR, toC: move.toC })
      setSelected(null)
      setTurn(nextTurn)

      if (nextLegal.length === 0) {
        if (inCheck) {
          const winText = currentTurn === "w" ? "Checkmate! White Wins!" : "Checkmate! Black Wins!"
          setGameResult(winText)
          setStatusMsg(winText)
          playGameSfx("win")
          onScore?.(currentTurn === "w" ? 650 : 120)
        } else {
          setGameResult("Stalemate Draw!")
          setStatusMsg("Stalemate Draw!")
          onScore?.(200)
        }
      } else {
        setStatusMsg(
          inCheck
            ? `${nextTurn === "w" ? "White" : "Black"} is in Check!`
            : `${nextTurn === "w" ? "White" : "Black"} to move`
        )
      }
    },
    [capturedByWhite, capturedByBlack, lastMove, onScore]
  )

  useEffect(() => {
    if (mode !== "ai" || turn !== "b" || gameResult) return
    const timer = setTimeout(() => {
      const aiMove = pickBestBlackMove(board)
      if (aiMove) commitMove(aiMove, board, "b")
    }, 360)
    return () => clearTimeout(timer)
  }, [mode, turn, board, gameResult, commitMove])

  const handleUndo = () => {
    if (history.length === 0) return
    const stepsBack = mode === "ai" && turn === "w" && history.length >= 2 ? 2 : 1
    const targetIdx = history.length - stepsBack
    const target = history[targetIdx]
    setBoard(cloneBoard(target.board))
    setTurn(target.turn)
    setLastMove(target.lastMove)
    setCapturedByWhite(target.capturedByWhite)
    setCapturedByBlack(target.capturedByBlack)
    setHistory((prev) => prev.slice(0, targetIdx))
    setSelected(null)
    setGameResult(null)
    setStatusMsg(`${target.turn === "w" ? "White" : "Black"} to move`)
    playGameSfx("click")
  }

  const reset = (nextMode: "ai" | "2p" = mode) => {
    setMode(nextMode)
    setBoard(createInitialBoard())
    setTurn("w")
    setSelected(null)
    setLastMove(null)
    setCapturedByWhite([])
    setCapturedByBlack([])
    setHistory([])
    setGameResult(null)
    setStatusMsg("White to move")
  }

  const handleCellClick = (r: number, c: number) => {
    if (gameResult) return
    if (mode === "ai" && turn === "b") return

    const matchingMove = selectedMoves.find((m) => m.toR === r && m.toC === c)
    if (matchingMove) {
      commitMove(matchingMove, board, turn)
      return
    }

    const clickedPiece = board[r][c]
    if (clickedPiece && clickedPiece.color === turn) {
      setSelected([r, c])
      playGameSfx("click")
    } else {
      setSelected(null)
    }
  }

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="flex flex-wrap items-center justify-center gap-2 text-xs font-bold">
        <button
          type="button"
          onClick={() => reset("ai")}
          className={`px-3 py-1.5 rounded-xl border ${
            mode === "ai"
              ? "bg-blue-600 text-white border-blue-500 shadow"
              : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700"
          }`}
        >
          Vs Smart AI
        </button>
        <button
          type="button"
          onClick={() => reset("2p")}
          className={`px-3 py-1.5 rounded-xl border ${
            mode === "2p"
              ? "bg-blue-600 text-white border-blue-500 shadow"
              : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700"
          }`}
        >
          2 Players
        </button>
        <button
          type="button"
          onClick={handleUndo}
          disabled={history.length === 0 || (mode === "ai" && turn === "b")}
          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 disabled:opacity-40"
        >
          <Undo2 size={13} /> Undo
        </button>
        <button
          type="button"
          onClick={() => reset(mode)}
          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700"
        >
          <RotateCcw size={13} /> New Match
        </button>
      </div>

      {/* Status + Captured Material Bar */}
      <div className="w-full max-w-[400px] flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs">
        <div className="flex items-center gap-1.5 min-w-0">
          <span className="font-bold text-slate-500 dark:text-slate-400">Captured:</span>
          <span className="truncate text-sm">
            {capturedByWhite.map((p, idx) => (
              <span key={idx}>{PIECE_UNICODE.b[p]}</span>
            ))}
          </span>
          {materialBalance > 0 && (
            <span className="text-emerald-600 dark:text-emerald-400 font-extrabold">
              +{materialBalance}
            </span>
          )}
        </div>
        <span className={`font-extrabold ${checkedKingPos ? "text-rose-500" : "text-blue-600 dark:text-cyan-400"}`}>
          {statusMsg}
        </span>
      </div>

      {/* 8x8 Chessboard with Coordinates */}
      <div className="w-full max-w-[400px] rounded-2xl overflow-hidden border-2 border-slate-500 dark:border-slate-600 shadow-2xl select-none">
        <div className="grid grid-cols-8 aspect-square">
          {board.map((row, r) =>
            row.map((piece, c) => {
              const isLightSquare = (r + c) % 2 === 0
              const isSelected = selected?.[0] === r && selected?.[1] === c
              const isLast =
                lastMove &&
                ((lastMove.fromR === r && lastMove.fromC === c) ||
                  (lastMove.toR === r && lastMove.toC === c))
              const isCheckedKing =
                checkedKingPos?.[0] === r && checkedKingPos?.[1] === c
              const isTarget = selectedMoves.some((m) => m.toR === r && m.toC === c)

              return (
                <button
                  key={`${r}-${c}`}
                  type="button"
                  onClick={() => handleCellClick(r, c)}
                  className={`relative aspect-square flex items-center justify-center text-2xl sm:text-3xl transition-colors ${
                    isCheckedKing
                      ? "bg-rose-500/80"
                      : isSelected
                        ? "bg-amber-300 dark:bg-amber-500/80"
                        : isLast
                          ? isLightSquare
                            ? "bg-cyan-100 dark:bg-cyan-900/50"
                            : "bg-cyan-700/60 dark:bg-cyan-800/70"
                          : isLightSquare
                            ? "bg-slate-100 dark:bg-slate-300"
                            : "bg-slate-500 dark:bg-slate-700"
                  }`}
                >
                  {c === 0 && (
                    <span className="absolute top-0.5 left-1 text-[9px] font-bold opacity-55 leading-none pointer-events-none">
                      {8 - r}
                    </span>
                  )}
                  {r === 7 && (
                    <span className="absolute bottom-0.5 right-1 text-[9px] font-bold opacity-55 leading-none pointer-events-none">
                      {FILES[c]}
                    </span>
                  )}

                  {isTarget && !piece && (
                    <span className="w-3 h-3 rounded-full bg-emerald-500/85 shadow" />
                  )}
                  {isTarget && piece && (
                    <span className="absolute inset-0.5 rounded-lg border-2 border-rose-500 pointer-events-none" />
                  )}
                  {piece && (
                    <span
                      className={`leading-none drop-shadow ${
                        piece.color === "w"
                          ? "text-white [text-shadow:_0_1px_2px_rgb(15_23_42)]"
                          : "text-slate-950"
                      }`}
                    >
                      {PIECE_UNICODE[piece.color][piece.type]}
                    </span>
                  )}
                </button>
              )
            })
          )}
        </div>
      </div>

      {/* Black Captured Row */}
      {capturedByBlack.length > 0 && (
        <div className="w-full max-w-[400px] flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs">
          <span className="font-bold text-slate-500 dark:text-slate-400">Black Captured:</span>
          <span className="text-sm">
            {capturedByBlack.map((p, idx) => (
              <span key={idx} className="text-slate-700 dark:text-white">
                {PIECE_UNICODE.w[p]}
              </span>
            ))}
          </span>
          {materialBalance < 0 && (
            <span className="text-rose-500 font-extrabold ml-auto">
              +{Math.abs(materialBalance)}
            </span>
          )}
        </div>
      )}

      {gameResult && (
        <div className="px-4 py-2 rounded-2xl bg-emerald-500/15 border border-emerald-500/40 text-emerald-700 dark:text-emerald-300 text-sm font-extrabold flex items-center gap-2">
          <Sparkles size={16} />
          <span>{gameResult}</span>
        </div>
      )}
    </div>
  )
}
