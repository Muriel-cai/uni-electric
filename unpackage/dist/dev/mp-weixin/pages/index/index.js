"use strict";
const common_vendor = require("../../common/vendor.js");
const rtScroll = () => "../../components/rt-scroll/rt-scroll.js";
const _sfc_main = {
  components: {
    rtScroll
  },
  data() {
    return {
      nvConfig: {
        title: "智能用电",
        color: "#000000",
        // bgColor: ('#6AECFF', '#99F0FC'),
        fixedAssist: {
          hide: true,
          bgColor: "#000"
        },
        transparent: {
          type: "content",
          initColor: "#6AECFF"
          // type:"content",//全透明为'content',背景透明不传或填'background'
          // anchor:200,//最终距离
        }
      },
      eqName: "切换设备",
      powerPic: "../../static/img/powerNum.png",
      alarmNumPic: "../../static/img/alarmsNum.png",
      notCoveredPic: "../../static/img/notCoveredPic.png",
      statisticsPic: "../../static/img/statisticsPic.png",
      eqItem: {
        img: "../../static/img/eqPic.png",
        name: "青岛巴士",
        online: 0,
        id: "454511132778",
        power: 2839,
        alarmNum: 10
      },
      lineData: [{
        name: "线路1",
        id: "546432121163",
        state: 1,
        //0 分闸 1 合闸
        leakage: 0,
        temp: 32.5,
        voltage: 220,
        electric: 12
      }],
      options1: [{
        text: "添加新设备",
        value: 1,
        checked: true
      }, {
        text: "扫一扫",
        value: 2
      }],
      sortShow: false,
      options2: [
        {
          text: "设备基本信息",
          value: 1,
          checked: true
        },
        {
          text: "配置网络设置",
          value: 2
        },
        {
          text: "修改设备时区和时间",
          value: 3
        },
        {
          text: "删除设备",
          value: 4
        }
      ]
    };
  },
  onPageScroll(e) {
    this.$refs.nv.pageScroll(e);
  },
  computed: {
    pageTop() {
      return parseInt(88 * common_vendor.index.getSystemInfoSync().windowWidth / 750) + common_vendor.index.getSystemInfoSync().statusBarHeight;
    }
  },
  onLoad() {
  },
  methods: {
    // setData(num, e) {
    // 	console.log(num, '测试方法', e)
    // 	uni.setStorage({
    // 		key:'id',
    // 		data: num,
    // 		success(){
    // 			console.log('存储成功！')
    // 		}
    // 	})
    // },
    toEqList() {
      common_vendor.index.navigateTo({
        url: "/pages/eqList/index"
      });
    },
    getEdit() {
      this.$refs.editBox.show();
      this.sortShow = true;
    },
    setAdd() {
      this.$nextTick(() => {
        console.log(this.$refs.editBox, "=this.$refs.ddmSort==");
      });
      this.$refs.ddmSort.show();
    },
    sortItemClick(e) {
      console.log(e, '@click="sortItemClick"', e.value);
      if (e.value === 1) {
        common_vendor.index.navigateTo({
          url: "/pages/eqList/addEq"
        });
      }
    },
    sortClose() {
    },
    toStatistics() {
      common_vendor.index.navigateTo({
        url: "/pages/statistics/index"
      });
    }
  }
};
if (!Array) {
  const _easycom_pyh_nv2 = common_vendor.resolveComponent("pyh-nv");
  const _easycom_fui_dropdown_menu2 = common_vendor.resolveComponent("fui-dropdown-menu");
  const _easycom_uni_col2 = common_vendor.resolveComponent("uni-col");
  const _easycom_uni_row2 = common_vendor.resolveComponent("uni-row");
  (_easycom_pyh_nv2 + _easycom_fui_dropdown_menu2 + _easycom_uni_col2 + _easycom_uni_row2)();
}
const _easycom_pyh_nv = () => "../../components/pyh-nv/pyh-nv.js";
const _easycom_fui_dropdown_menu = () => "../../components/firstui/fui-dropdown-menu/fui-dropdown-menu.js";
const _easycom_uni_col = () => "../../uni_modules/uni-row/components/uni-col/uni-col.js";
const _easycom_uni_row = () => "../../uni_modules/uni-row/components/uni-row/uni-row.js";
if (!Math) {
  (_easycom_pyh_nv + _easycom_fui_dropdown_menu + _easycom_uni_col + _easycom_uni_row)();
}
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: common_vendor.sr("nv", "1cf27b2a-0"),
    b: common_vendor.p({
      config: $data.nvConfig
    }),
    c: $options.pageTop + "px",
    d: common_vendor.t($data.eqName),
    e: common_vendor.o((...args) => $options.toEqList && $options.toEqList(...args)),
    f: common_vendor.o((...args) => $options.getEdit && $options.getEdit(...args)),
    g: common_vendor.sr("editBox", "1cf27b2a-1"),
    h: common_vendor.o(_ctx.tagItemClick),
    i: common_vendor.o(_ctx.tagClose),
    j: common_vendor.p({
      isCheckbox: false,
      minWidth: 350,
      radius: "15",
      background: "#000000",
      right: "0",
      size: 28,
      color: "#fff",
      splitLine: true,
      options: $data.options2,
      isMask: "true",
      maskBackground: "rgba(0,0,0,0.5)",
      direction: "down"
    }),
    k: common_vendor.o((...args) => $options.setAdd && $options.setAdd(...args)),
    l: common_vendor.sr("ddmSort", "1cf27b2a-2"),
    m: common_vendor.o(_ctx.tagClose),
    n: common_vendor.o($options.sortItemClick),
    o: common_vendor.p({
      isCheckbox: false,
      minWidth: 300,
      radius: "15",
      background: "#000000",
      right: "0",
      size: 28,
      color: "#fff",
      splitLine: true,
      options: $data.options1,
      isMask: "true",
      maskBackground: "rgba(0,0,0,0.5)",
      direction: "down"
    }),
    p: $data.eqItem.img,
    q: common_vendor.t($data.eqItem.name),
    r: common_vendor.t($data.eqItem.online > 0 ? "离线" : "在线"),
    s: common_vendor.n($data.eqItem.online > 0 ? "isHand" : "isSuit"),
    t: common_vendor.t($data.eqItem.id),
    v: $data.powerPic,
    w: common_vendor.t($data.eqItem.power),
    x: common_vendor.p({
      span: 12
    }),
    y: $data.alarmNumPic,
    z: common_vendor.t($data.eqItem.alarmNum),
    A: common_vendor.p({
      span: 12
    }),
    B: $data.notCoveredPic,
    C: $data.statisticsPic,
    D: common_vendor.o((...args) => $options.toStatistics && $options.toStatistics(...args)),
    E: common_vendor.f($data.lineData, (item, index, i0) => {
      return {
        a: common_vendor.t(item.name),
        b: common_vendor.t(item.id),
        c: common_vendor.t(item.leakage),
        d: index
      };
    }),
    F: common_vendor.t($data.eqItem.state > 0 ? "合闸" : "分闸 "),
    G: common_vendor.n($data.eqItem.state > 0 ? "isSerious" : "isSuit"),
    H: common_vendor.t($data.eqItem.state > 0 ? "已分闸" : "已合闸"),
    I: common_vendor.n($data.eqItem.state > 0 ? "isSuit" : "isSerious")
  };
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-1cf27b2a"]]);
_sfc_main.__runtimeHooks = 1;
wx.createPage(MiniProgramPage);
