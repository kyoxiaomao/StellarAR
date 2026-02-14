function createRoomClient() {
  const listeners = new Set()
  return {
    send(msg) {
      listeners.forEach((fn) => fn(msg))
    },
    onMessage(fn) {
      if (typeof fn === "function") listeners.add(fn)
      return () => listeners.delete(fn)
    },
    close() {
      listeners.clear()
    }
  }
}

module.exports = { createRoomClient }

