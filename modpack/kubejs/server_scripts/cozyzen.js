// Cozy Zen world messages
// File: kubejs/server_scripts/cozy_messages.js

let lastSunriseDay = -1
let lastNightDay = -1
let wasRaining = false
let weatherInitialized = false

// Welcome the player once per world
PlayerEvents.loggedIn(event => {
  const player = event.player
  const welcomeKey = 'cozy_zen_received_welcome'

  if (player.persistentData.getBoolean(welcomeKey)) {
    return
  }

  player.persistentData.putBoolean(welcomeKey, true)

  // Small delay so the world finishes loading before displaying the message
  event.server.scheduleInTicks(40, () => {
    if (!player || !player.isAlive()) {
      return
    }

    player.tell(
      Text.of('')
        .append(Text.of('❀ ').color(0xFFD6A5))
        .append(Text.of(`Welcome ${player.username} to the Cozy Zen Modpack!`).color(0xF8C8DC))
        .append(Text.of(' ❀').color(0xA8D8EA))
    )

    player.tell(
      Text.of(
        'This is a relaxed, sandbox-style modpack where everything is at your own pace. There is no main questline, although some villagers may have quests for you!'
      ).color(0xE8DFF5)
    )

    player.tell(
      Text.of('The world is yours to explore, build, and enjoy ♡').color(0xCDEAC0)
    )
  })
})

// Sunrise, nightfall, and weather messages
ServerEvents.tick(event => {
  const server = event.server
  const level = server.overworld()

  if (!level) {
    return
  }

  const absoluteTime = level.dayTime()
  const time = absoluteTime % 24000
  const day = Math.floor(absoluteTime / 24000)
  const isRaining = level.isRaining()

  // Prevents a false "rain started" message when opening a world
  // that was already raining
  if (!weatherInitialized) {
    wasRaining = isRaining
    weatherInitialized = true
  }

  // Sunrise
  if (time === 0 && day !== lastSunriseDay) {
    lastSunriseDay = day

    server.tell(
      Text.of('')
        .append(Text.of('❀ ').color(0xFFD6A5))
        .append(Text.of('A gentle sunrise warms the land').color(0xF8C8DC))
        .append(Text.of(' ❀').color(0xA8D8EA))
    )
  }

  // Nightfall
  if (time === 13000 && day !== lastNightDay) {
    lastNightDay = day

    server.tell(
      Text.of('')
        .append(Text.of('☾ ').color(0xA0C4FF))
        .append(Text.of('The world grows quiet as night settles in').color(0xCDB4DB))
        .append(Text.of(' ☾').color(0xB8C0FF))
    )
  }

  // Rain started
  if (isRaining && !wasRaining) {
    wasRaining = true

    server.tell(
      Text.of('')
        .append(Text.of('☂ ').color(0x89CFF0))
        .append(Text.of('Soft rain begins to fall, bringing a calm hush').color(0xA0E7E5))
        .append(Text.of(' ☂').color(0xB4F8C8))
    )
  }

  // Rain stopped
  if (!isRaining && wasRaining) {
    wasRaining = false

    server.tell(
      Text.of('')
        .append(Text.of('༄ ').color(0xFFD6A5))
        .append(Text.of('The rain fades, leaving the air fresh and bright').color(0xF2F7B2))
        .append(Text.of(' ༄').color(0xCDEAC0))
    )
  }
})