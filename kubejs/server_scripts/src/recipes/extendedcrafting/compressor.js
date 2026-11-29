ServerEvents.recipes(event => {
    const prefix = "anomaly:recipes/extendedcrafting/compressor/"


    event.custom({
        "type": "extendedcrafting:compressor",
        "power_cost": 20000, 
        "ingredient": {
            "item": "avaritia:double_compressed_crafting_table",
            "count": 1000
        },
        "catalyst": {
            "item": "ae2lt:lightning_assembly_chamber"
        },
        "result": {
            "id": "avaritia:nether_crafting_table"
        }
    }).id(prefix + "nether_crafting_table")
    event.custom({
        "type": "extendedcrafting:compressor",
        "power_cost": 20000,
        "ingredient": {
            "item": "minecraft:lightning_rod",
            "count": 500
        },
        "catalyst": {
            "item": "ae2lt:lightning_assembly_chamber"
        },
        "result": {
            "id": "ae2lt:tesla_coil"
        }
    }).id(prefix + "tesla_coil")

})