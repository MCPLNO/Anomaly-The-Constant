ServerEvents.recipes(event => {
    event.recipes.mekanism.combining(
        Item.of('actuallyadditions:solidified_experience', 64),
        Item.of('actuallyadditions:empowered_diamatine_crystal', 64),
        Item.of('ae2cs:purified_energized_fluix_crystal', 64)
    ).id('anomaly:combining/solidified_experience')
    const ores = [
        { block: "minecraft:iron_ore", dust: "mekanism:dust_iron" },
        { block: "minecraft:gold_ore", dust: "mekanism:dust_gold" },
        { block: "minecraft:copper_ore", dust: "mekanism:dust_copper" },
        { block: "mekanism:tin_ore", dust: "mekanism:dust_tin" },
        { block: "mekanism:osmium_ore", dust: "mekanism:dust_osmium" },
        { block: "mekanism:uranium_ore", dust: "mekanism:dust_uranium" },
        { block: "mekanism:lead_ore", dust: "mekanism:dust_lead" },
        { block: "minecraft:coal_ore", dust: "mekanism:dust_coal" },
        { block: "minecraft:diamond_ore", dust: "mekanism:dust_diamond" },
        { block: "minecraft:emerald_ore", dust: "mekanism:dust_emerald" },
        { block: "minecraft:redstone_ore", dust: "minecraft:redstone" },
        { block: "minecraft:lapis_ore", dust: "mekanism:dust_lapis_lazuli" },
        { block: "minecraft:nether_quartz_ore", dust: "mekanism:dust_quartz" },
        { block: "mekanism:fluorite_ore", dust: "mekanism:dust_fluorite" }
    ]

    ores.forEach(ore => {
        event.recipes.mekanism.combining(
            Item.of(ore.block, 1),
            Item.of('minecraft:cobblestone', 1),
            Item.of(ore.dust, 4)
        ).id(`anomaly:combining/${ore.block.split(':')[1]}_from_dust`)
    })
})