import { describe, expect, it } from 'vitest';
import { getBossName } from './boss-db';
import {
  ANIMAL_MAGNETISM_QUEST_ID,
  AVAS_ACCUMULATOR_ITEM_ID,
  BLACK_DHIDE_BODY_ITEM_ID,
  buildFireCapeExampleGraph,
  EXAMPLE_NODE_IDS,
  FIRE_CAPE_ITEM_ID,
  TOXIC_BLOWPIPE_ITEM_ID,
  TZTOK_JAD_BOSS_ID,
} from './example-graph';
import {
  computeAllStatuses,
  computeBottlenecks,
  getAvailableNodes,
  getBlockedNodes,
} from './graph-engine';
import { getItemName } from './item-db';
import { getQuestName } from './quest-db';

describe('buildFireCapeExampleGraph', () => {
  const graph = buildFireCapeExampleGraph();
  const byId = new Map(graph.nodes.map((node) => [node.id, node]));

  it('uses real quest, item, and boss data', () => {
    expect(getQuestName(ANIMAL_MAGNETISM_QUEST_ID)).toBe('Animal Magnetism');
    expect(getItemName(FIRE_CAPE_ITEM_ID)).toBe('Fire cape');
    expect(getItemName(AVAS_ACCUMULATOR_ITEM_ID)).toBe("Ava's accumulator");
    expect(getItemName(TOXIC_BLOWPIPE_ITEM_ID)).toBe('Toxic blowpipe');
    expect(getItemName(BLACK_DHIDE_BODY_ITEM_ID)).toBe("Black d'hide body");
    expect(getBossName(TZTOK_JAD_BOSS_ID)).toBe('TzTok-Jad');

    expect(byId.get(EXAMPLE_NODE_IDS.animalMagnetism)?.questData?.questId).toBe(
      ANIMAL_MAGNETISM_QUEST_ID,
    );
    expect(byId.get(EXAMPLE_NODE_IDS.fireCape)?.itemData?.itemId).toBe(FIRE_CAPE_ITEM_ID);
    expect(byId.get(EXAMPLE_NODE_IDS.blowpipe)?.itemData?.itemId).toBe(TOXIC_BLOWPIPE_ITEM_ID);
    expect(byId.get(EXAMPLE_NODE_IDS.jad)?.bossData?.bossId).toBe(TZTOK_JAD_BOSS_ID);
  });

  it('shows completed, available, and blocked nodes, and Prayer as a bottleneck', () => {
    const statuses = computeAllStatuses(graph.nodes, graph.edges);
    expect(statuses.get(EXAMPLE_NODE_IDS.prayer)).toBe('available');
    expect(statuses.get(EXAMPLE_NODE_IDS.ranged)).toBe('complete');
    expect(statuses.get(EXAMPLE_NODE_IDS.defence)).toBe('available');
    expect(statuses.get(EXAMPLE_NODE_IDS.animalMagnetism)).toBe('complete');
    expect(statuses.get(EXAMPLE_NODE_IDS.dhide)).toBe('complete');
    expect(statuses.get(EXAMPLE_NODE_IDS.blowpipe)).toBe('available');
    expect(statuses.get(EXAMPLE_NODE_IDS.avas)).toBe('available');
    expect(statuses.get(EXAMPLE_NODE_IDS.jad)).toBe('blocked');
    expect(statuses.get(EXAMPLE_NODE_IDS.fireCape)).toBe('blocked');

    expect(getAvailableNodes(graph.nodes, graph.edges)).toHaveLength(4);
    expect(getBlockedNodes(graph.nodes, graph.edges)).toHaveLength(2);

    const bottlenecks = computeBottlenecks(graph.nodes, graph.edges);
    expect(bottlenecks[0]?.nodeId).toBe(EXAMPLE_NODE_IDS.prayer);
  });

  it('places prerequisites above the Fire cape', () => {
    const prayer = byId.get(EXAMPLE_NODE_IDS.prayer)!;
    const ranged = byId.get(EXAMPLE_NODE_IDS.ranged)!;
    const blowpipe = byId.get(EXAMPLE_NODE_IDS.blowpipe)!;
    const animalMagnetism = byId.get(EXAMPLE_NODE_IDS.animalMagnetism)!;
    const avas = byId.get(EXAMPLE_NODE_IDS.avas)!;
    const jad = byId.get(EXAMPLE_NODE_IDS.jad)!;
    const cape = byId.get(EXAMPLE_NODE_IDS.fireCape)!;
    expect(prayer.position.y).toBeLessThan(jad.position.y);
    expect(ranged.position.y).toBeLessThan(blowpipe.position.y);
    expect(animalMagnetism.position.y).toBeLessThan(avas.position.y);
    expect(jad.position.y).toBeLessThan(cape.position.y);
  });
});
