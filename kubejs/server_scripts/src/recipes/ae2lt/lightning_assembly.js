ServerEvents.recipes(event => {
    const prefix = "anomaly:recipes/ae2lt/lightning_assembly/";
    event.custom({
        "type": "ae2lt:lightning_assembly",
        "priority": 0,
        "inputs": [
            { "ingredient": { "item": "justdirethings:time_crystal" }, "count": 2 },
            { "ingredient": { "item": "ae2lt:overload_singularity" }, "count": 2 },
            { "ingredient": { "item": "avaritia:neutron_pile" }, "count": 4 }
        ],
        "result": {
            "id": "minecraft:echo_shard",
            "count": 16
        },
        "totalEnergy": 163840000,
        "lightningCost": 64,
        "lightningTier": "high_voltage"
    }).id(prefix + "electromagnetic_railgun")
})