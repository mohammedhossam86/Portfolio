"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import {
  TomAndJerryGame,
  GameLevel,
  GameState,
  PathfindingAlgorithm,
  manhattanDistance,
  findPath,
} from "./tomJerryEngine";
import {
  RefreshCw,
  Eye,
  EyeOff,
  Trophy,
  ArrowUp,
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  Bot,
  Cpu,
  Network,
  Timer,
  X,
} from "lucide-react";

const ALGORITHM_LABELS: Record<PathfindingAlgorithm, string> = {
  astar: "A* Search",
  dijkstra: "Dijkstra",
  bfs: "BFS",
};

const BENCHMARK_ORDER: PathfindingAlgorithm[] = ["astar", "dijkstra", "bfs"];

interface AlgoBenchmark {
  algorithm: PathfindingAlgorithm;
  label: string;
  nodesVisited: number;
  pathSteps: number;
  timeMs: number;
}

export default function VisualGameCanvas() {
  const [level, setLevel] = useState<GameLevel>(0);
  const [algorithm, setAlgorithm] = useState<PathfindingAlgorithm>("astar");
  const [showPathTrail, setShowPathTrail] = useState(true);

  const [game, setGame] = useState<TomAndJerryGame>(
    () => new TomAndJerryGame(0, false, "astar")
  );
  const gameRef = useRef<TomAndJerryGame | null>(null);
  useEffect(() => {
    gameRef.current = game;
  }, [game]);

  const [gameState, setGameState] = useState<GameState>(() => game.getState());
  const [benchmarks, setBenchmarks] = useState<AlgoBenchmark[] | null>(null);

  const resetGame = useCallback(
    (lvl: GameLevel, algo: PathfindingAlgorithm = algorithm) => {
      const g = new TomAndJerryGame(lvl, true, algo);
      gameRef.current = g;
      setGame(g);
      setLevel(lvl);
      setAlgorithm(algo);
      setGameState(g.getState());
      setBenchmarks(null);
    },
    [algorithm]
  );

  const runBenchmarks = useCallback(() => {
    const g = gameRef.current;
    if (!g) return;
    const { ratPos, exitPos, height, width, obstacles, catPos } = g.getState();

    const catKey = `${catPos[0]},${catPos[1]}`;
    const activeObstacles = [
      ...obstacles.filter((o) => `${o[0]},${o[1]}` !== catKey),
      catPos,
    ];

    const results: AlgoBenchmark[] = BENCHMARK_ORDER.map((algo) => {
      const t0 = performance.now();
      const result = findPath(ratPos, exitPos, height, width, activeObstacles, algo);
      const t1 = performance.now();
      return {
        algorithm: algo,
        label: ALGORITHM_LABELS[algo],
        nodesVisited: result.nodesExplored,
        pathSteps: result.path.length,
        timeMs: Math.max(0.01, Math.round((t1 - t0) * 100) / 100),
      };
    });

    setBenchmarks(results);
  }, []);

  const handleAlgorithmChange = (algo: PathfindingAlgorithm) => {
    setAlgorithm(algo);
    if (gameRef.current) {
      gameRef.current.setAlgorithm(algo);
      setGameState(gameRef.current.getState());
    }
  };

  const move = useCallback((dir: "up" | "down" | "left" | "right") => {
    if (!gameRef.current) return;
    const { state } = gameRef.current.moveRat(dir);
    setGameState({ ...state });
  }, []);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement;
      if (
        target?.tagName === "INPUT" ||
        target?.tagName === "TEXTAREA" ||
        target?.isContentEditable
      ) {
        return;
      }

      const isInsideArcade =
        target?.closest("#arcade") !== null ||
        document.getElementById("arcade")?.matches(":hover") ||
        document.activeElement?.closest("#arcade") !== null;

      if (!isInsideArcade) return;

      const k = e.key.toLowerCase();
      const isMoveKey = [
        "arrowup",
        "arrowdown",
        "arrowleft",
        "arrowright",
        "w",
        "a",
        "s",
        "d",
      ].includes(k);

      if (isMoveKey) {
        e.preventDefault();
        e.stopPropagation();
        e.stopImmediatePropagation();
      }

      if (k === "arrowup" || k === "w") move("up");
      else if (k === "arrowdown" || k === "s") move("down");
      else if (k === "arrowleft" || k === "a") move("left");
      else if (k === "arrowright" || k === "d") move("right");
      else if (k === "r") resetGame(level, algorithm);
    };

    window.addEventListener("keydown", handleKey, { capture: true });
    return () => window.removeEventListener("keydown", handleKey, { capture: true });
  }, [algorithm, level, move, resetGame]);

  const {
    grid,
    catPos,
    ratPos,
    exitPos,
    lastTomPath,
    status,
    moves,
    nodesExplored,
  } = gameState;

  const pathSet = new Set(lastTomPath.map(([i, j]) => `${i},${j}`));

  return (
    <div className="surface-card flex flex-col items-center justify-between font-mono w-full overflow-hidden">
      {/* Top Window Bar */}
      <div className="w-full flex flex-col md:flex-row items-center justify-between gap-4 px-5 py-3 border-b border-[var(--color-border)] bg-[var(--color-bg-tertiary)] select-none">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <div className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
            <div className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
            <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
          </div>
          <div>
            <h3 className="text-xs sm:text-sm font-bold text-[var(--color-text-primary)]">
              Tom &amp; Jerry 2D Grid
            </h3>
            <span className="text-[11px] font-mono text-[var(--color-text-muted)]">
              Moves: <strong className="text-[var(--color-text-primary)]">{moves}</strong> | Dist to Exit:{" "}
              <strong className="text-[var(--color-accent)] font-bold">
                {manhattanDistance(ratPos, exitPos)} steps
              </strong>
            </span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center rounded-lg bg-[var(--color-bg-secondary)] border border-[var(--color-border)] p-0.5 text-xs">
            <button
              type="button"
              onClick={() => resetGame(0, algorithm)}
              className={`px-2.5 py-1 rounded-md transition-colors ${
                level === 0
                  ? "bg-emerald-700 text-white font-semibold"
                  : "text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]"
              }`}
            >
              Easy
            </button>
            <button
              type="button"
              onClick={() => resetGame(1, algorithm)}
              className={`px-2.5 py-1 rounded-md transition-colors ${
                level === 1
                  ? "bg-amber-700 text-white font-semibold"
                  : "text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]"
              }`}
            >
              Med
            </button>
            <button
              type="button"
              onClick={() => resetGame(2, algorithm)}
              className={`px-2.5 py-1 rounded-md transition-colors ${
                level === 2
                  ? "bg-rose-700 text-white font-semibold"
                  : "text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]"
              }`}
            >
              Hard
            </button>
          </div>

          <button
            type="button"
            onClick={() => setShowPathTrail((p) => !p)}
            aria-label={showPathTrail ? "Hide Tom path trail" : "Show Tom path trail"}
            title="Toggle Path Trail"
            className={`p-1.5 rounded-lg border transition-colors flex items-center justify-center ${
              showPathTrail
                ? "bg-[var(--color-accent-solid)] text-white border-[var(--color-accent-solid)]"
                : "border-[var(--color-border)] bg-[var(--color-bg-secondary)] text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]"
            }`}
          >
            {showPathTrail ? (
              <Eye size={14} aria-hidden="true" />
            ) : (
              <EyeOff size={14} aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={() => resetGame(level, algorithm)}
            aria-label="Restart game"
            title="Restart Game (R)"
            className="p-1.5 rounded-lg border border-[var(--color-border)] hover:border-[var(--color-border-hover)] text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition-colors bg-[var(--color-bg-secondary)] flex items-center justify-center"
          >
            <RefreshCw size={14} aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Algorithm Switcher */}
      <div className="w-full px-5 py-2.5 bg-[var(--color-bg-secondary)] border-b border-[var(--color-border)] flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-2">
          <span className="text-[var(--color-text-muted)] hidden sm:inline">Algorithm:</span>
          <div className="flex items-center gap-1 rounded-lg bg-[var(--color-bg-tertiary)] border border-[var(--color-border)] p-0.5 text-[11px]">
            <button
              type="button"
              onClick={() => handleAlgorithmChange("astar")}
              className={`flex items-center gap-1 px-2.5 py-1 rounded-md transition-colors ${
                algorithm === "astar"
                  ? "bg-[var(--color-accent-solid)] text-white font-semibold"
                  : "text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]"
              }`}
            >
              <Bot size={12} aria-hidden="true" />
              <span>A* Search</span>
            </button>
            <button
              type="button"
              onClick={() => handleAlgorithmChange("dijkstra")}
              className={`flex items-center gap-1 px-2.5 py-1 rounded-md transition-colors ${
                algorithm === "dijkstra"
                  ? "bg-[var(--color-accent-solid)] text-white font-semibold"
                  : "text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]"
              }`}
            >
              <Cpu size={12} aria-hidden="true" />
              <span>Dijkstra</span>
            </button>
            <button
              type="button"
              onClick={() => handleAlgorithmChange("bfs")}
              className={`flex items-center gap-1 px-2.5 py-1 rounded-md transition-colors ${
                algorithm === "bfs"
                  ? "bg-[var(--color-accent-solid)] text-white font-semibold"
                  : "text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]"
              }`}
            >
              <Network size={12} aria-hidden="true" />
              <span>BFS</span>
            </button>
          </div>
        </div>

        <div className="flex items-center gap-3 text-[var(--color-text-secondary)] text-[11px]">
          <span>
            Nodes Evaluated:{" "}
            <strong className="text-[var(--color-accent)] font-bold">{nodesExplored}</strong>
          </span>
          <span aria-hidden="true">•</span>
          <span>
            Tom&apos;s Route:{" "}
            <strong className="text-rose-600 dark:text-rose-400 font-bold">
              {lastTomPath.length} steps
            </strong>
          </span>
          <button
            type="button"
            onClick={runBenchmarks}
            aria-label="Benchmark all algorithms on the current grid state"
            title="Run A*, Dijkstra & BFS on the current grid"
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border border-[var(--color-border)] bg-[var(--color-bg-secondary)] text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] hover:border-[var(--color-border-hover)] transition-colors font-semibold cursor-pointer"
          >
            <Timer size={12} aria-hidden="true" />
            <span>Benchmark All</span>
          </button>
        </div>
      </div>

      {/* Win / Loss Banners */}
      {status === "won" && (
        <div className="w-full px-5 py-3 bg-emerald-500/15 border-b border-emerald-500/30 text-emerald-800 dark:text-emerald-300 flex items-center justify-between text-xs sm:text-sm font-semibold">
          <span className="flex items-center gap-2">
            <Trophy size={16} aria-hidden="true" />
            Jerry escaped in {moves} moves against {algorithm.toUpperCase()}!
          </span>
          <button
            type="button"
            onClick={() => resetGame(level, algorithm)}
            className="px-3 py-1 rounded-md bg-emerald-700 text-white font-bold text-xs"
          >
            Play Again
          </button>
        </div>
      )}

      {status === "lost" && (
        <div className="w-full px-5 py-3 bg-rose-500/15 border-b border-rose-500/30 text-rose-800 dark:text-rose-300 flex items-center justify-between text-xs sm:text-sm font-semibold">
          <span>Caught! Tom used {algorithm.toUpperCase()} to intercept Jerry.</span>
          <button
            type="button"
            onClick={() => resetGame(level, algorithm)}
            className="px-3 py-1 rounded-md bg-rose-700 text-white font-bold text-xs"
          >
            Try Again
          </button>
        </div>
      )}

      {/* Grid Board */}
      <div
        role="region"
        aria-label="Pathfinding grid board"
        tabIndex={0}
        className="w-full flex-1 p-3 max-[400px]:p-2 sm:p-6 bg-[var(--color-bg-primary)] flex flex-col items-center justify-center select-none overflow-x-auto min-h-[280px] touch-pan-y focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]"
      >
        <div className="inline-block border border-[var(--color-border)] rounded-xl p-2.5 max-[400px]:p-2 sm:p-4 bg-[var(--color-bg-secondary)]">
          <div className="flex flex-col gap-1 sm:gap-2">
            {grid.map((row, r) => (
              <div key={r} className="flex gap-1 sm:gap-2 justify-center">
                {row.map((cell, c) => {
                  const isJerry = r === ratPos[0] && c === ratPos[1];
                  const isTom = r === catPos[0] && c === catPos[1];
                  const isExit = r === exitPos[0] && c === exitPos[1];
                  const isWall = cell === "#";
                  const isPath = showPathTrail && pathSet.has(`${r},${c}`);

                  return (
                    <div
                      key={`${r}-${c}`}
                      className={`w-8 h-8 max-[400px]:w-7 max-[400px]:h-7 sm:w-10 sm:h-10 rounded-lg flex items-center justify-center text-sm max-[400px]:text-xs sm:text-base font-bold transition-transform duration-150 ${
                        isJerry
                          ? "bg-emerald-500/15 border-2 border-emerald-500 text-emerald-700 dark:text-emerald-300 scale-105 z-10"
                          : isTom
                          ? "bg-rose-500/15 border-2 border-rose-500 text-rose-700 dark:text-rose-300 scale-105 z-10"
                          : isExit
                          ? "bg-sky-500/15 border-2 border-sky-500 text-sky-700 dark:text-sky-300"
                          : isWall
                          ? "bg-stone-200 dark:bg-zinc-800 border border-stone-300 dark:border-zinc-700 text-stone-700 dark:text-zinc-300"
                          : isPath
                          ? "bg-sky-500/15 border border-sky-500/50 text-sky-700 dark:text-sky-300"
                          : "bg-[var(--color-bg-tertiary)] border border-[var(--color-border)] text-[var(--color-text-muted)]"
                      }`}
                    >
                      {isJerry && (status === "won" ? "🎉" : "🐭")}
                      {isTom && (status === "lost" ? "💥" : "🐱")}
                      {isExit && !isJerry && "🚪"}
                      {isWall && "🧱"}
                      {isPath && !isJerry && !isTom && !isExit && (
                        <span className="w-2 h-2 rounded-full bg-sky-500" />
                      )}
                      {!isJerry && !isTom && !isExit && !isWall && !isPath && "·"}
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>

        <p className="mt-4 text-xs text-[var(--color-text-muted)] text-center max-w-md">
          Move Jerry to the Exit before Tom intercepts him. Tom recomputes routes each turn using {ALGORITHM_LABELS[algorithm]}.
        </p>
      </div>

      {/* Benchmark Comparison Table */}
      {benchmarks && (
        <div className="w-full border-t border-[var(--color-border)] bg-[var(--color-bg-secondary)] px-4 sm:px-5 py-3 overflow-x-auto">
          <div className="flex items-center justify-between gap-3 min-w-[420px] max-w-full">
            <span className="text-[11px] font-mono font-semibold text-[var(--color-text-secondary)]">
              benchmark: current grid state
            </span>
            <button
              type="button"
              onClick={() => setBenchmarks(null)}
              aria-label="Clear benchmark results"
              className="p-1 rounded-md border border-[var(--color-border)] text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)] hover:border-[var(--color-border-hover)] transition-colors cursor-pointer"
            >
              <X size={12} aria-hidden="true" />
            </button>
          </div>
          <table className="w-full mt-2 text-left min-w-[420px]">
            <caption className="sr-only">
              Pathfinding algorithm benchmark: nodes visited, path steps, and execution time
            </caption>
            <thead>
              <tr className="text-[11px] font-mono uppercase tracking-wider text-[var(--color-text-muted)]">
                <th scope="col" className="py-1 pr-4 font-semibold">Algorithm</th>
                <th scope="col" className="py-1 pr-4 font-semibold text-right">Nodes Visited</th>
                <th scope="col" className="py-1 pr-4 font-semibold text-right">Path Steps</th>
                <th scope="col" className="py-1 font-semibold text-right">Time (ms)</th>
              </tr>
            </thead>
            <tbody className="font-mono text-[11px] tabular-nums text-[var(--color-text-secondary)]">
              {(() => {
                const bestNodes = Math.min(...benchmarks.map((b) => b.nodesVisited));
                return benchmarks.map((b) => {
                  const isBest = b.nodesVisited === bestNodes;
                  return (
                    <tr
                      key={b.algorithm}
                      className={`border-t border-[var(--color-border)] ${
                        isBest
                          ? "bg-emerald-500/10 text-emerald-800 dark:text-emerald-300"
                          : ""
                      }`}
                    >
                      <td className="py-1.5 pr-4 font-semibold">
                        <span className="inline-flex items-center gap-1.5">
                          {b.label}
                          {isBest && (
                            <span className="px-1 py-px rounded bg-emerald-700 text-white dark:bg-emerald-400 dark:text-zinc-950 text-[11px] font-bold">
                              MOST EFFICIENT
                            </span>
                          )}
                        </span>
                      </td>
                      <td className="py-1.5 pr-4 text-right">{b.nodesVisited}</td>
                      <td className="py-1.5 pr-4 text-right">{b.pathSteps}</td>
                      <td className="py-1.5 text-right">{b.timeMs.toFixed(2)}</td>
                    </tr>
                  );
                });
              })()}
            </tbody>
          </table>
        </div>
      )}

      {/* Controls & Touch D-Pad */}
      <div className="w-full border-t border-[var(--color-border)] bg-[var(--color-bg-tertiary)] p-4 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2 text-xs text-[var(--color-text-secondary)]">
          <Bot size={14} aria-hidden="true" className="text-[var(--color-accent)]" />
          <span>
            Controls: <kbd className="px-1.5 py-0.5 rounded bg-[var(--color-bg-secondary)] border border-[var(--color-border)] text-[var(--color-text-primary)] text-[11px]">W A S D</kbd> /{" "}
            <kbd className="px-1.5 py-0.5 rounded bg-[var(--color-bg-secondary)] border border-[var(--color-border)] text-[var(--color-text-primary)] text-[11px]">Arrows</kbd> / Touch D-Pad
          </span>
        </div>

        <div className="inline-grid grid-cols-3 gap-1.5">
          <div />
          <button
            type="button"
            onClick={() => move("up")}
            aria-label="Move Jerry up"
            className="w-11 h-11 rounded-lg bg-[var(--color-bg-secondary)] hover:border-[var(--color-border-hover)] text-[var(--color-text-primary)] flex items-center justify-center border border-[var(--color-border)]"
          >
            <ArrowUp size={15} aria-hidden="true" />
          </button>
          <div />
          <button
            type="button"
            onClick={() => move("left")}
            aria-label="Move Jerry left"
            className="w-11 h-11 rounded-lg bg-[var(--color-bg-secondary)] hover:border-[var(--color-border-hover)] text-[var(--color-text-primary)] flex items-center justify-center border border-[var(--color-border)]"
          >
            <ArrowLeft size={15} aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => move("down")}
            aria-label="Move Jerry down"
            className="w-11 h-11 rounded-lg bg-[var(--color-bg-secondary)] hover:border-[var(--color-border-hover)] text-[var(--color-text-primary)] flex items-center justify-center border border-[var(--color-border)]"
          >
            <ArrowDown size={15} aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => move("right")}
            aria-label="Move Jerry right"
            className="w-11 h-11 rounded-lg bg-[var(--color-bg-secondary)] hover:border-[var(--color-border-hover)] text-[var(--color-text-primary)] flex items-center justify-center border border-[var(--color-border)]"
          >
            <ArrowRight size={15} aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
