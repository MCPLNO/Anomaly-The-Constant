ServerEvents.recipes(event => {
    const perfix = "anomaly:recipes/avaritia/nether_crafting/shaped"
    event.custom({
        "type": "avaritia:shaped_table",
        "key": {
            "A": { "item": "justdirethings:celestigem" },
            "B": { "item": "justdirethings:ferricore_ingot" },
            "C": { "item": "justdirethings:time_crystal" },
            "D": { "item": "extendedcrafting:luminessence" },
            "E": { "item": "ae2:certus_quartz_crystal" },
            "F": { "item": "minecraft:nether_star" },
            "G": { "item": "ae2lt:overload_crystal" },
            "H": { "item": "ae2:fluix_crystal" }
        },
        "pattern": [
            "ABBBA",
            "BCDEB",
            "BDFDB",
            "BGDHB",
            "ABBBA"
        ],
        "result": {
            "count": 16,
            "id":"extendedcrafting:black_iron_ingot"
        },
        "tier": 2
    }).id(perfix + "black_iron_ingot")
})