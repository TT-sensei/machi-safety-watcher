import { Landmark, LandmarkId } from './types';

export const WORLD_W = 1600;
export const WORLD_H = 1000;

export const LANDMARKS: Record<LandmarkId, Landmark> = {
  mountain: {
    id: 'mountain',
    name: '裏山・林',
    x: 40,
    y: 40,
    w: 330,
    h: 225,
    labelX: 195,
    labelY: 92,
    spots: [
      { x: 145, y: 155 },
      { x: 265, y: 145 },
      { x: 205, y: 210 },
    ],
    roadNode: 'r_nw',
  },
  station: {
    id: 'station',
    name: '駅',
    x: 425,
    y: 48,
    w: 440,
    h: 195,
    labelX: 645,
    labelY: 112,
    spots: [
      { x: 540, y: 208 },
      { x: 660, y: 215 },
      { x: 780, y: 205 },
    ],
    roadNode: 'r_n_mid',
  },
  police_station: {
    id: 'police_station',
    name: '警察署',
    x: 925,
    y: 55,
    w: 280,
    h: 190,
    labelX: 1065,
    labelY: 102,
    spots: [{ x: 1065, y: 215 }],
    roadNode: 'r_ne_police',
  },
  fire_station: {
    id: 'fire_station',
    name: '消防署',
    x: 1245,
    y: 55,
    w: 305,
    h: 190,
    labelX: 1395,
    labelY: 102,
    spots: [{ x: 1380, y: 215 }],
    roadNode: 'r_ne_fire',
  },
  school: {
    id: 'school',
    name: '学校',
    x: 55,
    y: 315,
    w: 390,
    h: 290,
    labelX: 250,
    labelY: 365,
    spots: [
      { x: 165, y: 455 },
      { x: 315, y: 515 },
      { x: 390, y: 420 },
    ],
    roadNode: 'r_w_mid',
  },
  intersection: {
    id: 'intersection',
    name: '交差点',
    x: 515,
    y: 325,
    w: 350,
    h: 270,
    labelX: 690,
    labelY: 360,
    spots: [
      { x: 690, y: 465 },
      { x: 605, y: 465 },
      { x: 765, y: 520 },
    ],
    roadNode: 'r_center',
  },
  shopping: {
    id: 'shopping',
    name: '商店街',
    x: 930,
    y: 315,
    w: 380,
    h: 280,
    labelX: 1120,
    labelY: 358,
    spots: [
      { x: 1015, y: 465 },
      { x: 1140, y: 485 },
      { x: 1245, y: 450 },
    ],
    roadNode: 'r_mid_shop_w',
  },
  residential: {
    id: 'residential',
    name: '住宅街',
    x: 55,
    y: 665,
    w: 440,
    h: 290,
    labelX: 275,
    labelY: 705,
    spots: [
      { x: 155, y: 785 },
      { x: 300, y: 805 },
      { x: 425, y: 865 },
      { x: 215, y: 895 },
    ],
    roadNode: 'r_sw',
  },
  park: {
    id: 'park',
    name: '公園',
    x: 555,
    y: 665,
    w: 400,
    h: 290,
    labelX: 755,
    labelY: 706,
    spots: [
      { x: 650, y: 790 },
      { x: 770, y: 830 },
      { x: 875, y: 785 },
    ],
    roadNode: 'r_s_park',
  },
  river: {
    id: 'river',
    name: '川・橋',
    x: 1010,
    y: 650,
    w: 545,
    h: 310,
    labelX: 1280,
    labelY: 702,
    spots: [
      { x: 1255, y: 815 },
      { x: 1395, y: 710 },
      { x: 1205, y: 915 },
      { x: 1225, y: 865 },
    ],
    roadNode: 'r_se_bridge',
  },
};

export interface RoadNode {
  id: string;
  x: number;
  y: number;
  neighbors: string[];
}

/**
 * Road graph strictly aligned to the drawn asphalt roads & red bridge in
 * assets/backgrounds/town_map.png (1600x1000).
 * Note: The shopping street plaza (x=938..1310, y=325..585) is pedestrian-only
 * and has no through-road.
 */
export const ROAD_NODES: Record<string, RoadNode> = {
  // North horizontal road (y=280, x=350..1460)
  r_nw: { id: 'r_nw', x: 365, y: 280, neighbors: ['r_n_west'] },
  r_n_west: {
    id: 'r_n_west',
    x: 480,
    y: 280,
    neighbors: ['r_nw', 'r_n_mid', 'r_w_mid'],
  },
  r_n_mid: {
    id: 'r_n_mid',
    x: 690,
    y: 280,
    neighbors: ['r_n_west', 'r_ne_police', 'r_center'],
  },
  r_ne_police: {
    id: 'r_ne_police',
    x: 1065,
    y: 280,
    neighbors: ['r_n_mid', 'r_ne_fire'],
  },
  r_ne_fire: {
    id: 'r_ne_fire',
    x: 1380,
    y: 280,
    neighbors: ['r_ne_police', 'r_e_far'],
  },

  // Middle horizontal road (y=465, split around the pedestrian shopping street)
  r_w_mid: {
    id: 'r_w_mid',
    x: 480,
    y: 465,
    neighbors: ['r_n_west', 'r_center', 'r_sw'],
  },
  r_center: {
    id: 'r_center',
    x: 690,
    y: 465,
    neighbors: ['r_n_mid', 'r_w_mid', 'r_mid_shop_w', 'r_s_park'],
  },
  r_mid_shop_w: {
    id: 'r_mid_shop_w',
    x: 915,
    y: 465,
    neighbors: ['r_center'],
  },
  r_e_far: {
    id: 'r_e_far',
    x: 1380,
    y: 465,
    neighbors: ['r_ne_fire', 'r_e_bridge_jct'],
  },

  // South horizontal road (y=635, x=245..1180)
  r_sw_deep: {
    id: 'r_sw_deep',
    x: 275,
    y: 635,
    neighbors: ['r_sw'],
  },
  r_sw: {
    id: 'r_sw',
    x: 480,
    y: 635,
    neighbors: ['r_w_mid', 'r_sw_deep', 'r_s_park'],
  },
  r_s_park: {
    id: 'r_s_park',
    x: 690,
    y: 635,
    neighbors: ['r_center', 'r_sw', 'r_se_entry'],
  },
  r_se_entry: {
    id: 'r_se_entry',
    x: 1065,
    y: 635,
    neighbors: ['r_s_park', 'r_se_fork'],
  },
  r_se_fork: {
    id: 'r_se_fork',
    x: 1100,
    y: 635,
    neighbors: ['r_se_entry', 'r_se_bridge'],
  },

  // Diagonal bridge road & east vertical road junction
  r_se_bridge: {
    id: 'r_se_bridge',
    x: 1315,
    y: 740,
    neighbors: ['r_se_fork', 'r_e_bridge_jct'],
  },
  r_e_bridge_jct: {
    id: 'r_e_bridge_jct',
    x: 1380,
    y: 772,
    neighbors: ['r_e_far', 'r_se_bridge'],
  },
};

function shortestNodePath(
  startNodeId: string,
  targetNodeId: string,
): { ids: string[]; dist: number } {
  const distMap = new Map<string, number>();
  const prevMap = new Map<string, string | null>();
  const unvisited = new Set<string>(Object.keys(ROAD_NODES));

  for (const id of unvisited) {
    distMap.set(id, Infinity);
    prevMap.set(id, null);
  }
  distMap.set(startNodeId, 0);

  while (unvisited.size > 0) {
    let curr: string | null = null;
    let bestD = Infinity;
    for (const id of unvisited) {
      const d = distMap.get(id) ?? Infinity;
      if (d < bestD) {
        bestD = d;
        curr = id;
      }
    }
    if (!curr || bestD === Infinity) break;
    unvisited.delete(curr);
    if (curr === targetNodeId) break;

    const node = ROAD_NODES[curr];
    if (!node) continue;
    for (const nextId of node.neighbors) {
      if (!unvisited.has(nextId)) continue;
      const nextNode = ROAD_NODES[nextId];
      if (!nextNode) continue;
      const step = Math.hypot(nextNode.x - node.x, nextNode.y - node.y);
      const alt = bestD + step;
      if (alt < (distMap.get(nextId) ?? Infinity)) {
        distMap.set(nextId, alt);
        prevMap.set(nextId, curr);
      }
    }
  }

  const ids: string[] = [];
  let walk: string | null = targetNodeId;
  while (walk) {
    ids.unshift(walk);
    if (walk === startNodeId) break;
    walk = prevMap.get(walk) ?? null;
  }
  if (ids[0] !== startNodeId) {
    return { ids: [startNodeId], dist: Infinity };
  }
  return { ids, dist: distMap.get(targetNodeId) ?? Infinity };
}

function closestPointOnRoadGraph(
  px: number,
  py: number,
): { u: string; v: string; x: number; y: number } | null {
  let best: { u: string; v: string; x: number; y: number; d2: number } | null =
    null;
  const seenEdges = new Set<string>();

  for (const uNode of Object.values(ROAD_NODES)) {
    for (const vId of uNode.neighbors) {
      const key = uNode.id < vId ? `${uNode.id}|${vId}` : `${vId}|${uNode.id}`;
      if (seenEdges.has(key)) continue;
      seenEdges.add(key);
      const vNode = ROAD_NODES[vId];
      if (!vNode) continue;

      const dx = vNode.x - uNode.x;
      const dy = vNode.y - uNode.y;
      const lenSq = dx * dx + dy * dy;
      const t =
        lenSq > 0
          ? Math.max(0, Math.min(1, ((px - uNode.x) * dx + (py - uNode.y) * dy) / lenSq))
          : 0;
      const cx = uNode.x + dx * t;
      const cy = uNode.y + dy * t;
      const d2 = (px - cx) * (px - cx) + (py - cy) * (py - cy);

      if (!best || d2 < best.d2) {
        best = { u: uNode.id, v: vId, x: cx, y: cy, d2 };
      }
    }
  }

  return best ? { u: best.u, v: best.v, x: best.x, y: best.y } : null;
}

/**
 * Compute shortest strictly-on-road path from startNodeId to the road point
 * closest to (finalX, finalY). Emergency vehicles never leave the asphalt.
 */
export function findRoadPath(
  startNodeId: string,
  targetNodeId: string,
  finalX: number,
  finalY: number,
): Array<{ x: number; y: number }> {
  const closest = closestPointOnRoadGraph(finalX, finalY);
  if (!closest) {
    const fallback = shortestNodePath(startNodeId, targetNodeId);
    return fallback.ids
      .map((id) => ROAD_NODES[id])
      .filter(Boolean)
      .map((n) => ({ x: n.x, y: n.y }));
  }

  const pathU = shortestNodePath(startNodeId, closest.u);
  const pathV = shortestNodePath(startNodeId, closest.v);
  const uNode = ROAD_NODES[closest.u];
  const vNode = ROAD_NODES[closest.v];
  const totalU = pathU.dist + Math.hypot(closest.x - uNode.x, closest.y - uNode.y);
  const totalV = pathV.dist + Math.hypot(closest.x - vNode.x, closest.y - vNode.y);
  const chosenIds = totalU <= totalV ? pathU.ids : pathV.ids;

  const pts = chosenIds
    .map((id) => ROAD_NODES[id])
    .filter(Boolean)
    .map((n) => ({ x: n.x, y: n.y }));

  const last = pts[pts.length - 1];
  if (!last || Math.hypot(closest.x - last.x, closest.y - last.y) > 4) {
    pts.push({ x: closest.x, y: closest.y });
  }
  return pts;
}
