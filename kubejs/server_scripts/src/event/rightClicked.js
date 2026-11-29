ItemEvents.rightClicked('ae2cs:purified_energized_certus_quartz_crystal', event => {
    let player = event.player
    let level = event.level
    let itemEntity = event.item

    if (event.hand !== 'main_hand') return
[]
    if (!player.isCreative()) {
        itemEntity.shrink(1)
    }

    try {
        level.playSound(null, player.x, player.y, player.z, 'minecraft:block.end_portal.spawn', 'players', 0.5, 1.5)
    } catch (e) {}

    player.tell(Text.translate('message.anomaly.draw.start'))

    let roll = Math.random() * 100
    let selectedId = 'minecraft:cobblestone'
    let amount = 1
    let rarity = 'trash'

    if (roll <= 0.000000001) {
        selectedId = 'mekanism_extras:infinite_control_circuit'
        rarity = 'mythic'
    } else if (roll <= 0.0000001) {
        selectedId = 'ae2lt:overload_singularity'
        rarity = 'legendary'
    } else if (roll <= 0.000001) {
        selectedId = 'ae2:singularity'
        rarity = 'legendary'
    } else if (roll <= 0.0001) {
        selectedId = 'minecraft:nether_star'
        rarity = 'legendary'
    } else if (roll <= 0.01) {
        selectedId = 'justdirethings:time_crystal'
        rarity = 'epic'
    } else if (roll <= 0.1) {
        selectedId = 'minecraft:ghast_tear'
        amount = Math.floor(Math.random() * 2) + 1
        rarity = 'rare'
    } else if (roll <= 0.000002) {
        selectedId = 'actuallyadditions:coffee_cup'
        rarity = 'ultra'
    } else {
        let trashPool = [
            { id: 'minecraft:cobblestone', min: 1, max: 5 },
            { id: 'minecraft:gravel', min: 1, max: 5 },
            { id: 'minecraft:sand', min: 1, max: 5 }
        ]
        let trash = trashPool[Math.floor(Math.random() * trashPool.length)]
        selectedId = trash.id
        amount = Math.floor(Math.random() * (trash.max - trash.min + 1)) + trash.min
        rarity = 'trash'
    }

    let itemStack = Item.of(selectedId, amount)
    player.give(itemStack)

    let itemName = itemStack.getHoverName()
    if (rarity === 'mythic') {
        player.tell(Text.translate('message.anomaly.draw.mythic', itemName))
        level.playSound(null, player.x, player.y, player.z, 'minecraft:ui.toast.challenge_complete', 'players', 1.0, 1.0)
    } else if (rarity === 'legendary') {
        player.tell(Text.translate('message.anomaly.draw.legendary', itemName))
        level.playSound(null, player.x, player.y, player.z, 'minecraft:entity.player.levelup', 'players', 1.0, 1.0)
    } else if (rarity === 'epic') {
        player.tell(Text.translate('message.anomaly.draw.epic', itemName))
        level.playSound(null, player.x, player.y, player.z, 'minecraft:entity.player.levelup', 'players', 1.0, 1.0)
    } else if (rarity === 'rare') {
        player.tell(Text.translate('message.anomaly.draw.rare', itemName))
    } else if (rarity === 'ultra') {
        player.tell(Text.translate('message.anomaly.draw.ultra'))
        level.playSound(null, player.x, player.y, player.z, 'minecraft:ui.toast.challenge_complete', 'players', 1.0, 1.0)
    } else {
        player.tell(Text.translate('message.anomaly.draw.trash', amount, itemName))
    }

    event.cancel()
})