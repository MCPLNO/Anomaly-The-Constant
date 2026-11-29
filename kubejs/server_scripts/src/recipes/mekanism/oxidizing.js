ServerEvents.recipes(event => {
    const NS = 'anomaly:recipes/mekanism/oxidizing'

    const oxidizing = (input, output, amount, id) => {
        event.custom({
            type: 'mekanism:oxidizing',
            input: { item: input },
            output: { id: output, amount: amount }
        }).id(`${NS}/${id}`)
    }

    oxidizing(  "ae2:certus_quartz_dust",     "kubejs:certus_gas",    40  , "certus_gas_from_dust"    )
    oxidizing(  "ae2:fluix_dust",             "kubejs:fluix_gas",     40  , "fluix_gas_from_dust"     )
    oxidizing(  "tiab:time_in_a_bottle",      "kubejs:time",           40  , "time_from_bottle"        )
    oxidizing(  "minecraft:soul_sand",      "kubejs:soul_residue",           40  , "soul_residue_from_soul_sand"        )
})
