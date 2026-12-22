import { displayAmount, Familiar, Item, visitUrl } from "kolmafia";

export function allDisplayed(input: Item[]) {
  return input.every((i) => displayAmount(i) >= 1);
}

export function allTattoos(input: [Item, string][]) {
  const tattoos = visitUrl("account_tattoos.php");
  return input.every((i) => tattoos.includes(i[1]));
}

export function sanitizeString(input: string) {
  return input.replace(/\n/g, "").replace(/ {2}/g, "");
}

export function colorText(input: string, color = "yellow") {
  return `<span color=${color}>${input}</span>`;
}

export function tableHeader(input: string[]) {
  let output = "<tr><th></th>";
  input.forEach((i) => (output += `<th>${i}</th>`));
  output += "</tr>";
  return output;
}

export function tr(x: string[]): string {
  return `<tr>${x.join("")}</tr>`;
}

export const goodTableData = `<td color="green">☑️`;
export const badTableData = `<td color="purple">❌`;

// a <td>${contents}</td> string
export function td(contents: string, attributes?: string[]) {
  return `<${["td"].concat(attributes ?? []).join(" ")}>${contents}</td>`;
}

// a <td> string, with a ☑️ if the argument is truthy or an ❌ otherwise
export function gbtd(x: boolean | number): string {
  if (x) return td("☑️", [`color="green"`]);
  return td("❌", [`color="purple"`]);
}

export type CrimboCollectibles = {
  singleEquips?: Item[];
  equippable: Item[];
  oneOffs: Item[];
  skillBooks: Item[];
  consumables: Item[];
  tattoo: [Item, string][];
  familiar: Familiar[];
};

export function isSingleEquip(x: Item) {
  return visitUrl(`desc_item.php?whichitem=${x.descid}`).includes(
    "NOTE:</b> You may not equip more than one of these at a time.",
  );
}
