class Drug {
  constructor(name, useBefore, efficiency) {
    this.name = name;
    this.useBefore = useBefore;
    this.efficiency = efficiency;
  }
}

class Inventory {
  constructor(drugs = []) {
    this.drugs = drugs;
  }

  updateEfficiency() {
    for (const drug of this.drugs) {
      if (drug.name === "Granny recipe") {
        continue;
      }

      if (drug.name === "Old bottle of wine") {
        if (drug.efficiency < 100) {
          drug.efficiency += 1;
        }
      } else {
        // NORMAL DRUG
        if (drug.efficiency > 0) {
          drug.efficiency -= 1;
        }
      }

      drug.useBefore -= 1;

      if (drug.useBefore < 0) {
        if (drug.name === "Old bottle of wine") {
          if (drug.efficiency < 100) {
            drug.efficiency += 1;
          }
        } else {
          if (drug.efficiency > 0) {
            drug.efficiency -= 1;
          }
        }
      }
    }

    return this.drugs;
  }
}

module.exports = {
  Drug,
  Inventory
};