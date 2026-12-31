import { buildGraphNode } from './build-node';
import type { GraphData, GraphEdge, GraphNode } from './types';

export const FIRE_CAPE_ITEM_ID = '6570';
export const AVAS_ACCUMULATOR_ITEM_ID = '10499';
export const TOXIC_BLOWPIPE_ITEM_ID = '12926';
export const BLACK_DHIDE_BODY_ITEM_ID = '2503';
export const TZTOK_JAD_BOSS_ID = 'TzTok-Jad';
export const ANIMAL_MAGNETISM_QUEST_ID = 'Animal Magnetism';

export const EXAMPLE_NODE_IDS = {
  prayer: 'example-43-prayer',
  ranged: 'example-75-ranged',
  defence: 'example-70-defence',
  animalMagnetism: 'example-animal-magnetism',
  blowpipe: 'example-toxic-blowpipe',
  avas: 'example-avas-accumulator',
  dhide: 'example-black-dhide-body',
  jad: 'example-tztok-jad',
  fireCape: 'example-fire-cape',
} as const;

function exampleNode(
  partial: Pick<GraphNode, 'id' | 'type' | 'title' | 'position'> &
    Partial<
      Pick<GraphNode, 'complete' | 'notes' | 'skillData' | 'questData' | 'bossData' | 'itemData'>
    >,
): GraphNode {
  return buildGraphNode({
    complete: false,
    notes: undefined,
    skillData: undefined,
    questData: undefined,
    bossData: undefined,
    itemData: undefined,
    diaryData: undefined,
    quantity: undefined,
    groupData: undefined,
    tags: undefined,
    ...partial,
  });
}

/** First-run graph: Fight Caves prep into a Fire cape, partly done so every status is visible. */
export function buildFireCapeExampleGraph(): GraphData {
  const nodes: GraphNode[] = [
    exampleNode({
      id: EXAMPLE_NODE_IDS.prayer,
      type: 'skill',
      title: '43 Prayer',
      position: { x: 260, y: 220 },
      notes:
        'Protect from Magic is the usual requirement for TzTok-Jad. The wiki recommends 60 Prayer for a first ranged cape.',
      skillData: { skillName: 'Prayer', targetLevel: 43, boost: undefined },
    }),
    exampleNode({
      id: EXAMPLE_NODE_IDS.ranged,
      complete: true,
      type: 'skill',
      title: '75 Ranged',
      position: { x: 40, y: 40 },
      notes: 'Wiki recommended Ranged for a first cape. 75 also lets you wield a toxic blowpipe.',
      skillData: { skillName: 'Ranged', targetLevel: 75, boost: undefined },
    }),
    exampleNode({
      id: EXAMPLE_NODE_IDS.defence,
      type: 'skill',
      title: '70 Defence',
      position: { x: 480, y: 220 },
      notes:
        'Wiki recommended Defence for the ranged method. Higher Defence makes the rangers easier to tank.',
      skillData: { skillName: 'Defence', targetLevel: 70, boost: undefined },
    }),
    exampleNode({
      id: EXAMPLE_NODE_IDS.animalMagnetism,
      complete: true,
      type: 'quest',
      title: 'Animal Magnetism',
      position: { x: 920, y: 40 },
      questData: { questId: ANIMAL_MAGNETISM_QUEST_ID },
    }),
    exampleNode({
      id: EXAMPLE_NODE_IDS.blowpipe,
      type: 'item',
      title: 'Toxic blowpipe',
      position: { x: 40, y: 220 },
      notes:
        'Requires 75 Ranged. The wiki and most first-cape advice treat this as the default Fight Caves weapon.',
      itemData: { itemId: TOXIC_BLOWPIPE_ITEM_ID },
    }),
    exampleNode({
      id: EXAMPLE_NODE_IDS.dhide,
      complete: true,
      type: 'item',
      title: "Black d'hide body",
      position: { x: 700, y: 220 },
      notes:
        "Cheap magic defence for the caves. Requires 70 Ranged and 40 Defence. Blessed d'hide is the usual upgrade.",
      itemData: { itemId: BLACK_DHIDE_BODY_ITEM_ID },
    }),
    exampleNode({
      id: EXAMPLE_NODE_IDS.avas,
      type: 'item',
      title: "Ava's accumulator",
      position: { x: 920, y: 220 },
      notes: 'Reward from Animal Magnetism. Saves ammo over a long Fight Caves run.',
      itemData: { itemId: AVAS_ACCUMULATOR_ITEM_ID },
    }),
    exampleNode({
      id: EXAMPLE_NODE_IDS.jad,
      type: 'kill',
      title: 'TzTok-Jad',
      position: { x: 480, y: 420 },
      notes: 'Final boss of the TzHaar Fight Cave. Prayer switches decide the fight.',
      bossData: { bossId: TZTOK_JAD_BOSS_ID },
    }),
    exampleNode({
      id: EXAMPLE_NODE_IDS.fireCape,
      type: 'item',
      title: 'Fire cape',
      position: { x: 480, y: 580 },
      notes: 'Reward for defeating TzTok-Jad.',
      itemData: { itemId: FIRE_CAPE_ITEM_ID },
    }),
  ];

  const edges: GraphEdge[] = [
    {
      id: 'example-prayer-jad',
      from: EXAMPLE_NODE_IDS.prayer,
      to: EXAMPLE_NODE_IDS.jad,
      type: 'requires',
    },
    {
      id: 'example-ranged-blowpipe',
      from: EXAMPLE_NODE_IDS.ranged,
      to: EXAMPLE_NODE_IDS.blowpipe,
      type: 'requires',
    },
    {
      id: 'example-blowpipe-jad',
      from: EXAMPLE_NODE_IDS.blowpipe,
      to: EXAMPLE_NODE_IDS.jad,
      type: 'improves',
    },
    {
      id: 'example-defence-jad',
      from: EXAMPLE_NODE_IDS.defence,
      to: EXAMPLE_NODE_IDS.jad,
      type: 'improves',
    },
    {
      id: 'example-animal-avas',
      from: EXAMPLE_NODE_IDS.animalMagnetism,
      to: EXAMPLE_NODE_IDS.avas,
      type: 'requires',
    },
    {
      id: 'example-avas-jad',
      from: EXAMPLE_NODE_IDS.avas,
      to: EXAMPLE_NODE_IDS.jad,
      type: 'improves',
    },
    {
      id: 'example-dhide-jad',
      from: EXAMPLE_NODE_IDS.dhide,
      to: EXAMPLE_NODE_IDS.jad,
      type: 'improves',
    },
    {
      id: 'example-jad-cape',
      from: EXAMPLE_NODE_IDS.jad,
      to: EXAMPLE_NODE_IDS.fireCape,
      type: 'requires',
    },
  ];

  return { nodes, edges, notes: undefined };
}
