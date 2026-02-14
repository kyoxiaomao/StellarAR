Page({
  data: {
    effects: [
      { effect_id: "firework_001", name: "基础烟花", type: "PARTICLE" },
      { effect_id: "lantern_001", name: "孔明灯", type: "MODEL_ANIMATION" },
      { effect_id: "dragon_001", name: "金龙纳福", type: "MODEL_ANIMATION" }
    ]
  },
  pick(e) {
    const effectId = e.currentTarget.dataset.id
    wx.navigateTo({
      url: `/subpackages/package_3d/pages/ar-scene/index?effect_id=${encodeURIComponent(effectId)}`
    })
  }
})

