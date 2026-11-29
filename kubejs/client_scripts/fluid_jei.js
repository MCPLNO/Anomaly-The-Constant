KubeJEIEvents.registerCategories(event => {
    const helpers = event.registration.jeiHelpers

    event.custom('anomaly:fluid_interaction', builder => {
        builder.icon = helpers.guiHelper.createDrawableItemStack('minecraft:lava_bucket')
        builder.background = helpers.guiHelper.createBlankDrawable(140, 40)
        builder.title = Text.translate('jei.anomaly.fluid_interaction.title')

        builder.recipeSetHandler = {
            setRecipe(builder, recipe, focuses) {
                builder.addInputSlot(10, 12).addItemStack('kubejs:fluix_fluid_bucket')
                builder.addOutputSlot(60, 12).addItemStack('mekanism:osmium_ore')
                builder.addInputSlot(110, 12).addItemStack('minecraft:lava_bucket')
            }
        }
    })
})

KubeJEIEvents.registerRecipes(event => {
    event.custom('anomaly:fluid_interaction').add({})
})