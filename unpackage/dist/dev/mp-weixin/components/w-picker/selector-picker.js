"use strict";
const common_vendor = require("../../common/vendor.js");
const _sfc_main = {
  props: {
    itemHeight: {
      type: String,
      default: "44px"
    },
    options: {
      type: [Array, Object],
      default() {
        return [];
      }
    },
    value: {
      type: String,
      default: ""
    },
    defaultType: {
      type: String,
      default: "label"
    },
    defaultProps: {
      type: Object,
      default() {
        return {
          label: "label",
          value: "value"
        };
      }
    }
  },
  data() {
    return {
      pickVal: []
    };
  },
  computed: {
    nodeKey() {
      return this.defaultProps.label;
    },
    nodeValue() {
      return this.defaultProps.value;
    },
    range() {
      return this.options;
    }
  },
  watch: {
    value(val) {
      if (this.options.length != 0) {
        this.initData();
      }
    },
    options(val) {
      this.initData();
    }
  },
  created() {
    if (this.options.length != 0) {
      this.initData();
    }
  },
  methods: {
    initData() {
      let dVal = this.value || "";
      let data = this.range;
      let pickVal = [0];
      let value, idx;
      if (this.defaultType == this.nodeValue) {
        value = data.find((v) => v[this.nodeValue] == dVal);
        idx = data.findIndex((v) => v[this.nodeValue] == dVal);
      } else {
        value = data.find((v) => v[this.nodeKey] == dVal);
        idx = data.findIndex((v) => v[this.nodeKey] == dVal);
      }
      pickVal = [idx != -1 ? idx : 0];
      this.$nextTick(() => {
        this.pickVal = pickVal;
      });
      if (this.defaultType == this.nodeValue) {
        this.$emit("change", {
          result: value ? value[this.nodeKey] : data[0][this.nodeKey],
          value: dVal || data[0][this.nodeKey],
          obj: value ? value : data[0]
        });
      } else {
        this.$emit("change", {
          result: dVal || data[0][this.nodeKey],
          value: value ? value[this.nodeValue] : data[0][this.nodeValue],
          obj: value ? value : data[0]
        });
      }
    },
    handlerChange(e) {
      let arr = [...e.detail.value];
      let pickVal = [arr[0] || 0];
      let data = this.range;
      let cur = data[arr[0]];
      this.$nextTick(() => {
        this.pickVal = pickVal;
      });
      this.$emit("change", {
        result: cur[this.nodeKey],
        value: cur[this.nodeValue],
        obj: cur
      });
    }
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: common_vendor.f($options.range, (item, index, i0) => {
      return {
        a: common_vendor.t(item[$options.nodeKey]),
        b: index
      };
    }),
    b: $props.itemHeight,
    c: $data.pickVal,
    d: common_vendor.o((...args) => $options.handlerChange && $options.handlerChange(...args))
  };
}
const Component = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render]]);
wx.createComponent(Component);
