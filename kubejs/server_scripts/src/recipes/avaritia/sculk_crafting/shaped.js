ServerEvents.recipes(event => {
    const prefix = "anomaly:recipes/avaritia/sculk_crafting/shaped"
    event.custom({
        "type": "avaritia:shaped_table",
        "key": {
            "A": { "item": "ae2:singularity" },
            "B": { "item": "ae2lt:overload_machine_frame" }
        },
        "pattern": [
            " A ",
            "ABA",
            " A "
        ],
        "result": {
            "count": 4,
            "id": "mekanismgenerators:fission_reactor_casing"
        },
        "tier": 1
    }).id(prefix + "fission_reactor_casing")
    event.custom({
        "type": "avaritia:shaped_table",
        "key": {
            "A": { "item": "ae2lt:overload_singularity" },
            "B": { "item": "mekanismgenerators:fission_reactor_casing" },
            "C": {"item":  "ae2lt:overload_machine_frame"}
        },
        "pattern": [
            "CAC",
            "ABA",
            "CAC"
        ],
        "result": {
            "count": 16,
            "id": "avaritia:neutron_collector"
        },
        "tier": 1
    }).id(prefix + "neutron_collector")
    event.custom({
        "type": "avaritia:shaped_table",
        "key": {
            "A": { "item": "avaritia:neutron_pile" },
            "B": { "item": "ae2cs:energized_fluix_crystal_seed" },
            "C": {"item":  "minecraft:echo_shard"}
        },
        "pattern": [
            "CAC",
            "ABA",
            "CAC"
        ],
        "result": {
            "count": 16,
            "id": "ae2cs:energized_certus_quartz_seed"
        },
        "tier": 1
    }).id(prefix + "energized_certus_quartz_seed")
})