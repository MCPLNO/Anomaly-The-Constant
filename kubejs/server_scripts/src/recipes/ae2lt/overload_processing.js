ServerEvents.recipes(event => {
    const prefix = "anomaly:recipes/ae2lt/overload_processing/"
    event.custom({type: 'ae2lt:overload_processing',
        inputs: [
        {ingredient: { item: "justdirethings:polymorphic_catalyst" },count: 64}, 
        {ingredient: { item: "justdirethings:time_crystal" },count: 64}
        ],
        inputFluid: {id: "minecraft:water",amount: 64000},
        resultFluid: {id: "justdirethings:time_fluid_source",amount: 64000},
        totalEnergy: 20000,
        lightningCost: 1,
        lightningTier: 'high_voltage'
    }).id(prefix + "time_fluid")
    event.custom({
        "type": "ae2lt:overload_processing",
        "priority": 0,
        "inputs": [
            { "ingredient": { "item": "mekanism:ingot_lead" }, "count": 4 },
            { "ingredient": { "item": "extendedcrafting:black_iron_ingot" }, "count": 36 },
            { "ingredient": { "item": "ae2:singularity" }, "count": 4 }
        ],
        "results": [
            { "id": "mekanismgenerators:fission_reactor_casing", "count": 8192 }
        ],
        "totalEnergy": 20000,
        "lightningCost": 128,
        "lightningTier": "extreme_high_voltage"
    }).id(prefix + "fission_reactor_casing")
    event.custom({
        "type": "ae2lt:overload_processing",
        "priority": 0,
        "inputs": [
            { "ingredient": { "item": "mekanism:ingot_lead" }, "count": 4 },
            { "ingredient": { "item": "minecraft:glass" }, "count": 36 },
            { "ingredient": { "item": "mekanism:enriched_iron" }, "count": 4 }
        ],
        "results": [
            { "id": "mekanismgenerators:reactor_glass", "count": 1024 }
        ],
        "totalEnergy": 20000,
        "lightningCost": 128,
        "lightningTier": "extreme_high_voltage"
    }).id(prefix + "reactor_glass")
    event.custom({
        "type": "ae2lt:overload_processing",
        "priority": 0,
        "inputs": [
            { "ingredient": { "item": "mekanism:ingot_lead" }, "count": 36 },
            { "ingredient": { "item": "mekanism:ingot_steel" }, "count": 36 }
        ],
        "results": [
            { "id": "mekanismgenerators:control_rod_assembly", "count": 16384 }
        ],
        "totalEnergy": 20000,
        "lightningCost": 128,
        "lightningTier": "extreme_high_voltage"
    }).id(prefix + "control_rod_assembly")
    event.custom({
        "type": "ae2lt:overload_processing",
        "priority": 0,
        "inputs": [
            { "ingredient": { "item": "mekanism:ingot_lead" }, "count": 36 },
            { "ingredient": { "item": "mekanism:ingot_steel" }, "count": 36 },
            { "ingredient": { "item": "mekanism:basic_chemical_tank" }, "count": 36 }
        ],
        "results": [
            { "id": "mekanismgenerators:fission_fuel_assembly", "count": 16384 }
        ],
        "totalEnergy": 20000,
        "lightningCost": 128,
        "lightningTier": "extreme_high_voltage"
    }).id(prefix + "fission_fuel_assembly")
    event.custom({
        "type": "ae2lt:overload_processing",
        "priority": 0,
        "inputs": [
            { "ingredient": { "item": "mekanism:dust_fluorite" }, "count": 72 },
            { "ingredient": { "item": "mekanism:dust_sulfur" }, "count": 72 },
            { "ingredient": { "item": "mekanism:dust_uranium" }, "count": 72 }
        ],
        "results": [
            { "id": "mekanism:reprocessed_fissile_fragment", "count": 512 }
        ],
        "totalEnergy": 20000,
        "lightningCost": 128,
        "lightningTier": "extreme_high_voltage"
    }).id(prefix + "reprocessed_fissile_fragment")
    event.custom({type: 'ae2lt:overload_processing',
        inputFluid: {id: "mekanism:uranium_oxide",amount: 64000},
        "results": [
            { "id": "mekanism:ingot_uranium", "count": 512 }
        ],
        totalEnergy: 20000,
        lightningCost: 1,
        lightningTier: 'high_voltage'
    }).id(prefix + "ingot_uranium")
    event.custom({
        "type": "ae2lt:overload_processing",
        "priority": 0,
        "inputs": [
            { "ingredient": { "item": "minecraft:oak_log" }, "count": 1 }
        ],
        "results": [
            { "id": "minecraft:oak_log", "count": 16384 }
        ],
        "totalEnergy": 5,
        "lightningCost": 1,
        "lightningTier": "high_voltage"
    }).id(prefix + "oak_log")
});