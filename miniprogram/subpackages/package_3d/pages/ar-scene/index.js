const { createArScene } = require("../../engine/arScene")

Page({
  data: {
    effectId: "",
    status: "初始化中"
  },
  onLoad(query) {
    this.setData({ effectId: query.effect_id || "firework_001" })
  },
  onReady() {
    const query = wx.createSelectorQuery().in(this)
    query
      .select("#gl")
      .node()
      .exec((res) => {
        const canvas = res && res[0] && res[0].node
        if (!canvas) {
          this.setData({ status: "Canvas不可用" })
          return
        }
        this.scene = createArScene({
          canvas,
          effectId: this.data.effectId,
          onStatus: (status) => this.setData({ status })
        })
        this.scene.start()
      })
  },
  onUnload() {
    if (this.scene) this.scene.stop()
    this.scene = null
  },
  trigger() {
    if (this.scene) this.scene.triggerEffect()
  },
  leave() {
    wx.navigateBack()
  }
})

