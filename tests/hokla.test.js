const { Inventory, Drug } = require("../src/hokla");

describe("Hokla", function () {
  describe("Normal drugs", function () {
    it("should decrease efficiency by 1 each day", function () {
      const drug = new Drug("Normal Drug", 10, 20);
      const inventory = new Inventory([drug]);

      inventory.updateEfficiency();

      expect(drug.efficiency).toBe(19);
    });

    it("should decrease useBefore by 1 each day", function () {
      const drug = new Drug("Normal Drug", 10, 20);
      const inventory = new Inventory([drug]);

      inventory.updateEfficiency();

      expect(drug.useBefore).toBe(9);
    });

    it("should decrease efficiency by 2 when expired (useBefore < 0)", function () {
      const drug = new Drug("Normal Drug", 0, 20);
      const inventory = new Inventory([drug]);

      inventory.updateEfficiency();

      expect(drug.useBefore).toBe(-1);
      expect(drug.efficiency).toBe(18);
    });

    it("should never have negative efficiency", function () {
      const drug = new Drug("Normal Drug", 5, 0);
      const inventory = new Inventory([drug]);

      inventory.updateEfficiency();

      expect(drug.efficiency).toBe(0);
    });

    it("should never have negative efficiency even when expired", function () {
      const drug = new Drug("Normal Drug", -1, 1);
      const inventory = new Inventory([drug]);

      inventory.updateEfficiency();

      expect(drug.efficiency).toBe(0);
    });
  });

  describe("Old bottle of wine", function () {
    it("should increase efficiency by 1 each day", function () {
      const drug = new Drug("Old bottle of wine", 10, 20);
      const inventory = new Inventory([drug]);

      inventory.updateEfficiency();

      expect(drug.efficiency).toBe(21);
    });

    it("should increase efficiency by 2 when expired", function () {
      const drug = new Drug("Old bottle of wine", 0, 20);
      const inventory = new Inventory([drug]);

      inventory.updateEfficiency();

      expect(drug.efficiency).toBe(22);
    });

    it("should never exceed 100 efficiency", function () {
      const drug = new Drug("Old bottle of wine", 10, 100);
      const inventory = new Inventory([drug]);

      inventory.updateEfficiency();

      expect(drug.efficiency).toBe(100);
    });

    it("should never exceed 100 efficiency even when expired", function () {
      const drug = new Drug("Old bottle of wine", 0, 99);
      const inventory = new Inventory([drug]);

      inventory.updateEfficiency();

      expect(drug.efficiency).toBe(100);
    });

    it("should decrease useBefore by 1 each day", function () {
      const drug = new Drug("Old bottle of wine", 5, 20);
      const inventory = new Inventory([drug]);

      inventory.updateEfficiency();

      expect(drug.useBefore).toBe(4);
    });
  });

  describe("Granny recipe", function () {
    it("should never change efficiency", function () {
      const drug = new Drug("Granny recipe", 0, 150);
      const inventory = new Inventory([drug]);

      inventory.updateEfficiency();

      expect(drug.efficiency).toBe(150);
    });

    it("should never change useBefore", function () {
      const drug = new Drug("Granny recipe", 5, 80);
      const inventory = new Inventory([drug]);

      inventory.updateEfficiency();

      expect(drug.useBefore).toBe(5);
    });
  });

  describe("Inventory with multiple drugs", function () {
    it("should update all drugs correctly", function () {
      const drugs = [
        new Drug("Normal Drug", 10, 20),
        new Drug("Old bottle of wine", 2, 0),
        new Drug("Granny recipe", 0, 150),
      ];
      const inventory = new Inventory(drugs);

      inventory.updateEfficiency();

      expect(drugs[0].efficiency).toBe(19);
      expect(drugs[0].useBefore).toBe(9);
      expect(drugs[1].efficiency).toBe(1);
      expect(drugs[1].useBefore).toBe(1);
      expect(drugs[2].efficiency).toBe(150);
      expect(drugs[2].useBefore).toBe(0);
    });

    it("should return the drugs array", function () {
      const drugs = [new Drug("Normal Drug", 10, 20)];
      const inventory = new Inventory(drugs);

      const result = inventory.updateEfficiency();

      expect(result).toBe(drugs);
    });
  });

  describe("Empty inventory", function () {
    it("should handle empty inventory", function () {
      const inventory = new Inventory();

      const result = inventory.updateEfficiency();

      expect(result).toEqual([]);
    });
  });
});
