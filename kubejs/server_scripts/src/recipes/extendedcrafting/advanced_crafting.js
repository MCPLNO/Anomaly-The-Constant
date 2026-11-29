ServerEvents.recipes(event => {
    const prefix = "anomaly:recipes/extendedcrafting/advanced_table/";
    event.custom({
        type: "extendedcrafting:shaped_table",
        tier: 2,
        pattern: [
            "ABBBA",
            "BDCDB",
            "BCFCB",
            "BDCDB",
            "ABBBA"
        ],
        key: {
            A: { item:"avaritia:neutron_pile" },
            B:{ item: "ae2:singularity"},
            C:{ item: "minecraft:nether_star"},
            D:{ item: "ae2lt:overload_singularity"},
            F:{ item: "ae2lt:lightning_simulation_room"}
        },
        result: { id: "extendedcrafting:compressor" }
    }).id(prefix + "compressor")
})
