class Drug {
  constructor(name, useBefore, efficiency) {
    this.name = name;
    this.useBefore = useBefore;
    this.efficiency = efficiency;
  }
}

class NormalDrugStrategy {
  update(drug) {
    this.decreaseEfficiency(drug, 1);
    drug.useBefore -= 1;

    if (drug.useBefore < 0) {
      this.decreaseEfficiency(drug, 1);
    }
  }

  decreaseEfficiency(drug, amount) {
    drug.efficiency = Math.max(0, drug.efficiency - amount);
  }
}

class OldBottleOfWineStrategy {
  update(drug) {
    this.increaseEfficiency(drug, 1);
    drug.useBefore -= 1;

    if (drug.useBefore < 0) {
      this.increaseEfficiency(drug, 1);
    }
  }

  increaseEfficiency(drug, amount) {
    drug.efficiency = Math.min(100, drug.efficiency + amount);
  }
}

class GrannyRecipeStrategy {
  update(drug) {
    // legendary item, no change
  }
}

class DrugUpdater {
  getStrategy(drug) {
    switch (drug.name) {
      case "Old bottle of wine":
        return new OldBottleOfWineStrategy();
      case "Granny recipe":
        return new GrannyRecipeStrategy();
      default:
        return new NormalDrugStrategy();
    }
  }

  update(drug) {
    const strategy = this.getStrategy(drug);
    strategy.update(drug);
  }
}

class Inventory {
  constructor(drugs = [], drugUpdater = new DrugUpdater()) {
    this.drugs = drugs;
    this.drugUpdater = drugUpdater;
  }

  updateEfficiency() {
    for (const drug of this.drugs) {
      this.drugUpdater.update(drug);
    }

    return this.drugs;
  }
}

module.exports = {
  Drug,
  Inventory,
  DrugUpdater,
  NormalDrugStrategy,
  OldBottleOfWineStrategy,
  GrannyRecipeStrategy,
};