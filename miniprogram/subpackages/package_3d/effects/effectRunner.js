function createEffectRunner({ effectId, room }) {
  const state = {
    effectId,
    room,
    tickCount: 0,
    unsub: null
  }

  if (room && typeof room.onMessage === "function") {
    state.unsub = room.onMessage(() => {})
  }

  function trigger() {
    if (!room || typeof room.send !== "function") return
    room.send({
      type: "EFFECT_TRIGGER",
      payload: {
        effect_id: effectId,
        trigger_ts: Date.now()
      }
    })
  }

  return {
    tick() {
      state.tickCount += 1
    },
    trigger,
    dispose() {
      if (state.unsub) state.unsub()
      state.unsub = null
    }
  }
}

module.exports = { createEffectRunner }

