"use client";

// =============================================================================
// Career Tree Data Structure Visualizer
// Interactive CS tree with exact parent-center -> child-center Cubic Bezier
// geometry, DFS (Pre-Order) and BFS (Level-Order) traversal with live data
// structure HUD, segment-tree year range query synchronized with active node,
// YYYY-MM concurrency checks, and scoped keyboard navigation.
// =============================================================================

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
} from "react";
import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import { journeyMilestones } from "@/data/journey";
import { JourneyMilestone } from "@/types";
import { REVEAL_TRANSITION, REVEAL_VIEWPORT } from "@/components/providers/MotionProvider";
import {
  Play,
  Pause,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Images,
  X,
  GitFork,
  Calendar,
} from "lucide-react";

type TraversalMode = "DFS" | "BFS";
type BranchKey = "root" | "edu" | "work" | "cp";
type YearQuery = "all" | 2022 | 2023 | 2024 | 2025 | 2026;

const YM = (year: number, month: number) => year * 12 + month;

interface TreeNodeMeta {
  shortLabel: string;
  badgeDate: string;
  yearInterval: [number, number];
  monthInterval: [number, number];
  intervalLabel: string;
}

const LEAF_META: Record<string, TreeNodeMeta> = {
  "college-start": {
    shortLabel: "CS Start",
    badgeDate: "2022-09",
    yearInterval: [2022, 2022],
    monthInterval: [YM(2022, 9), YM(2022, 9)],
    intervalLabel: "2022-09",
  },
  graduation: {
    shortLabel: "B.Sc. CS",
    badgeDate: "2022 → 2026",
    yearInterval: [2022, 2026],
    monthInterval: [YM(2022, 9), YM(2026, 6)],
    intervalLabel: "2022-09 → 2026-06",
  },
  "ai-trainer": {
    shortLabel: "Scale AI",
    badgeDate: "2023-02 → NOW",
    yearInterval: [2023, 2026],
    monthInterval: [YM(2023, 2), YM(2026, 12)],
    intervalLabel: "2023-02 → Present",
  },
  "discovery-academy": {
    shortLabel: "Discovery",
    badgeDate: "2026-10 → NOW",
    yearInterval: [2026, 2026],
    monthInterval: [YM(2026, 10), YM(2026, 12)],
    intervalLabel: "2026-10 → Present",
  },
  "ecpc-qual-2023": {
    shortLabel: "ECPC '23",
    badgeDate: "2023-10",
    yearInterval: [2023, 2023],
    monthInterval: [YM(2023, 10), YM(2023, 10)],
    intervalLabel: "2023-10",
  },
  "ecpc-qual-2024": {
    shortLabel: "ECPC '24",
    badgeDate: "2024-10",
    yearInterval: [2024, 2024],
    monthInterval: [YM(2024, 10), YM(2024, 10)],
    intervalLabel: "2024-10",
  },
  "ecpc-qual-2025": {
    shortLabel: "ECPC '25",
    badgeDate: "2025-10",
    yearInterval: [2025, 2025],
    monthInterval: [YM(2025, 10), YM(2025, 10)],
    intervalLabel: "2025-10",
  },
  "ecpc-2025": {
    shortLabel: "ECPC Finals",
    badgeDate: "2025-11",
    yearInterval: [2025, 2025],
    monthInterval: [YM(2025, 11), YM(2025, 11)],
    intervalLabel: "2025-11",
  },
  "champions-coach": {
    shortLabel: "3rd Place",
    badgeDate: "2026-10",
    yearInterval: [2026, 2026],
    monthInterval: [YM(2026, 10), YM(2026, 10)],
    intervalLabel: "2026-10",
  },
};

const BRANCH_STYLES: Record<
  BranchKey,
  {
    strokeClass: string;
    fillClass: string;
    softFillClass: string;
    textClass: string;
    badgeBgClass: string;
  }
> = {
  root: {
    strokeClass: "stroke-[var(--color-accent)]",
    fillClass: "fill-[var(--color-accent-solid)] dark:fill-orange-400",
    softFillClass: "fill-[var(--color-accent-solid)]/15 dark:fill-orange-400/15",
    textClass: "text-[var(--color-accent)]",
    badgeBgClass: "bg-orange-500/10 text-[#9a3412] dark:text-orange-300 border-orange-500/30",
  },
  edu: {
    strokeClass: "stroke-sky-700 dark:stroke-sky-400",
    fillClass: "fill-sky-700 dark:fill-sky-400",
    softFillClass: "fill-sky-700/15 dark:fill-sky-400/15",
    textClass: "text-sky-800 dark:text-sky-400",
    badgeBgClass: "bg-sky-500/10 text-sky-900 dark:text-sky-300 border-sky-500/30",
  },
  work: {
    strokeClass: "stroke-[var(--color-accent-solid)] dark:stroke-orange-400",
    fillClass: "fill-[var(--color-accent-solid)] dark:fill-orange-400",
    softFillClass: "fill-[var(--color-accent-solid)]/15 dark:fill-orange-400/15",
    textClass: "text-[#9a3412] dark:text-orange-400",
    badgeBgClass: "bg-orange-500/10 text-[#9a3412] dark:text-orange-300 border-orange-500/30",
  },
  cp: {
    strokeClass: "stroke-amber-700 dark:stroke-amber-400",
    fillClass: "fill-amber-700 dark:fill-amber-400",
    softFillClass: "fill-amber-700/15 dark:fill-amber-400/15",
    textClass: "text-amber-800 dark:text-amber-400",
    badgeBgClass: "bg-amber-500/10 text-amber-900 dark:text-amber-300 border-amber-500/30",
  },
};

export interface CareerTreeNode {
  id: string;
  level: 0 | 1 | 2;
  parentId: string | null;
  childrenIds: string[];
  branch: BranchKey;
  shortLabel: string;
  fullTitle: string;
  subtitle: string;
  badgeDate: string;
  yearInterval: [number, number];
  monthInterval: [number, number];
  intervalLabel: string;
  x: number;
  y: number;
  milestone?: JourneyMilestone;
}

interface CareerTreeEdge {
  id: string;
  from: string;
  to: string;
  branch: BranchKey;
  d: string;
}

const VIEW_W = 1160;
const VIEW_H = 334;
const LEVEL_Y: Record<0 | 1 | 2, number> = {
  0: 44,
  1: 144,
  2: 254,
};

function buildCareerTree(): {
  nodes: CareerTreeNode[];
  nodeMap: Map<string, CareerTreeNode>;
  edges: CareerTreeEdge[];
} {
  const byCategory = (cat: JourneyMilestone["category"]) =>
    journeyMilestones.filter((m) => m.category === cat);

  const eduLeaves = byCategory("education");
  const workLeaves = byCategory("work");
  const cpLeaves = byCategory("achievement");

  const leafCoords: Record<string, number> = {
    "college-start": 98,
    graduation: 230,
    "ai-trainer": 362,
    "discovery-academy": 494,
    "ecpc-qual-2023": 626,
    "ecpc-qual-2024": 740,
    "ecpc-qual-2025": 854,
    "ecpc-2025": 968,
    "champions-coach": 1082,
  };

  const makeLeafNode = (
    m: JourneyMilestone,
    parentId: string,
    branch: BranchKey
  ): CareerTreeNode => {
    const meta = LEAF_META[m.id] ?? {
      shortLabel: m.title,
      badgeDate: m.date,
      yearInterval: [2022, 2026] as [number, number],
      monthInterval: [YM(2022, 9), YM(2026, 12)] as [number, number],
      intervalLabel: m.date,
    };
    return {
      id: m.id,
      level: 2,
      parentId,
      childrenIds: [],
      branch,
      shortLabel: meta.shortLabel,
      fullTitle: m.title,
      subtitle:
        m.category === "education"
          ? "Education"
          : m.category === "work"
          ? "Work & AI"
          : "Competitions & Awards",
      badgeDate: meta.badgeDate,
      yearInterval: meta.yearInterval,
      monthInterval: meta.monthInterval,
      intervalLabel: meta.intervalLabel,
      x: leafCoords[m.id] ?? 580,
      y: LEVEL_Y[2],
      milestone: m,
    };
  };

  const eduNodes = eduLeaves.map((m) => makeLeafNode(m, "edu", "edu"));
  const workNodes = workLeaves.map((m) => makeLeafNode(m, "work", "work"));
  const cpNodes = cpLeaves.map((m) => makeLeafNode(m, "cp", "cp"));

  const spanYears = (items: CareerTreeNode[]): [number, number] => [
    Math.min(...items.map((n) => n.yearInterval[0])),
    Math.max(...items.map((n) => n.yearInterval[1])),
  ];

  const spanMonths = (items: CareerTreeNode[]): [number, number] => [
    Math.min(...items.map((n) => n.monthInterval[0])),
    Math.max(...items.map((n) => n.monthInterval[1])),
  ];

  const avgX = (items: CareerTreeNode[]) =>
    items.reduce((sum, n) => sum + n.x, 0) / Math.max(1, items.length);

  const eduBranch: CareerTreeNode = {
    id: "edu",
    level: 1,
    parentId: "root",
    childrenIds: eduNodes.map((n) => n.id),
    branch: "edu",
    shortLabel: "edu/",
    fullTitle: "Education · Computer Science",
    subtitle: "Branch Node (2 milestones)",
    badgeDate: "2022 → 2026",
    yearInterval: spanYears(eduNodes),
    monthInterval: spanMonths(eduNodes),
    intervalLabel: "2022-09 → 2026-06",
    x: avgX(eduNodes),
    y: LEVEL_Y[1],
  };

  const workBranch: CareerTreeNode = {
    id: "work",
    level: 1,
    parentId: "root",
    childrenIds: workNodes.map((n) => n.id),
    branch: "work",
    shortLabel: "work/",
    fullTitle: "Work & AI Engineering",
    subtitle: "Branch Node (2 milestones)",
    badgeDate: "2023 → NOW",
    yearInterval: spanYears(workNodes),
    monthInterval: spanMonths(workNodes),
    intervalLabel: "2023-02 → Present",
    x: avgX(workNodes),
    y: LEVEL_Y[1],
  };

  const cpBranch: CareerTreeNode = {
    id: "cp",
    level: 1,
    parentId: "root",
    childrenIds: cpNodes.map((n) => n.id),
    branch: "cp",
    shortLabel: "cp/",
    fullTitle: "Competitions & Coaching",
    subtitle: "Branch Node (5 milestones)",
    badgeDate: "2023 → 2026",
    yearInterval: spanYears(cpNodes),
    monthInterval: spanMonths(cpNodes),
    intervalLabel: "2023-10 → 2026-10",
    x: avgX(cpNodes),
    y: LEVEL_Y[1],
  };

  const rootNode: CareerTreeNode = {
    id: "root",
    level: 0,
    parentId: null,
    childrenIds: ["edu", "work", "cp"],
    branch: "root",
    shortLabel: "Mohammed Hossam",
    fullTitle: "Mohammed Hossam · Career Tree",
    subtitle: "Root Node · 2022–2026",
    badgeDate: "2022 → 2026",
    yearInterval: [2022, 2026],
    monthInterval: [YM(2022, 9), YM(2026, 12)],
    intervalLabel: "2022-09 → Present",
    x: VIEW_W / 2,
    y: LEVEL_Y[0],
  };

  const nodes: CareerTreeNode[] = [
    rootNode,
    eduBranch,
    workBranch,
    cpBranch,
    ...eduNodes,
    ...workNodes,
    ...cpNodes,
  ];

  const nodeMap = new Map(nodes.map((n) => [n.id, n]));

  const edges: CareerTreeEdge[] = [];
  for (const node of nodes) {
    if (!node.parentId) continue;
    const parent = nodeMap.get(node.parentId);
    if (!parent) continue;
    const midY = (parent.y + node.y) / 2;
    edges.push({
      id: `${parent.id}->${node.id}`,
      from: parent.id,
      to: node.id,
      branch: node.branch,
      d: `M ${parent.x} ${parent.y} C ${parent.x} ${midY}, ${node.x} ${midY}, ${node.x} ${node.y}`,
    });
  }

  return { nodes, nodeMap, edges };
}

const { nodes: TREE_NODES, nodeMap: NODE_MAP, edges: TREE_EDGES } = buildCareerTree();

function computeDfsOrder(): string[] {
  const out: string[] = [];
  const visit = (id: string) => {
    out.push(id);
    const node = NODE_MAP.get(id);
    if (!node) return;
    for (const childId of node.childrenIds) {
      visit(childId);
    }
  };
  visit("root");
  return out;
}

function computeBfsSteps(): { order: string[]; queues: Map<string, string[]> } {
  const order: string[] = [];
  const queues = new Map<string, string[]>();
  const queue: string[] = ["root"];

  while (queue.length > 0) {
    const id = queue.shift()!;
    order.push(id);
    const node = NODE_MAP.get(id);
    if (node) {
      for (const childId of node.childrenIds) {
        queue.push(childId);
      }
    }
    queues.set(id, [...queue]);
  }

  return { order, queues };
}

const BFS_DATA = computeBfsSteps();

const TRAVERSAL_ORDERS: Record<TraversalMode, string[]> = {
  DFS: computeDfsOrder(),
  BFS: BFS_DATA.order,
};

const YEAR_FILTERS: { id: YearQuery; label: string }[] = [
  { id: "all", label: "All" },
  { id: 2022, label: "2022" },
  { id: 2023, label: "2023" },
  { id: 2024, label: "2024" },
  { id: 2025, label: "2025" },
  { id: 2026, label: "2026" },
];

const TRAVERSAL_MODES: { id: TraversalMode; label: string; hint: string }[] = [
  { id: "DFS", label: "DFS", hint: "Pre-Order" },
  { id: "BFS", label: "BFS", hint: "Level-Order" },
];

function getMatchingIdsForYear(yr: YearQuery): Set<string> {
  if (yr === "all") {
    return new Set(TREE_NODES.map((n) => n.id));
  }
  const matched = new Set<string>();
  for (const node of TREE_NODES) {
    if (
      node.level === 2 &&
      node.yearInterval[0] <= yr &&
      node.yearInterval[1] >= yr
    ) {
      matched.add(node.id);
      let currParent = node.parentId;
      while (currParent) {
        matched.add(currParent);
        currParent = NODE_MAP.get(currParent)?.parentId ?? null;
      }
    }
  }
  return matched;
}

function slugFor(node: CareerTreeNode): string {
  if (node.id === "root") return "root";
  if (node.level === 1) return `${node.id}/`;
  return node.shortLabel.toLowerCase().replace(/[^a-z0-9]+/g, "_");
}

interface CareerTreeViewProps {
  onInspectMilestone: (milestone: JourneyMilestone) => void;
}

export default function CareerTreeView({ onInspectMilestone }: CareerTreeViewProps) {
  const [mode, setMode] = useState<TraversalMode>("DFS");
  const [selectedId, setSelectedId] = useState<string>("root");
  const [visitedIds, setVisitedIds] = useState<Set<string>>(() => new Set(["root"]));
  const [yearQuery, setYearQuery] = useState<YearQuery>("all");
  const [isTraversing, setIsTraversing] = useState(false);
  const [isInspectorOpen, setIsInspectorOpen] = useState(false);

  const timerRef = useRef<number | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const sequence = useMemo(() => TRAVERSAL_ORDERS[mode], [mode]);

  const matchingNodeIds = useMemo(
    () => getMatchingIdsForYear(yearQuery),
    [yearQuery]
  );

  // When a year query is active, Arrow stepping iterates through matching nodes cleanly
  const steppableSequence = useMemo(
    () =>
      yearQuery === "all"
        ? sequence
        : sequence.filter((id) => matchingNodeIds.has(id)),
    [matchingNodeIds, sequence, yearQuery]
  );

  const orderIndexMap = useMemo(() => {
    const map = new Map<string, number>();
    sequence.forEach((id, idx) => map.set(id, idx + 1));
    return map;
  }, [sequence]);

  const stopTraversal = useCallback(() => {
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
    setIsTraversing(false);
  }, []);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearInterval(timerRef.current);
      }
    };
  }, []);

  const handleModeChange = (nextMode: TraversalMode) => {
    stopTraversal();
    setMode(nextMode);
    const firstId = TRAVERSAL_ORDERS[nextMode][0];
    setSelectedId(firstId);
    setVisitedIds(new Set([firstId]));
  };

  const handleYearQueryChange = (yr: YearQuery) => {
    stopTraversal();
    setYearQuery(yr);
    if (yr === "all") return;

    const nextMatches = getMatchingIdsForYear(yr);
    if (!nextMatches.has(selectedId)) {
      const firstMatchingLeaf = sequence.find(
        (id) => nextMatches.has(id) && NODE_MAP.get(id)?.level === 2
      );
      const fallbackMatch = sequence.find((id) => nextMatches.has(id));
      const targetId = firstMatchingLeaf ?? fallbackMatch;
      if (targetId) {
        setSelectedId(targetId);
        setVisitedIds((prev) => {
          const next = new Set(prev);
          next.add(targetId);
          return next;
        });
      }
    }
  };

  const selectNode = useCallback(
    (id: string, toggleOrOpen = false) => {
      stopTraversal();
      setSelectedId((prevSelected) => {
        if (toggleOrOpen) {
          setIsInspectorOpen((prevOpen) => (prevSelected === id ? !prevOpen : true));
        }
        return id;
      });
      setVisitedIds((prev) => {
        const next = new Set(prev);
        next.add(id);
        return next;
      });
    },
    [stopTraversal]
  );

  const stepSequence = useCallback(
    (delta: 1 | -1) => {
      stopTraversal();
      if (steppableSequence.length === 0) return;
      const currPos = steppableSequence.indexOf(selectedId);
      const basePos = currPos === -1 ? 0 : currPos;
      const nextPos = Math.max(
        0,
        Math.min(steppableSequence.length - 1, basePos + delta)
      );
      const nextId = steppableSequence[nextPos];
      setSelectedId(nextId);
      setVisitedIds((prev) => {
        const next = new Set(prev);
        const start = Math.min(basePos, nextPos);
        const end = Math.max(basePos, nextPos);
        for (let i = start; i <= end; i++) {
          next.add(steppableSequence[i]);
        }
        return next;
      });
    },
    [selectedId, steppableSequence, stopTraversal]
  );

  const toggleTraverse = useCallback(() => {
    if (isTraversing) {
      stopTraversal();
      return;
    }

    // Reset year query to All so full tree traversal visits every node cleanly
    setYearQuery("all");

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let stepIdx = sequence.indexOf(selectedId);
    if (stepIdx < 0 || stepIdx >= sequence.length - 1) {
      stepIdx = 0;
    }

    const startId = sequence[stepIdx];
    setSelectedId(startId);
    setVisitedIds(new Set(sequence.slice(0, stepIdx + 1)));
    setIsTraversing(true);

    const intervalMs = prefersReduced ? 320 : 520;
    timerRef.current = window.setInterval(() => {
      stepIdx += 1;
      if (stepIdx >= sequence.length) {
        stopTraversal();
        return;
      }
      const nextId = sequence[stepIdx];
      setSelectedId(nextId);
      setVisitedIds((prev) => {
        const next = new Set(prev);
        next.add(nextId);
        return next;
      });
    }, intervalMs);
  }, [isTraversing, selectedId, sequence, stopTraversal]);

  // Scoped keyboard navigation inside the tree container ONLY
  const handleContainerKeyDown = useCallback(
    (e: ReactKeyboardEvent<HTMLDivElement>) => {
      const target = e.target as HTMLElement;
      const tag = target?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || target?.isContentEditable) {
        return;
      }

      if (e.key === "ArrowRight" || e.key === "ArrowDown") {
        e.preventDefault();
        stepSequence(1);
      } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
        e.preventDefault();
        stepSequence(-1);
      } else if (e.key === " ") {
        if (tag === "BUTTON" && target !== containerRef.current && !target.dataset.treeNode) {
          return;
        }
        e.preventDefault();
        setIsInspectorOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        if (isInspectorOpen) {
          e.preventDefault();
          setIsInspectorOpen(false);
        }
      }
    },
    [isInspectorOpen, stepSequence]
  );

  const selectedNode = NODE_MAP.get(selectedId) ?? TREE_NODES[0];
  const selectedStepPos = Math.max(0, steppableSequence.indexOf(selectedId));

  // Active path from root -> parent branch -> selected node
  const { activePathNodeIds, activePathEdgeIds } = useMemo(() => {
    const nodeIds = new Set<string>();
    const edgeIds = new Set<string>();
    let curr: CareerTreeNode | undefined = selectedNode;
    while (curr) {
      nodeIds.add(curr.id);
      if (curr.parentId) {
        edgeIds.add(`${curr.parentId}->${curr.id}`);
        curr = NODE_MAP.get(curr.parentId);
      } else {
        curr = undefined;
      }
    }
    return { activePathNodeIds: nodeIds, activePathEdgeIds: edgeIds };
  }, [selectedNode]);

  const activeLeafCountInYear = useMemo(() => {
    if (yearQuery === "all") return journeyMilestones.length;
    return TREE_NODES.filter((n) => n.level === 2 && matchingNodeIds.has(n.id)).length;
  }, [matchingNodeIds, yearQuery]);

  // Month-level (YYYY-MM) concurrent milestones overlapping selected node
  const concurrentNodes = useMemo(() => {
    const [m0, m1] = selectedNode.monthInterval;
    return TREE_NODES.filter(
      (n) =>
        n.level === 2 &&
        n.id !== selectedNode.id &&
        n.monthInterval[0] <= m1 &&
        n.monthInterval[1] >= m0
    );
  }, [selectedNode]);

  // Live data-structure HUD string (DFS Call Stack / BFS Queue)
  const dataStructureHud = useMemo(() => {
    if (mode === "DFS") {
      const stack: string[] = [];
      let curr: CareerTreeNode | undefined = selectedNode;
      while (curr) {
        stack.unshift(slugFor(curr));
        curr = curr.parentId ? NODE_MAP.get(curr.parentId) : undefined;
      }
      return {
        label: "DFS Call Stack",
        value: `[${stack.join(", ")}]`,
      };
    }

    const qIds = BFS_DATA.queues.get(selectedNode.id) ?? [];
    const frontier = qIds
      .slice(0, 4)
      .map((id) => slugFor(NODE_MAP.get(id)!));
    const suffix = qIds.length > 4 ? ", …" : "";
    return {
      label: "BFS Queue",
      value: frontier.length > 0 ? `[${frontier.join(", ")}${suffix}]` : "[empty — traversal complete]",
    };
  }, [mode, selectedNode]);

  const photoCount = selectedNode.milestone?.images?.length ?? 0;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6">
      <motion.div
        ref={containerRef}
        tabIndex={0}
        onKeyDown={handleContainerKeyDown}
        onKeyUp={(e) => {
          const target = e.target as HTMLElement;
          if (e.key === " " && target?.dataset?.treeNode === "true") {
            e.preventDefault();
          }
        }}
        aria-label="Interactive Career Tree Data Structure"
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={REVEAL_VIEWPORT}
        transition={REVEAL_TRANSITION}
        className="surface-card overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]"
      >
        {/* Top Toolbar: Traversal Modes + Playback + Year Range Query */}
        <div className="px-4 sm:px-5 py-3 border-b border-[var(--color-border)] bg-[var(--color-bg-tertiary)] space-y-2.5">
          {/* Row 1: Traversal Mode Switcher + Step/Play Controls */}
          <div className="flex flex-wrap items-center justify-between gap-2.5">
            <LayoutGroup id="tree-traversal-modes">
              <div
                role="tablist"
                aria-label="Tree traversal ordering"
                className="inline-flex flex-wrap items-center gap-1 bg-[var(--color-bg-primary)] border border-[var(--color-border)] p-1 rounded-lg"
              >
                {TRAVERSAL_MODES.map((item) => {
                  const isActive = mode === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => handleModeChange(item.id)}
                      className={`tactile-press relative px-3 py-1 rounded-md font-mono text-[11px] font-semibold transition-colors cursor-pointer ${
                        isActive
                          ? "text-white dark:text-zinc-950"
                          : "text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]"
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="tree-mode-pill"
                          transition={{ type: "spring", stiffness: 380, damping: 32 }}
                          aria-hidden="true"
                          className="absolute inset-0 rounded-md bg-[var(--color-accent-solid)] dark:bg-zinc-100"
                        />
                      )}
                      <span className="relative z-10">{item.label}</span>
                      <span
                        className={`relative z-10 hidden sm:inline ml-1 text-[11px] font-normal ${
                          isActive
                            ? "text-white dark:text-zinc-800"
                            : "text-[var(--color-text-muted)]"
                        }`}
                      >
                        · {item.hint}
                      </span>
                    </button>
                  );
                })}
              </div>
            </LayoutGroup>

            <div className="flex items-center gap-2 ml-auto">
              <button
                type="button"
                onClick={toggleTraverse}
                aria-pressed={isTraversing}
                aria-label={isTraversing ? "Pause tree traversal" : "Traverse tree nodes automatically"}
                className={`tactile-press inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border font-mono text-[11px] font-semibold transition-colors cursor-pointer ${
                  isTraversing
                    ? "bg-[var(--color-accent-solid)] dark:bg-zinc-100 border-transparent text-white dark:text-zinc-950"
                    : "border-[var(--color-border)] bg-[var(--color-bg-secondary)] text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] hover:border-[var(--color-border-hover)]"
                }`}
              >
                {isTraversing ? (
                  <>
                    <Pause size={12} aria-hidden="true" />
                    <span>Pause</span>
                  </>
                ) : (
                  <>
                    <Play size={12} aria-hidden="true" />
                    <span>Traverse</span>
                  </>
                )}
              </button>

              <div className="inline-flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => stepSequence(-1)}
                  disabled={selectedStepPos <= 0}
                  aria-label="Previous node in traversal"
                  className="tactile-press p-1.5 rounded-lg border border-[var(--color-border)] bg-[var(--color-bg-secondary)] text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] hover:border-[var(--color-border-hover)] disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
                >
                  <ChevronLeft size={14} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => stepSequence(1)}
                  disabled={selectedStepPos >= steppableSequence.length - 1}
                  aria-label="Next node in traversal"
                  className="tactile-press p-1.5 rounded-lg border border-[var(--color-border)] bg-[var(--color-bg-secondary)] text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] hover:border-[var(--color-border-hover)] disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
                >
                  <ChevronRight size={14} aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

          {/* Row 2: Year Range Query (Segment-Tree-Inspired Overlap Filter) */}
          <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[var(--color-border)]/70">
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-0.5">
              <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[var(--color-text-muted)] shrink-0 mr-1">
                <Calendar size={11} aria-hidden="true" className="text-[var(--color-accent)]" />
                <span>Query:</span>
              </span>
              <LayoutGroup id="tree-year-query">
                {YEAR_FILTERS.map((yr) => {
                  const isActive = yearQuery === yr.id;
                  return (
                    <button
                      key={String(yr.id)}
                      type="button"
                      onClick={() => handleYearQueryChange(yr.id)}
                      aria-pressed={isActive}
                      className={`tactile-press shrink-0 relative px-2.5 py-1 rounded-md font-mono text-[11px] font-semibold transition-colors cursor-pointer ${
                        isActive
                          ? "text-white dark:text-zinc-950"
                          : "bg-[var(--color-bg-secondary)] border border-[var(--color-border)] text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] hover:border-[var(--color-border-hover)]"
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="tree-year-pill"
                          transition={{ type: "spring", stiffness: 380, damping: 32 }}
                          aria-hidden="true"
                          className="absolute inset-0 rounded-md bg-[var(--color-accent-solid)] dark:bg-zinc-100"
                        />
                      )}
                      <span className="relative z-10">{yr.label}</span>
                    </button>
                  );
                })}
              </LayoutGroup>
            </div>

            <span className="font-mono text-[11px] text-[var(--color-text-muted)] tabular-nums">
              {yearQuery === "all"
                ? `${journeyMilestones.length} milestones`
                : `${activeLeafCountInYear} active in ${yearQuery}`}
            </span>
          </div>
        </div>

        {/* Desktop Interactive SVG Tree (md+) */}
        <div className="hidden md:block tree-canvas w-full overflow-x-auto">
          <svg
            viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
            className="w-full h-auto block min-h-[300px]"
            role="group"
            aria-label="Career Tree diagram organized into Education, Work, and Competitions branches"
          >
            {/* Edges Layer (strictly underneath nodes) */}
            <g aria-hidden="true">
              {TREE_EDGES.map((edge) => {
                const isMatched =
                  matchingNodeIds.has(edge.from) && matchingNodeIds.has(edge.to);
                const isOnActivePath = activePathEdgeIds.has(edge.id);
                const isVisitedEdge =
                  visitedIds.has(edge.from) && visitedIds.has(edge.to);
                const isQueryHighlighted = yearQuery !== "all" && isMatched;
                const isHighlighted =
                  isMatched && (isOnActivePath || isVisitedEdge || isQueryHighlighted);
                const branchStyle = BRANCH_STYLES[edge.branch];

                return (
                  <path
                    key={edge.id}
                    d={edge.d}
                    fill="none"
                    strokeWidth={isOnActivePath ? 2.6 : isHighlighted ? 2.1 : 1.75}
                    strokeLinecap="round"
                    className={
                      isHighlighted
                        ? branchStyle.strokeClass
                        : "stroke-stone-300 dark:stroke-zinc-700/75"
                    }
                    opacity={!isMatched ? 0.25 : 1}
                    style={{ transition: "opacity 200ms ease, stroke-width 200ms ease" }}
                  />
                );
              })}
            </g>

            {/* Nodes Layer (exact parent/child centers) */}
            {TREE_NODES.map((node) => {
              const isSelected = selectedId === node.id;
              const isInActivePath = activePathNodeIds.has(node.id);
              const isVisited = visitedIds.has(node.id);
              const isMatched = matchingNodeIds.has(node.id);
              const orderNum = orderIndexMap.get(node.id);
              const style = BRANCH_STYLES[node.branch];

              if (node.level === 0) {
                const w = 224;
                const h = 42;
                return (
                  <g
                    key={node.id}
                    role="button"
                    tabIndex={0}
                    data-tree-node="true"
                    aria-label={`${node.fullTitle}. ${node.badgeDate}. Press Space to ${
                      isInspectorOpen && isSelected ? "close" : "open"
                    } details.`}
                    aria-current={isSelected ? "true" : undefined}
                    onClick={() => selectNode(node.id, true)}
                    onKeyDown={(ev) => {
                      if (ev.key === "Enter") {
                        ev.preventDefault();
                        selectNode(node.id, true);
                      }
                    }}
                    opacity={isMatched ? 1 : 0.35}
                    className="tree-node cursor-pointer"
                  >
                    <rect
                      x={node.x - w / 2 - 4}
                      y={node.y - h / 2 - 4}
                      width={w + 8}
                      height={h + 8}
                      rx={13}
                      fill="transparent"
                      stroke={isSelected ? "var(--color-accent)" : "transparent"}
                      strokeWidth={1.5}
                      className="tree-node-ring"
                    />
                    <rect
                      x={node.x - w / 2}
                      y={node.y - h / 2}
                      width={w}
                      height={h}
                      rx={10}
                      fill="var(--color-bg-secondary)"
                      stroke={
                        isSelected || isInActivePath || isVisited
                          ? "var(--color-accent)"
                          : "var(--color-border)"
                      }
                      strokeWidth={isSelected || isInActivePath ? 2 : 1.5}
                    />
                    <text
                      x={node.x}
                      y={node.y - 2}
                      textAnchor="middle"
                      className="fill-[var(--color-text-primary)]"
                      style={{ font: "700 12.5px ui-monospace, SFMono-Regular, Menlo, monospace" }}
                    >
                      {node.shortLabel}
                    </text>
                    <text
                      x={node.x}
                      y={node.y + 12}
                      textAnchor="middle"
                      className="fill-[var(--color-text-muted)]"
                      style={{ font: "500 10px ui-monospace, SFMono-Regular, Menlo, monospace" }}
                    >
                      #{orderNum} · root · {node.badgeDate}
                    </text>
                  </g>
                );
              }

              if (node.level === 1) {
                const w = 152;
                const h = 38;
                const branchHighlighted =
                  isMatched && (isSelected || isInActivePath || isVisited);
                return (
                  <g
                    key={node.id}
                    role="button"
                    tabIndex={0}
                    data-tree-node="true"
                    aria-label={`Branch ${node.fullTitle}, ${node.badgeDate}. Press Space to inspect.`}
                    aria-current={isSelected ? "true" : undefined}
                    onClick={() => selectNode(node.id, true)}
                    onKeyDown={(ev) => {
                      if (ev.key === "Enter") {
                        ev.preventDefault();
                        selectNode(node.id, true);
                      }
                    }}
                    opacity={isMatched ? 1 : 0.3}
                    className="tree-node cursor-pointer"
                    style={{ transition: "opacity 200ms ease" }}
                  >
                    <rect
                      x={node.x - w / 2 - 4}
                      y={node.y - h / 2 - 4}
                      width={w + 8}
                      height={h + 8}
                      rx={12}
                      fill="transparent"
                      strokeWidth={1.5}
                      className={`tree-node-ring ${
                        isSelected ? style.strokeClass : "stroke-transparent"
                      }`}
                    />
                    <rect
                      x={node.x - w / 2}
                      y={node.y - h / 2}
                      width={w}
                      height={h}
                      rx={9}
                      fill="var(--color-bg-secondary)"
                      className={
                        branchHighlighted
                          ? style.strokeClass
                          : "stroke-[var(--color-border)]"
                      }
                      strokeWidth={isSelected || isInActivePath ? 2 : 1.5}
                    />
                    <text
                      x={node.x}
                      y={node.y - 1}
                      textAnchor="middle"
                      className="fill-[var(--color-text-primary)]"
                      style={{ font: "700 12px ui-monospace, SFMono-Regular, Menlo, monospace" }}
                    >
                      {node.shortLabel}
                    </text>
                    <text
                      x={node.x}
                      y={node.y + 12}
                      textAnchor="middle"
                      className="fill-[var(--color-text-muted)]"
                      style={{ font: "500 10px ui-monospace, SFMono-Regular, Menlo, monospace" }}
                    >
                      #{orderNum} · {node.badgeDate}
                    </text>
                  </g>
                );
              }

              // Level 2: Milestone Leaf Nodes
              const r = isSelected ? 16 : 14;
              return (
                <g
                  key={node.id}
                  role="button"
                  tabIndex={0}
                  data-tree-node="true"
                  aria-label={`${node.fullTitle}, ${node.intervalLabel}. Press Space to inspect.`}
                  aria-current={isSelected ? "true" : undefined}
                  onClick={() => selectNode(node.id, true)}
                  onKeyDown={(ev) => {
                    if (ev.key === "Enter") {
                      ev.preventDefault();
                      selectNode(node.id, true);
                    }
                  }}
                  opacity={isMatched ? 1 : 0.26}
                  className="tree-node cursor-pointer"
                  style={{ transition: "opacity 200ms ease" }}
                >
                  <circle cx={node.x} cy={node.y} r={24} fill="transparent" />
                  <circle
                    cx={node.x}
                    cy={node.y}
                    r={21}
                    fill="transparent"
                    strokeWidth={1.75}
                    className={`tree-node-ring ${
                      isSelected ? style.strokeClass : "stroke-transparent"
                    }`}
                  />
                  <circle
                    cx={node.x}
                    cy={node.y}
                    r={r}
                    className={`${style.strokeClass} ${
                      isSelected
                        ? style.fillClass
                        : isVisited
                        ? style.softFillClass
                        : "fill-[var(--color-bg-secondary)]"
                    }`}
                    strokeWidth={isSelected ? 2.2 : 1.75}
                  />
                  {orderNum && (
                    <text
                      x={node.x}
                      y={node.y + 3.5}
                      textAnchor="middle"
                      className={
                        isSelected
                          ? "fill-white dark:fill-zinc-950"
                          : "fill-[var(--color-text-primary)]"
                      }
                      style={{ font: "700 10.5px ui-monospace, SFMono-Regular, Menlo, monospace" }}
                    >
                      {orderNum}
                    </text>
                  )}

                  {/* Short Label (never truncated) */}
                  <text
                    x={node.x}
                    y={node.y + 34}
                    textAnchor="middle"
                    className={
                      isSelected
                        ? "fill-[var(--color-text-primary)]"
                        : "fill-[var(--color-text-secondary)]"
                    }
                    style={{
                      font: `${isSelected ? 700 : 600} 12px ui-monospace, SFMono-Regular, Menlo, monospace`,
                    }}
                  >
                    {node.shortLabel}
                  </text>

                  {/* Compact Date Badge */}
                  <text
                    x={node.x}
                    y={node.y + 52}
                    textAnchor="middle"
                    className="fill-[var(--color-text-muted)]"
                    style={{ font: "500 10px ui-monospace, SFMono-Regular, Menlo, monospace" }}
                  >
                    {node.badgeDate}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Mobile Interactive Indented Tree List (< md) */}
        <div className="md:hidden p-4 space-y-3 bg-[var(--color-bg-primary)]">
          {/* Root header */}
          <button
            type="button"
            data-tree-node="true"
            onClick={() => selectNode("root", true)}
            className={`tactile-press w-full flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl border font-mono text-xs text-left transition-colors cursor-pointer ${
              selectedId === "root"
                ? "border-[var(--color-accent)] bg-[var(--color-bg-secondary)] text-[var(--color-text-primary)] font-semibold"
                : "border-[var(--color-border)] bg-[var(--color-bg-secondary)] text-[var(--color-text-secondary)]"
            } ${!matchingNodeIds.has("root") ? "opacity-35" : ""}`}
          >
            <span className="inline-flex items-center gap-2 min-w-0">
              <GitFork size={13} aria-hidden="true" className="text-[var(--color-accent)] shrink-0" />
              <span className="truncate">root · Mohammed Hossam</span>
            </span>
            <span className="text-[11px] text-[var(--color-text-muted)] shrink-0">
              #{orderIndexMap.get("root")} · 2022–2026
            </span>
          </button>

          {/* Indented Branch Subtrees */}
          {(["edu", "work", "cp"] as const).map((branchId) => {
            const branchNode = NODE_MAP.get(branchId)!;
            const style = BRANCH_STYLES[branchId];
            const isBranchSelected = selectedId === branchId;
            const isBranchHighlighted = activePathNodeIds.has(branchId);
            const branchMatched = matchingNodeIds.has(branchId);

            return (
              <div
                key={branchId}
                className={`pl-3 border-l-2 ${
                  isBranchHighlighted
                    ? "border-[var(--color-accent)]"
                    : "border-[var(--color-border)]"
                } space-y-2 transition-opacity ${!branchMatched ? "opacity-35" : ""}`}
              >
                <button
                  type="button"
                  data-tree-node="true"
                  onClick={() => selectNode(branchId, true)}
                  className={`tactile-press w-full flex items-center justify-between gap-2 px-3 py-2 rounded-lg border font-mono text-xs text-left cursor-pointer ${
                    isBranchSelected || isBranchHighlighted
                      ? "border-[var(--color-accent)] bg-[var(--color-bg-secondary)] text-[var(--color-text-primary)] font-semibold"
                      : "border-[var(--color-border)] bg-[var(--color-bg-secondary)]/80 text-[var(--color-text-secondary)]"
                  }`}
                >
                  <span className={`font-semibold ${style.textClass}`}>
                    {branchNode.shortLabel}
                  </span>
                  <span className="text-[11px] text-[var(--color-text-muted)]">
                    #{orderIndexMap.get(branchId)} · {branchNode.badgeDate}
                  </span>
                </button>

                <div className="pl-3 space-y-1.5">
                  {branchNode.childrenIds.map((leafId) => {
                    const leaf = NODE_MAP.get(leafId)!;
                    const isLeafSelected = selectedId === leafId;
                    const isLeafMatched = matchingNodeIds.has(leafId);
                    const orderNum = orderIndexMap.get(leafId);

                    return (
                      <button
                        key={leafId}
                        type="button"
                        data-tree-node="true"
                        onClick={() => selectNode(leafId, true)}
                        className={`tactile-press w-full flex items-center justify-between gap-2 px-3 py-2 rounded-lg border font-mono text-xs text-left transition-all cursor-pointer ${
                          isLeafSelected
                            ? "border-[var(--color-accent)] bg-[var(--color-bg-secondary)] text-[var(--color-text-primary)] font-semibold"
                            : "border-[var(--color-border)] bg-[var(--color-bg-secondary)]/50 text-[var(--color-text-secondary)]"
                        } ${!isLeafMatched ? "opacity-30" : ""}`}
                      >
                        <span className="inline-flex items-center gap-2 min-w-0">
                          {orderNum && (
                            <span
                              className={`inline-flex items-center justify-center px-1.5 py-0.5 rounded text-[11px] border shrink-0 ${style.badgeBgClass}`}
                            >
                              #{orderNum}
                            </span>
                          )}
                          <span className="truncate">{leaf.shortLabel}</span>
                        </span>
                        <span className="text-[11px] text-[var(--color-text-muted)] shrink-0">
                          {leaf.badgeDate}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        {/* Live Data-Structure HUD Strip + Quick Open Toggle */}
        <div className="px-4 sm:px-5 py-2.5 border-t border-[var(--color-border)] bg-[var(--color-bg-tertiary)] flex flex-wrap items-center justify-between gap-2">
          <div
            aria-live="polite"
            className="font-mono text-[11px] sm:text-xs text-[var(--color-text-secondary)] truncate min-w-0"
          >
            <span className="text-[var(--color-accent)] font-semibold">
              {dataStructureHud.label}:
            </span>{" "}
            <span className="tabular-nums">{dataStructureHud.value}</span>
          </div>

          <button
            type="button"
            onClick={() => setIsInspectorOpen((prev) => !prev)}
            aria-expanded={isInspectorOpen}
            className="tactile-press inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border border-[var(--color-border)] bg-[var(--color-bg-secondary)] hover:border-[var(--color-border-hover)] font-mono text-[11px] font-semibold text-[var(--color-text-primary)] transition-colors cursor-pointer shrink-0"
          >
            <span>{isInspectorOpen ? "Close Inspector" : "Inspect Node"}</span>
            <ChevronDown
              size={12}
              aria-hidden="true"
              className={`transition-transform duration-200 ${
                isInspectorOpen ? "rotate-180" : ""
              }`}
            />
          </button>
        </div>

        {/* Expandable Node Inspector Panel (toggled via Space / Enter / Click) */}
        <AnimatePresence initial={false}>
          {isInspectorOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="overflow-hidden border-t border-[var(--color-border)] bg-[var(--color-bg-secondary)]"
            >
              <div className="px-4 sm:px-5 py-4 space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2 min-w-0">
                    {orderIndexMap.get(selectedNode.id) && (
                      <span className="font-mono text-[11px] font-semibold px-1.5 py-0.5 rounded-md bg-[var(--color-accent-solid)] text-white dark:bg-zinc-100 dark:text-zinc-950 tabular-nums">
                        #{orderIndexMap.get(selectedNode.id)}
                      </span>
                    )}
                    <h4 className="text-sm sm:text-base font-bold text-[var(--color-text-primary)] min-w-0 break-words">
                      {selectedNode.fullTitle}
                    </h4>
                    <span className="text-[11px] font-mono text-[var(--color-text-muted)] tabular-nums">
                      [{selectedNode.intervalLabel}]
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => setIsInspectorOpen(false)}
                    aria-label="Close node inspector"
                    className="tactile-press p-1 rounded-md text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)] cursor-pointer shrink-0"
                  >
                    <X size={15} aria-hidden="true" />
                  </button>
                </div>

                <p className="text-xs sm:text-sm text-[var(--color-text-secondary)] leading-relaxed max-w-3xl">
                  {selectedNode.milestone
                    ? selectedNode.milestone.description
                    : `${selectedNode.subtitle} covering ${selectedNode.intervalLabel}. Select any child milestone or press Arrow keys to inspect individual entries.`}
                </p>

                {concurrentNodes.length > 0 && (
                  <div className="font-mono text-[11px] text-[var(--color-text-muted)]">
                    <span className="text-[var(--color-text-secondary)] font-semibold">
                      CONCURRENT IN PERIOD:
                    </span>{" "}
                    {concurrentNodes.map((n, i) => (
                      <span key={n.id}>
                        {i > 0 && " · "}
                        {n.shortLabel}
                      </span>
                    ))}
                  </div>
                )}

                <div className="flex flex-wrap items-center gap-1.5 pt-1">
                  {(selectedNode.milestone?.tags ?? []).map((t) => (
                    <span key={t} className="tech-chip">
                      {t}
                    </span>
                  ))}

                  {selectedNode.milestone && photoCount > 0 && (
                    <button
                      type="button"
                      onClick={() => onInspectMilestone(selectedNode.milestone!)}
                      className="tactile-press inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border border-[var(--color-accent)]/40 bg-[var(--color-accent)]/10 font-mono text-[11px] font-semibold text-[var(--color-accent)] hover:border-[var(--color-accent)] transition-colors cursor-pointer"
                    >
                      <Images size={12} aria-hidden="true" />
                      <span>
                        {photoCount} photo{photoCount === 1 ? "" : "s"}
                      </span>
                    </button>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Card Footer: Keyboard Hint + Branch Legend */}
        <div className="px-4 sm:px-5 py-2.5 border-t border-[var(--color-border)] bg-[var(--color-bg-tertiary)] flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-[11px] text-[var(--color-text-muted)]">
            Arrows: move · Space: open/close node · Esc: close
          </span>
          <div className="flex items-center gap-3 font-mono text-[11px]" aria-hidden="true">
            <span className={BRANCH_STYLES.edu.textClass}>edu/</span>
            <span className={BRANCH_STYLES.work.textClass}>work/</span>
            <span className={BRANCH_STYLES.cp.textClass}>cp/</span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
