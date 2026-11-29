ServerEvents.recipes(event => {
        const prefix = "anomaly:recipes/mekmm/recycler/"
    event.custom({
        "type": "mekmm:recycler",
        "input": {
            "count": 1,
            "item": "avaritia:sculk_crafting_table"
        },
        "chance": 0.5,
        "output": {
            "count": 1,
            "id": "extendedcrafting:advanced_table"
        }
    }).id(prefix + "overload_processing_factory_from_assembly_chamber")

})
