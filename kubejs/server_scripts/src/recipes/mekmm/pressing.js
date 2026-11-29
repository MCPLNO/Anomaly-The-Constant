ServerEvents.recipes(event => {
    const prefix = "anomaly:recipes/mekmm/stamper/";
    event.custom({
        "type": "mekmm:pressing",
        "primary_input": {
            "count": 16,
            "item": "ae2cs:purified_energized_certus_quartz_crystal"
        },
        "secondary_input": {
            "count": 64,
            "item": "minecraft:echo_shard"
        },
        "tertiary_input": {
            "count": 32,
            "item": "mekanismgenerators:fission_reactor_casing"
        },
        "output": {
            "count": 1,
            "id": "mekmm:recycler"
        }
    }).id(prefix + "recycler");
    event.custom({
        "type": "mekmm:pressing",
        "primary_input": {
            "count": 16,
            "item": "ae2lt:ultimate_overload_core"
        },
        "secondary_input": {
            "count": 64,
            "item": "extendedcrafting:black_iron_ingot"
        },
        "tertiary_input": {
            "count": 32,
            "item": "mekanismgenerators:fission_reactor_casing"
        },
        "output": {
            "count": 1,
            "id": "ae2lt:overload_processing_factory"
        }
    }).id(prefix + "overload_processing_factory");
});