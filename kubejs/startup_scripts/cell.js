StartupEvents.registry("item", event => {
    const colors = [
        "white", "orange", "magenta", "light_blue",
        "yellow", "lime", "pink", "gray",
        "light_gray", "cyan", "purple", "blue",
        "brown", "green", "red", "black"
    ]
    const cells = [
        { id: "lava_cell",             type: "custom_infinity_cell", bind: "fluidType", value: "minecraft:lava" },
        { id: "time_fluid_cell",       type: "custom_infinity_cell", bind: "fluidType", value: "justdirethings:time_fluid_source" },
        { id: "fluix_fluid_cell",      type: "custom_infinity_cell", bind: "fluidType", value: "kubejs:fluix_fluid" },
        { id: "blank_pattern_cell",    type: "custom_infinity_cell", bind: "itemType",  value: "ae2:blank_pattern" },
        { id: "pellet_antimatter_cell",type: "custom_infinity_cell", bind: "itemType",  value: "mekanism:pellet_antimatter" }
    ]

    cells.forEach(cell => {
        event.create(cell.id, cell.type)
            .texture(`kubejs:item/${cell.id}`)
            [cell.bind](cell.value)
            .cellModel(`kubejs:block/drive/${cell.id}`)
    })

    // 彩虹猪咪元件
    event.create("infinities_concrete_cell", "meinfinitycell:infinities_cell")
        .setName(Text.translatable("infinities_cell.kubejs.concrete"))
        .setKeys(KeyList.create().adds(keys => {
            colors.forEach(color => {
                keys.add(AEKeyHelper.item(`ae2lt:${color}_pigmee_framed_building_panel`))
            })
        }))
        .texture("kubejs:item/pigfumo_cell")
})