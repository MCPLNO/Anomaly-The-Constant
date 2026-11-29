ServerEvents.recipes(event => {
    const prefix = "anomaly:recipes/ae2lt/lighting_transform/"
    event.custom({
        "type": "ae2lt:lightning_transform",
        "priority": 0,
        "inputs": [
            { "ingredient": { "item": "minecraft:lightning_rod" }, "count": 16 },
            { "ingredient": { "item": "powah:charged_snowball" }, "count": 16 },
            { "ingredient":{ "item": "minecraft:diamond"}, "count": 16 }
        ],
        "result": { 
            "count": 1, 
            "id": "ae2lt:lightning_simulation_room" 
        }
    }).id(prefix + "lightning_simulation_room")
})