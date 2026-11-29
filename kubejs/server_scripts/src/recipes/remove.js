ServerEvents.recipes(event => {
    event.remove({ id: 'extendedae:assembler/ex_pattern_provider' })
    event.remove({ id: 'mekanism:processing/steel/enriched_iron_to_dust' })
    event.remove({ id: 'mekanism:processing/lategame/plutonium_pellet/from_reaction' })
    event.remove({ id: 'mekanism:processing/lategame/polonium_pellet/from_reaction' })
    const itemsToRemove = [
"minecraft:diamond_pickaxe",
"minecraft:diamond_block",
"minecraft:crafting_table",
"minecraft:furnace",
"mekanismgenerators:heat_generator",
"minecraft:bucket",
'ae2cs:crystal_growth_chamber',
"ae2cs:crystal_pulverizer",
"minecraft:composter",
"ae2:condenser",
"mekmm:large_heat_generator",
"mekanism:metallurgic_infuser",
"minecraft:anvil",
"ae2:pattern_provider",
"ae2cs:simple_pattern_provider",
"ae2:molecular_assembler",
"ae2cs:crystal_aggregator",
"ae2:energy_acceptor",
"ae2:vibration_chamber",
"advanced_ae:reaction_chamber",
"mekanism:pressurized_reaction_chamber",
"extendedae:infinity_cobblestone_cell",
"extendedae:infinity_water_cell",
"mekmm:large_wind_generator",
"extendedae:entro_seed",
"mekanism:upgrade_speed",
"mekanism:upgrade_energy",
"actuallyadditions:atomic_reconstructor",
"actuallyadditions:iron_casing",
"minecraft:piston",
"ae2:inscriber",
"ae2omnicells:quantum_crafting_unit_block",
"justdirethings:gooblock_tier1",
"powah:dielectric_paste",
"powah:capacitor_basic",
"merequester:requester",
"tiab:time_in_a_bottle",
"powah:energizing_rod_starter",
"mekanism:chemical_infuser",
"mekanism:electrolytic_separator",
"mekanism:chemical_oxidizer",
"ae2:drive",
"extendedae_plus:basic_core",
"ae2lt:lightning_simulation_room",
"ae2lt:dye_base",
"actuallyadditions:display_stand",
"actuallyadditions:empowerer",
"minecraft:item_frame",
"ae2lt:lightning_collector",
"justdirethings:gooblock_tier2",
"actuallyadditions:ender_casing",
"mekanism:combiner",
"mekanism:chemical_injection_chamber",
"ae2lt:overload_machine_frame",
"justdirethings:gooblock_tier3",
"avaritia:neutron_collector",
"ae2lt:lightning_assembly_chamber",
"ae2lt:overload_processing_factory",
"mekmm:presser",
"mekmm:recycler",
"industrial_platform:industrial_platform",
"mekanism:energized_smelter",
"avaritia:sculk_crafting_table",
"extendedcrafting:advanced_table",
"extendedcrafting:compressor",
"extendedcrafting:black_iron_ingot",
"mekanismgenerators:fission_reactor_casing",
"mekanismgenerators:reactor_glass",
"mekanismgenerators:control_rod_assembly",
"mekanismgenerators:fission_fuel_assembly",
"mekanismgenerators:fission_reactor_port",
"mekanism:reprocessed_fissile_fragment",
"mekanism:thermal_evaporation_controller",
"mekanism:thermal_evaporation_valve",
"mekanism:basic_control_circuit"


    ]

    itemsToRemove.forEach(item => {
        try {
            Item.of(item)
            event.remove({ output: item })
        } catch (e) {
            console.log(`Item ${item} Does not exist; skip removal`)
        }
    })
    
})
