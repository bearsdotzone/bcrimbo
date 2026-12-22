/* eslint-disable libram/verify-constants */
import { $familiar, $item } from "libram";
import { CrimboCollectibles } from "./lib";
import { Item } from "kolmafia";

const consumables: Item[] = [
  $item`deviled ham`,
  $item`bloodsicle`,
  $item`bottle of Lacryma Diaboli`,
  $item`absent turkey`,
  $item`virgin sex on the beach`,
  $item`abandoned beer`,
  $item`desk flask`,
  $item`accursed fruit`,
  $item`unused birthday cupcake`,
  $item`warm toilet hooch`,
  $item`tortured egg`,
  $item`slightly-burned popcorn`,
  $item`Lilith's pudding`,
  $item`single pomegranate seed`,
  $item`shot of pomegranate schnapps`,
];

const singleEquips: Item[] = [
  $item`Hellforged belt buckle`,
  $item`Hellflame belt buckle`,
  $item`Hellfrost belt buckle`,
  $item`Hellbarf belt buckle`,
  $item`Hellscream belt buckle`,
  $item`Hellsmut belt buckle`,
  $item`Helletite ring`,
];

const equippable: Item[] = [
  $item`familiar shackle`,
  $item`charred marionette`,
  $item`snow devil`,
  $item`Emetize-Me Emily`,
  $item`Madness Ball`,
  $item`crusty sock monkey`,
  $item`eye-crossing Crimbo sweater`,
  $item`Hellforged belt buckle`,
  $item`Hellflame belt buckle`,
  $item`Hellfrost belt buckle`,
  $item`Hellbarf belt buckle`,
  $item`Hellscream belt buckle`,
  $item`Hellsmut belt buckle`,
  $item`crown of Hell`,
  $item`scepter of hell`,
  $item`Helletite ring`,
  $item`Helletite earrings`,
  $item`Helletite choker`,
  $item`Demonhorn Cap`,
];

const oneOffs: Item[] = [
  $item`Crimbonium pickaxe`,
  $item`Hell diamond`,
  $item`Hell ruby`,
  $item`Hell sapphire`,
  $item`Hell emerald`,
  $item`Hell hematite`,
  $item`Hell amethyst`,
  $item`torment jacks`,
  $item`smoldering fireball`,
  $item`chicken vapor`,
  $item`ice-cold bath bomb`,
  $item`can of Stinky String`,
  $item`cursed top`,
  $item`slimy hand`,
  $item`sublimated cocoa`,
  $item`cookie ashes`,
  $item`peppermint residue`,
  $item`shard of Helletite`,
  $item`Hell nostril`,
  $item`sinful perfume`,
  $item`rickety shackles`,
  $item`model fortress`,
  $item`charred bunting`,
  $item`stophenge`,
  $item`ice cube from Hell`,
  $item`delousing powder`,
  $item`Hell newspaper`,
  $item`pamphlet of banishing`,
  $item`old infernal key`,
  $item`infernal chisel`,
  $item`infernal lightning rod`,
  $item`twice-burned ashes`,
  $item`old infernal lockbox`,
  $item`accursed flour`,
  $item`infernal xylophone mallet`,
  $item`ultraconcentrated patchouli oil`,
  $item`blood of the damned`,
  $item`crystal cocoa`,
  $item`infernal jigsaw puzzle piece`,
];

const skillBooks: Item[] = [
  $item`Grimoire of Greed`,
  $item`Grimoire of Lust`,
  $item`Grimoire of Pride`,
  $item`Grimoire of Sloth`,
  $item`Grimoire of Envy`,
  $item`Grimoire of Gluttony`,
  $item`Grimoire of Wrath`,
];

// TODO: Proclamation of Hell's Toasty Fire

export const crimbo2026: CrimboCollectibles = {
  consumables,
  singleEquips,
  equippable,
  oneOffs,
  skillBooks,
  tattoo: [
    [$item`Encoded tattoo`, "qrtat.gif"],
    [$item`Hellish tattoo`, "C26tat2.gif"],
  ],
  familiar: [
    $familiar`Flame-Broiled Soul`,
    $familiar`Flash-Frozen Soul`,
    $familiar`Bile-Drowned Soul`,
    $familiar`Oblivion-Haunted Soul`,
    $familiar`Lard-Bound Soul`,
  ],
};
