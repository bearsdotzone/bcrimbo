/* eslint-disable libram/verify-constants */
import { Args } from "grimoire-kolmafia";
import {
  availableAmount,
  bufferToFile,
  getDisplay,
  haveFamiliar,
  Item,
  myName,
  printHtml,
  toItem,
  toSlot,
  userConfirm,
  visitUrl,
  weaponHands,
  putDisplay,
} from "kolmafia";
import { $item, $slot, Lifestyle, permedSkills } from "libram";
import {
  allDisplayed,
  sanitizeString,
  goodTableData,
  badTableData,
  colorText,
  tableHeader,
  isSingleEquip,
  CrimboCollectibles,
  gbtd,
  td,
  tr,
  allTattoos,
} from "./lib";
import { crimbo2025 } from "./Crimbo2025";
import { crimbo2026 } from "./Crimbo2026";

export const args = Args.create(
  "bcrimbo",
  `A tool for checking whether you've had the maximum amount of fun for Crimbo 2025 or 2026.
  Maximum fun is defined as:
  - Having at least one of every item in your display case
  - Having consumed at least one of every food and drink
  - Having unlocked the tattoo and the familiar
  - Having hardcore permed every skill
  
  <em>NB: "Maximum fun" is satire, the real Crimbo fun is the friends we made along the way.</em>😃`,
  {
    html: Args.flag({
      default: false,
      help: `Generate an html version of the report at data/bcrimbo_${myName()}_(year).html`,
    }),
    year: Args.string({
      default: "2026",
      options: [["2025"], ["2026"]],
      help: `Crimbo year to generate a report for`,
    }),
    display: Args.flag({
      help: `When present, prompts the user to display any item that is owned but not currently displayed`,
    }),
  },
);

export default function main(command?: string): void {
  Args.fill(args, command);
  if (args.help) {
    Args.showHelp(args);
    return;
  }

  const myCollection = getDisplay();
  function displayAmount(item: Item) {
    return myCollection[item.name] ?? 0;
  }

  function offerDisplay(x: Item): boolean {
    if (!args.display) return false;
    if (displayAmount(x) === 0 && availableAmount(x) > 0) {
      return userConfirm(
        `Display ${x.name}? You have ${availableAmount(x)} and none in your display case.`,
        5 * 1000,
        false,
      );
    }
    return false;
  }

  type CrimboList = {
    [key: string]: CrimboCollectibles;
  };

  const availableCrimbos: CrimboList = {
    "2025": crimbo2025,
    "2026": crimbo2026,
  };

  const thisCrimbo = availableCrimbos[args.year];

  printHtml(colorText("One-offs"), false);
  let oneoffTable = "<table border=2>";
  oneoffTable += tableHeader(["Display", "Own", "", "Display", "Own"]);
  const entries: string[] = [];
  thisCrimbo.oneOffs.forEach((x) => {
    const displayed = offerDisplay(x);
    if (displayed) myCollection[x.name] = putDisplay(x, 1) ? 1 : 0;
    entries.push(
      `${td(x.name)}
      ${gbtd(displayAmount(x))}
      ${gbtd(availableAmount(x))}`,
    );
  });
  const rows = Math.ceil(entries.length / 2.0);
  for (let i = 0; i < rows; i++) {
    oneoffTable += `<tr>${entries[i]}${i + rows < entries.length ? entries[i + rows] : ""}</tr>`;
  }
  oneoffTable += "</table>";
  printHtml(sanitizeString(oneoffTable), false);

  const consumeHistory = visitUrl("showconsumption.php");
  printHtml(colorText("Consumables"), false);
  let consumableTable = "<table border=2>";
  consumableTable += tableHeader(["Display", "Own", "Consumed"]);
  thisCrimbo.consumables.forEach((x) => {
    const displayed = offerDisplay(x);
    consumableTable += tr([
      td(x.name),
      gbtd(displayAmount(x) >= 1 || displayed),
      gbtd(availableAmount(x)),
      gbtd(consumeHistory.includes(x.name)),
    ]);
  });
  consumableTable += "</table>";
  printHtml(sanitizeString(consumableTable), false);

  printHtml(colorText("Skillbooks"), false);
  let skillbookTable = "<table border=2>";
  skillbookTable += tableHeader(["Display", "Own", "Display (used)", "Own (used)", "SC", "HC"]);
  thisCrimbo.skillBooks.forEach((x) => {
    const used = $item`${x.name} (used)`;
    skillbookTable += tr([
      td(x.name),
      gbtd(displayAmount(x)), // Displayed (Pristine)
      gbtd(availableAmount(x)), // Owned (Pristine)
      gbtd(displayAmount(used)), // Displayed (Used)
      gbtd(availableAmount(used)), // Owned (Used)
      gbtd(permedSkills().has(x.skill) && permedSkills().get(x.skill) === Lifestyle.softcore), // Permed (Softcore)
      gbtd(permedSkills().has(x.skill) && permedSkills().get(x.skill) === Lifestyle.hardcore), // Permed (Hardcore)
    ]);
  });
  skillbookTable += "</table>";
  printHtml(sanitizeString(skillbookTable), false);

  printHtml(colorText("Tattoo"), false);
  const tattoos = visitUrl("account_tattoos.php");
  let tattooTable = `<table border=2>${tableHeader(["Display", "Unlocked"])}`;
  thisCrimbo.tattoo.forEach((x) => {
    const haveTattoo = tattoos.includes(x[1]);
    tattooTable += tr([td(x[0].name), gbtd(displayAmount(x[0])), gbtd(haveTattoo)]);
  });
  tattooTable += `</table>`;
  printHtml(sanitizeString(tattooTable), false);

  printHtml(colorText("Familiar"), false);
  const familiarTable = `<table border=2>
    ${tableHeader(["Display", "Grown"])}
    <tr>
      <td>${thisCrimbo.familiar.name}</td>
      ${displayAmount(thisCrimbo.familiarSeed) >= 1 ? goodTableData : badTableData}</td>
      ${haveFamiliar(thisCrimbo.familiar) ? goodTableData : badTableData}</td>
    </tr>
  </table>`;
  printHtml(sanitizeString(familiarTable), false);

  printHtml(colorText("Equipment"), false);
  let equipmentTable = "<table border=2>";
  equipmentTable += tableHeader(["Display", "Own", "Usable", "Slot", "Single Equip"]);
  thisCrimbo.equippable.forEach((x) => {
    let sickoAmount = 1;
    switch (toSlot(x)) {
      case $slot`hat`:
      case $slot`off-hand`:
      case $slot`pants`:
        sickoAmount = 2;
        break;
      case $slot`weapon`:
        sickoAmount = weaponHands(x) === 1 ? 3 : 1;
        break;
      default:
        sickoAmount = 1;
    }

    // Reading from the descriptions each time is slow, so better to cache
    const singleEquip = thisCrimbo.singleEquips
      ? thisCrimbo.singleEquips.includes(x)
      : isSingleEquip(x);
    if (singleEquip) {
      sickoAmount = 1;
    }

    const displayed = offerDisplay(x);

    equipmentTable += `<tr>
    <td>${x.name}</td>
    ${gbtd(displayAmount(x) >= 1 || displayed)}
    ${gbtd(availableAmount(x))}
    ${availableAmount(x) >= sickoAmount ? `<td color="green">` : `<td>`}${availableAmount(x)} / ${sickoAmount}</td>
    <td>${toSlot(x)}</td>
    ${gbtd(singleEquip)}
    </tr>`;
  });
  equipmentTable += "</table>";
  printHtml(sanitizeString(equipmentTable), false);

  const wonCrimbo =
    allDisplayed(thisCrimbo.equippable) &&
    allDisplayed(thisCrimbo.oneOffs) &&
    allDisplayed(thisCrimbo.skillBooks) &&
    allDisplayed(thisCrimbo.skillBooks.map((i) => toItem(`${i.name} (used)`))) &&
    allDisplayed(thisCrimbo.consumables) &&
    thisCrimbo.consumables.every((i) => consumeHistory.includes(i.name)) &&
    allDisplayed(thisCrimbo.tattoo.map((x) => x[0])) &&
    allTattoos(thisCrimbo.tattoo) &&
    displayAmount(thisCrimbo.familiarSeed) >= 1 &&
    haveFamiliar(thisCrimbo.familiar) &&
    thisCrimbo.skillBooks.every(
      (i) => permedSkills().has(i.skill) && permedSkills().get(i.skill) === Lifestyle.hardcore,
    );

  if (wonCrimbo) {
    printHtml("You won crimbo! Good job!");
  }

  if (args.html) {
    printHtml(colorText(`Writing results to data/bcrimbo_${myName()}_${args.year}.html`), false);
    bufferToFile(
      `
      <h1>Crimbo ${args.year} Report - ${myName()}</h1>${wonCrimbo ? "You won crimbo! Good job!" : ""}
      <div style="display: flex; width: 100vw; flex-wrap: wrap;">
        <div>
          <h2>One-offs</h2>
          ${oneoffTable}
        </div>
        <div>
        <h2>Equipment</h2>
        ${equipmentTable}
        </div>
        <div>
        <h2>Tattoo</h2>
        ${tattooTable}
        </div>
        <div>
          <h2>Consumables</h2>
          ${consumableTable}
        </div>
        <div>
          <h2>Skillbooks</h2>
          ${skillbookTable}
        </div>
        <div>
          <h2>Familiar</h2>
          ${familiarTable}
        </div>
      </div>
    `,
      `data/bcrimbo_${myName()}_${args.year}.html`,
    );
  }
}
