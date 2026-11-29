ServerEvents.recipes(event => {
    const NS = 'anomaly:recipes/mekanism/reaction'
    const reaction = (itemOut, itemIn, fluidIn, gasIn, gasOut, id, ticks = 200) => {
        let r = event.recipes.mekanism.reaction(itemIn, fluidIn, gasIn).duration(ticks)
        if (itemOut) r.itemOutput(itemOut)
        if (gasOut) r.chemicalOutput(gasOut)
        r.id(`${NS}/${id}`)
    }
    reaction(
        "2x extendedae:entro_seed",
        "mekanism:ingot_osmium",
        "1000x kubejs:liquid_unknown",
        "100x kubejs:fluix_gas",
        "50x kubejs:certus_gas",
        "entro_seed",
        100
    )
    reaction(
        "16x powah:charged_snowball",
        "minecraft:lightning_rod",
        "1000x kubejs:liquid_unknown",
        "50x kubejs:chlorine",
        null,
        "charged_snowball",
        300
    )
    reaction(
        "mekanism:pellet_plutonium",
        "mekanism:dust_fluorite",
        "1000x minecraft:water",
        "1x mekanism:plutonium",
        "1x mekanism:spent_nuclear_waste",
        "pellet_plutonium",
        300
    )
    reaction(
        "mekanism:pellet_polonium",
        "mekanism:dust_fluorite",
        "1000x minecraft:water",
        "1x mekanism:polonium",
        "1x mekanism:spent_nuclear_waste",
        "pellet_polonium",
        300
    )
})