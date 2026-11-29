ServerEvents.recipes(event => {
    const prefix = "anomaly:recipes/ae2lt/lighting_simulation/"
    event.custom({
        "type": "ae2lt:lightning_simulation",
        "priority": 0,
        "inputs": [
            { "ingredient": { "item": "minecraft:diamond" }, "count": 16 }
        ],
        "result": { "count": 64, "id": "minecraft:iron_ingot" },
        "totalEnergy": 2000,
        "lightningCost": 1,
        "lightningTier": "high_voltage"
    }).id(prefix + "iron_ingot_from_diamond")
    event.custom({
        "type": "ae2lt:lightning_simulation",
        "priority": 0,
        "inputs": [
            { "ingredient": { "item": "appflux:diamond_dust" }, "count": 16 }
        ],
        "result": { "count": 32, "id": "minecraft:redstone" },
        "totalEnergy": 2000,
        "lightningCost": 4,
        "lightningTier": "high_voltage"
    }).id(prefix + "redstone_from_diamond_dust")
    event.custom({
        "type": "ae2lt:lightning_simulation",
        "priority": 0,
        "inputs": [
            { "ingredient": { "item": "powah:energizing_orb" }, "count": 1 }
        ],
        "result": { "count": 1, "id": "actuallyadditions:empowerer" },
        "totalEnergy": 2000,
        "lightningCost": 4,
        "lightningTier": "high_voltage"
    }).id(prefix + "empowerer_from_energizing_orb")
    event.custom({
        "type": "ae2lt:lightning_simulation",
        "priority": 0,
        "inputs": [
            { "ingredient": { "item": "minecraft:item_frame" }, "count": 8 }
        ],
        "result": { "count": 1, "id": "actuallyadditions:display_stand" },
        "totalEnergy": 2000,
        "lightningCost": 4,
        "lightningTier": "high_voltage"
    }).id(prefix + "display_stand_from_item_frame")
    event.custom({
        "type": "ae2lt:lightning_simulation",
        "priority": 0,
        "inputs": [
            { "ingredient": { "item": "actuallyadditions:solidified_experience" }, "count": 4 }
        ],
        "result": { "count": 16, "id": "ae2cs:ember_seed" },
        "totalEnergy": 2000,
        "lightningCost": 4,
        "lightningTier": "high_voltage"
    }).id(prefix + "ember_seed_from_solidified_experience")  
    event.custom({
        "type": "ae2lt:lightning_simulation",
        "priority": 0,
        "inputs": [
            { "ingredient": { "item": "ae2lt:overload_machine_frame" }, "count": 4 },
            { "ingredient": { "item": "ae2lt:overload_singularity" }, "count": 4 },
            { "ingredient": { "item": "avaritia:neutron_pile" }, "count": 4 }
        ],
        "result": { "count": 1, "id": "ae2lt:lightning_assembly_chamber" },
        "totalEnergy": 4000000,
        "lightningCost": 8,
        "lightningTier": "extreme_high_voltage"
    }).id(prefix + "ightning_assembly_chamber")  
});