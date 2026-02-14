const { createRoomClient } = require("../sync/roomClient")
const { createEffectRunner } = require("../effects/effectRunner")

function createArScene({ canvas, effectId, onStatus }) {
  const state = {
    canvas,
    effectId,
    onStatus: typeof onStatus === "function" ? onStatus : () => {},
    running: false,
    rafId: null,
    gl: null,
    room: null,
    runner: null
  }

  function setStatus(s) {
    state.onStatus(s)
  }

  function initGl() {
    const gl = state.canvas.getContext("webgl")
    if (!gl) return null
    gl.clearColor(0, 0, 0, 1)
    gl.clearDepth(1)
    gl.enable(gl.DEPTH_TEST)
    gl.depthFunc(gl.LEQUAL)
    return gl
  }

  function frame() {
    if (!state.running) return
    const gl = state.gl
    if (gl) {
      gl.viewport(0, 0, state.canvas.width, state.canvas.height)
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT)
    }
    if (state.runner) state.runner.tick()
    state.rafId = state.canvas.requestAnimationFrame(frame)
  }

  return {
    start() {
      if (state.running) return
      state.running = true
      setStatus("初始化渲染")
      state.gl = initGl()
      if (!state.gl) {
        setStatus("WebGL不可用")
        state.running = false
        return
      }
      setStatus("连接房间（占位）")
      state.room = createRoomClient()
      state.runner = createEffectRunner({ effectId: state.effectId, room: state.room })
      setStatus("运行中")
      frame()
    },
    stop() {
      state.running = false
      if (state.rafId != null) state.canvas.cancelAnimationFrame(state.rafId)
      state.rafId = null
      if (state.runner) state.runner.dispose()
      state.runner = null
      if (state.room) state.room.close()
      state.room = null
      state.gl = null
    },
    triggerEffect() {
      if (state.runner) state.runner.trigger()
    }
  }
}

module.exports = { createArScene }

