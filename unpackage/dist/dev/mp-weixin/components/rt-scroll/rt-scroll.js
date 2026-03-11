"use strict";
const common_vendor = require("../../common/vendor.js");
const _sfc_main = {
  name: "rt-scroll",
  props: {
    // 切换展示格式
    styleType: {
      type: Number,
      default: 2
    },
    // 定义有几行,当styleType为2时有效
    rows: {
      type: Number,
      default: 2
    },
    // 列表长度
    lL: {
      type: Number,
      default: 0
    },
    // 是否显示滚动条
    is_scroll: {
      type: Boolean,
      default: true
    }
  },
  data() {
    return {
      sX: 0,
      //等比偏移量
      c_W: 0,
      //最外围容器宽度
      s_b_W: 0,
      //自定义滚动条盒子宽度
      s_W: 0
      //自定义滚动条移动盒子宽度
    };
  },
  methods: {
    scroll(e) {
      let {
        sX,
        s_b_W,
        s_W,
        c_W
      } = this.$data;
      let {
        // itemCount,
        styleType,
        rows,
        lL
      } = this.$props;
      if (styleType == 1) {
        rows = 1;
      }
      let nW = e.detail.scrollWidth;
      let nwl = nW / (lL / rows);
      let itemCount = c_W / nwl;
      let l = (lL - itemCount * rows) / rows;
      let nX = e.detail.scrollLeft;
      let sW = s_b_W - s_W + 2;
      sX = sW / (nwl * l / nX) + "rpx";
      this.sX = sX;
    }
  },
  mounted() {
    const query = common_vendor.index.createSelectorQuery().in(this);
    query.selectAll(".nav-box,.scroll-box,.scroll").boundingClientRect((data) => {
      this.c_W = data[0].width;
      this.s_b_W = data[1].width * 2;
      this.s_W = data[2].width * 2;
    }).exec();
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: common_vendor.n($props.styleType == 1 ? "navF" : "navG"),
    b: common_vendor.s($props.styleType == 2 ? `grid-template-rows: repeat(${$props.rows}, 1fr);` : ""),
    c: common_vendor.o((...args) => $options.scroll && $options.scroll(...args)),
    d: common_vendor.s("transform: translateX(" + $data.sX + ")"),
    e: $props.lL / $props.rows > $props.rows && $props.styleType == 2 || $props.is_scroll
  };
}
const Component = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render]]);
wx.createComponent(Component);
