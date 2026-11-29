KubeJEIEvents.registerCategories(event => {
    const helpers = event.registration.jeiHelpers

    event.custom('anomaly:lottery', builder => {
        builder.icon = helpers.guiHelper.createDrawableItemStack('ae2cs:purified_energized_certus_quartz_crystal')
        builder.background = helpers.guiHelper.createBlankDrawable(140, 100) 
        builder.title = Text.translate('jei.anomaly.lottery.title')

        builder.recipeSetHandler = {
            setRecipe(builder, recipe, focuses) {
                builder.addInputSlot(10, 40).addItemStack('ae2cs:purified_energized_certus_quartz_crystal')
                let outputs = [
                    'minecraft:cobblestone',
                    'minecraft:gravel',
                    'minecraft:sand',
                    'minecraft:ghast_tear',
                    'justdirethings:time_crystal',
                    'ae2:singularity',
                    'minecraft:nether_star',
                    'ae2lt:overload_singularity',
                    'mekanism_extras:infinite_control_circuit'
                ]
                for (let i = 0; i < outputs.length; i++) {
                    let col = i % 3
                    let row = Math.floor(i / 3)
                    
                    let x = 50 + col * 25
                    let y = 20 + row * 25

                    builder.addOutputSlot(x, y).addItemStack(outputs[i])
                }
            }
        }
    })
})

KubeJEIEvents.registerRecipes(event => {
    event.custom('anomaly:lottery').add({}) 
})