// Pure TypeScript ISO/IEC 18004 QR Code Generator (Byte Mode, Error Correction Level L, Versions 1-9)
// Zero external dependencies; works 100% offline in the browser for static Next.js exports.

interface VersionSpec {
  version: number
  size: number
  dataCodewordsPerBlock: number
  ecCodewordsPerBlock: number
  blocks: number
  alignCenters: number[]
}

// Verified ECC Level L specifications for Versions 1 through 9
const VERSION_SPECS: VersionSpec[] = [
  { version: 1, size: 21, dataCodewordsPerBlock: 19, ecCodewordsPerBlock: 7, blocks: 1, alignCenters: [] },
  { version: 2, size: 25, dataCodewordsPerBlock: 34, ecCodewordsPerBlock: 10, blocks: 1, alignCenters: [6, 18] },
  { version: 3, size: 29, dataCodewordsPerBlock: 55, ecCodewordsPerBlock: 15, blocks: 1, alignCenters: [6, 22] },
  { version: 4, size: 33, dataCodewordsPerBlock: 80, ecCodewordsPerBlock: 20, blocks: 1, alignCenters: [6, 26] },
  { version: 5, size: 37, dataCodewordsPerBlock: 108, ecCodewordsPerBlock: 26, blocks: 1, alignCenters: [6, 30] },
  { version: 6, size: 41, dataCodewordsPerBlock: 68, ecCodewordsPerBlock: 18, blocks: 2, alignCenters: [6, 34] },
  { version: 7, size: 45, dataCodewordsPerBlock: 78, ecCodewordsPerBlock: 20, blocks: 2, alignCenters: [6, 22, 38] },
  { version: 8, size: 49, dataCodewordsPerBlock: 97, ecCodewordsPerBlock: 24, blocks: 2, alignCenters: [6, 24, 42] },
  { version: 9, size: 53, dataCodewordsPerBlock: 116, ecCodewordsPerBlock: 30, blocks: 2, alignCenters: [6, 26, 46] },
]

// GF(256) log / exp tables with primitive polynomial x^8 + x^4 + x^3 + x^2 + 1 (0x11d)
const GF_EXP = new Uint8Array(512)
const GF_LOG = new Uint8Array(256)
;(function initGalois() {
  let x = 1
  for (let i = 0; i < 255; i += 1) {
    GF_EXP[i] = x
    GF_LOG[x] = i
    x <<= 1
    if (x & 0x100) x ^= 0x11d
  }
  for (let i = 255; i < 512; i += 1) {
    GF_EXP[i] = GF_EXP[i - 255]
  }
})()

function gfMul(a: number, b: number): number {
  if (a === 0 || b === 0) return 0
  return GF_EXP[GF_LOG[a] + GF_LOG[b]]
}

function getGeneratorPoly(ecLen: number): number[] {
  let poly = [1]
  for (let i = 0; i < ecLen; i += 1) {
    const next = new Array<number>(poly.length + 1).fill(0)
    const factor = GF_EXP[i]
    for (let j = 0; j < poly.length; j += 1) {
      next[j] ^= poly[j]
      next[j + 1] ^= gfMul(poly[j], factor)
    }
    poly = next
  }
  return poly
}

function computeReedSolomon(data: number[], ecLen: number): number[] {
  const gen = getGeneratorPoly(ecLen)
  const buf = new Array<number>(data.length + ecLen).fill(0)
  for (let i = 0; i < data.length; i += 1) buf[i] = data[i]

  for (let i = 0; i < data.length; i += 1) {
    const coef = buf[i]
    if (coef !== 0) {
      for (let j = 0; j < gen.length; j += 1) {
        buf[i + j] ^= gfMul(gen[j], coef)
      }
    }
  }
  return buf.slice(data.length)
}

function encodeFormatBits(maskPattern: number): number {
  // ECC Level L indicator = 01 (binary) -> 5-bit data = (01 << 3) | maskPattern
  const data = (0b01 << 3) | maskPattern
  let rem = data << 10
  const poly = 0x537
  for (let bit = 14; bit >= 10; bit -= 1) {
    if ((rem >> bit) & 1) {
      rem ^= poly << (bit - 10)
    }
  }
  return ((data << 10) | rem) ^ 0x5412
}

function encodeVersionBits(version: number): number {
  let rem = version << 12
  const poly = 0x1f25
  for (let bit = 17; bit >= 12; bit -= 1) {
    if ((rem >> bit) & 1) {
      rem ^= poly << (bit - 12)
    }
  }
  return (version << 12) | rem
}

export interface QrMatrixResult {
  size: number
  modules: boolean[][]
  version: number
}

export function generateQrMatrix(text: string): QrMatrixResult {
  const bytes = Array.from(new TextEncoder().encode(text))

  // Select smallest version (1-9) where Byte mode overhead (4-bit mode + 8-bit length = 12 bits -> 2 bytes margin) fits
  let spec = VERSION_SPECS.find((s) => {
    const totalDataBytes = s.dataCodewordsPerBlock * s.blocks
    return bytes.length + 2 <= totalDataBytes
  })

  if (!spec) {
    // Clamp ultra-long text cleanly to Version 9 max capacity (230 bytes)
    spec = VERSION_SPECS[VERSION_SPECS.length - 1]
    bytes.length = spec.dataCodewordsPerBlock * spec.blocks - 2
  }

  const totalDataCodewords = spec.dataCodewordsPerBlock * spec.blocks

  // 1. Build bit stream (Byte mode 0100 + 8-bit char count for v1-v9 + UTF-8 bytes + terminator)
  const bits: number[] = []
  const pushBits = (val: number, len: number) => {
    for (let i = len - 1; i >= 0; i -= 1) {
      bits.push((val >> i) & 1)
    }
  }

  pushBits(0b0100, 4)
  pushBits(bytes.length, 8)
  for (const b of bytes) pushBits(b, 8)

  const maxDataBits = totalDataCodewords * 8
  const terminatorLen = Math.min(4, maxDataBits - bits.length)
  for (let i = 0; i < terminatorLen; i += 1) bits.push(0)
  while (bits.length % 8 !== 0) bits.push(0)

  const dataCodewords: number[] = []
  for (let i = 0; i < bits.length; i += 8) {
    let val = 0
    for (let j = 0; j < 8; j += 1) val = (val << 1) | bits[i + j]
    dataCodewords.push(val)
  }

  let padToggle = true
  while (dataCodewords.length < totalDataCodewords) {
    dataCodewords.push(padToggle ? 0xec : 0x11)
    padToggle = !padToggle
  }

  // 2. Split into RS blocks & interleave
  const dataBlocks: number[][] = []
  const ecBlocks: number[][] = []
  for (let b = 0; b < spec.blocks; b += 1) {
    const slice = dataCodewords.slice(
      b * spec.dataCodewordsPerBlock,
      (b + 1) * spec.dataCodewordsPerBlock
    )
    dataBlocks.push(slice)
    ecBlocks.push(computeReedSolomon(slice, spec.ecCodewordsPerBlock))
  }

  const finalCodewords: number[] = []
  for (let i = 0; i < spec.dataCodewordsPerBlock; i += 1) {
    for (let b = 0; b < spec.blocks; b += 1) {
      finalCodewords.push(dataBlocks[b][i])
    }
  }
  for (let i = 0; i < spec.ecCodewordsPerBlock; i += 1) {
    for (let b = 0; b < spec.blocks; b += 1) {
      finalCodewords.push(ecBlocks[b][i])
    }
  }

  const finalBits: number[] = []
  for (const cw of finalCodewords) {
    for (let i = 7; i >= 0; i -= 1) finalBits.push((cw >> i) & 1)
  }

  // 3. Place function patterns
  const size = spec.size
  const modules: boolean[][] = Array.from({ length: size }, () => Array<boolean>(size).fill(false))
  const isFunc: boolean[][] = Array.from({ length: size }, () => Array<boolean>(size).fill(false))

  const setFunctionModule = (r: number, c: number, dark: boolean) => {
    if (r < 0 || r >= size || c < 0 || c >= size) return
    modules[r][c] = dark
    isFunc[r][c] = true
  }

  const drawFinder = (topR: number, leftC: number) => {
    for (let dr = -1; dr <= 7; dr += 1) {
      for (let dc = -1; dc <= 7; dc += 1) {
        const r = topR + dr
        const c = leftC + dc
        if (r < 0 || r >= size || c < 0 || c >= size) continue
        const inBorder = dr >= 0 && dr <= 6 && dc >= 0 && dc <= 6
        const dist = Math.max(Math.abs(dr - 3), Math.abs(dc - 3))
        const dark = inBorder && (dist === 0 || dist === 1 || dist === 3)
        setFunctionModule(r, c, dark)
      }
    }
  }

  drawFinder(0, 0)
  drawFinder(0, size - 7)
  drawFinder(size - 7, 0)

  // Alignment patterns
  const centers = spec.alignCenters
  for (const rCenter of centers) {
    for (const cCenter of centers) {
      const overlapsFinder =
        (rCenter < 8 && cCenter < 8) ||
        (rCenter < 8 && cCenter >= size - 8) ||
        (rCenter >= size - 8 && cCenter < 8)
      if (overlapsFinder) continue

      for (let dr = -2; dr <= 2; dr += 1) {
        for (let dc = -2; dc <= 2; dc += 1) {
          const dist = Math.max(Math.abs(dr), Math.abs(dc))
          setFunctionModule(rCenter + dr, cCenter + dc, dist === 0 || dist === 2)
        }
      }
    }
  }

  // Timing patterns
  for (let i = 8; i < size - 8; i += 1) {
    setFunctionModule(6, i, i % 2 === 0)
    setFunctionModule(i, 6, i % 2 === 0)
  }

  // Dark module
  setFunctionModule(size - 8, 8, true)

  // Reserve format info cells
  for (let i = 0; i <= 8; i += 1) {
    if (!isFunc[8][i]) setFunctionModule(8, i, false)
    if (!isFunc[i][8]) setFunctionModule(i, 8, false)
  }
  for (let i = 0; i < 8; i += 1) {
    setFunctionModule(8, size - 1 - i, false)
  }
  for (let i = 0; i < 7; i += 1) {
    setFunctionModule(size - 1 - i, 8, false)
  }

  // Version info (v >= 7)
  if (spec.version >= 7) {
    const vBits = encodeVersionBits(spec.version)
    for (let i = 0; i < 18; i += 1) {
      const bit = ((vBits >> i) & 1) === 1
      const a = size - 11 + (i % 3)
      const b = Math.floor(i / 3)
      setFunctionModule(a, b, bit)
      setFunctionModule(b, a, bit)
    }
  }

  // 4. Place data bits in standard zig-zag order
  let bitIdx = 0
  let upward = true
  for (let rightCol = size - 1; rightCol >= 1; rightCol -= 2) {
    if (rightCol === 6) rightCol = 5
    for (let step = 0; step < size; step += 1) {
      const r = upward ? size - 1 - step : step
      for (let dx = 0; dx < 2; dx += 1) {
        const c = rightCol - dx
        if (!isFunc[r][c]) {
          const bit = bitIdx < finalBits.length ? finalBits[bitIdx] === 1 : false
          modules[r][c] = bit
          bitIdx += 1
        }
      }
    }
    upward = !upward
  }

  // 5. Evaluate all 8 mask patterns & choose lowest penalty
  const maskFns: ((r: number, c: number) => boolean)[] = [
    (r, c) => (r + c) % 2 === 0,
    (r) => r % 2 === 0,
    (_r, c) => c % 3 === 0,
    (r, c) => (r + c) % 3 === 0,
    (r, c) => (Math.floor(r / 2) + Math.floor(c / 3)) % 2 === 0,
    (r, c) => ((r * c) % 2) + ((r * c) % 3) === 0,
    (r, c) => (((r * c) % 2) + ((r * c) % 3)) % 2 === 0,
    (r, c) => (((r + c) % 2) + ((r * c) % 3)) % 2 === 0,
  ]

  const applyMaskAndFormat = (grid: boolean[][], maskIndex: number) => {
    const fn = maskFns[maskIndex]
    for (let r = 0; r < size; r += 1) {
      for (let c = 0; c < size; c += 1) {
        if (!isFunc[r][c] && fn(r, c)) {
          grid[r][c] = !grid[r][c]
        }
      }
    }

    const fmt = encodeFormatBits(maskIndex)
    for (let i = 0; i <= 5; i += 1) {
      const b = ((fmt >> i) & 1) === 1
      grid[8][i] = b
      grid[size - 1 - i][8] = b
    }
    grid[8][7] = ((fmt >> 6) & 1) === 1
    grid[size - 7][8] = ((fmt >> 6) & 1) === 1
    grid[8][8] = ((fmt >> 7) & 1) === 1
    grid[8][size - 8] = ((fmt >> 7) & 1) === 1
    grid[7][8] = ((fmt >> 8) & 1) === 1
    grid[8][size - 7] = ((fmt >> 8) & 1) === 1
    for (let i = 9; i < 15; i += 1) {
      const b = ((fmt >> i) & 1) === 1
      grid[14 - i][8] = b
      grid[8][size - 15 + i] = b
    }
  }

  const scorePenalty = (grid: boolean[][]): number => {
    let penalty = 0
    // Adjacent same-color runs
    for (let r = 0; r < size; r += 1) {
      let runLen = 1
      for (let c = 1; c < size; c += 1) {
        if (grid[r][c] === grid[r][c - 1]) {
          runLen += 1
          if (runLen === 5) penalty += 3
          else if (runLen > 5) penalty += 1
        } else {
          runLen = 1
        }
      }
    }
    for (let c = 0; c < size; c += 1) {
      let runLen = 1
      for (let r = 1; r < size; r += 1) {
        if (grid[r][c] === grid[r - 1][c]) {
          runLen += 1
          if (runLen === 5) penalty += 3
          else if (runLen > 5) penalty += 1
        } else {
          runLen = 1
        }
      }
    }
    // 2x2 blocks
    for (let r = 0; r < size - 1; r += 1) {
      for (let c = 0; c < size - 1; c += 1) {
        const val = grid[r][c]
        if (grid[r][c + 1] === val && grid[r + 1][c] === val && grid[r + 1][c + 1] === val) {
          penalty += 3
        }
      }
    }
    return penalty
  }

  let bestMask = 0
  let bestScore = Infinity
  let bestGrid = modules

  for (let m = 0; m < 8; m += 1) {
    const candidate = modules.map((row) => [...row])
    applyMaskAndFormat(candidate, m)
    const p = scorePenalty(candidate)
    if (p < bestScore) {
      bestScore = p
      bestMask = m
      bestGrid = candidate
    }
  }

  void bestMask
  return { size, modules: bestGrid, version: spec.version }
}

export function qrMatrixToSvgString(
  matrix: QrMatrixResult,
  fgColor = "#0f172a",
  bgColor = "#ffffff",
  quietZone = 4
): string {
  const total = matrix.size + quietZone * 2
  const rects: string[] = []
  for (let r = 0; r < matrix.size; r += 1) {
    for (let c = 0; c < matrix.size; c += 1) {
      if (matrix.modules[r][c]) {
        rects.push(`<rect x="${c + quietZone}" y="${r + quietZone}" width="1" height="1" />`)
      }
    }
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${total} ${total}" width="260" height="260" shape-rendering="crispEdges"><rect width="${total}" height="${total}" fill="${bgColor}"/><g fill="${fgColor}">${rects.join("")}</g></svg>`
}
