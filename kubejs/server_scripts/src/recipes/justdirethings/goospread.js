ServerEvents.recipes(event =>{
        const prefix = "anomaly:recipes/justdirethings/goospread/"
    event.custom({
        "type": "justdirethings:goospread",
        "craftingDuration": 2400,
        "id": "mekanism:block_lead",
        "input": {
            "Name": "mekanism:block_osmium"
        },
        "output": {
            "Name": "mekanism:block_lead"
        },
        "tierRequirement": 1
    }).id(prefix + "block_lead")
    event.custom({
        "type": "justdirethings:goospread",
        "craftingDuration": 2400,
        "id": "mekanism:block_charcoal",
        "input": {
            "Name": "minecraft:diamond_block"
        },
        "output": {
            "Name": "mekanism:block_charcoal"
        },
        "tierRequirement": 1
    }).id(prefix + "block_charcoal")
    event.custom({
        "type": "justdirethings:goospread",
        "craftingDuration": 2400,
        "id": "actuallyadditions:black_quartz_block",
        "input": {
            "Name": "ae2cs:ender_quartz_block"
        },
        "output": {
            "Name": "actuallyadditions:black_quartz_block"
        },
        "tierRequirement": 2
    }).id(prefix + "black_quartz_block")
    event.custom({
        "type": "justdirethings:goospread",
        "craftingDuration": 2400,
        "id": "minecraft:glowstone",
        "input": {
            "Name": "minecraft:redstone_block"
        },
        "output": {
            "Name": "minecraft:glowstone"
        },
        "tierRequirement": 2
    }).id(prefix + "glowstone")
    event.custom({
        "type": "justdirethings:goospread",
        "craftingDuration": 2400,
        "id": "avaritia:sculk_crafting_table",
        "input": {
            "Name": "avaritia:double_compressed_crafting_table"
        },
        "output": {
            "Name": "avaritia:sculk_crafting_table"
        },
        "tierRequirement": 3
    }).id(prefix + "sculk_crafting_table")
})
