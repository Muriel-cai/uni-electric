"use strict";
const common_vendor = require("../../common/vendor.js");
let domModule = null;
var platform = "h5";
platform = "mp";
const _sfc_main = {
  name: "pyh-nv",
  props: {
    config: {
      type: Object,
      default() {
        return {};
      }
    }
  },
  data() {
    return {
      nvConfig: this.config,
      title: getApp().globalData.NAME || "pyh-nv",
      show: getApp().globalData.hasOwnProperty("nvShow") ? this.config.model ? true : getApp().globalData.nvShow : true,
      sysncTitle: getApp().globalData.hasOwnProperty("sysncTitle") ? getApp().globalData.sysncTitle : true,
      currentPages: getCurrentPages().length || 1,
      home: getApp().globalData.HOME || "/pages/index/index",
      inputValue: "",
      showToTop: false,
      transparent: {
        initColor: "#ffffff",
        finishColor: "#000000",
        color: "#ffffff",
        opacity: 0
      },
      nvTabAcIndex: 0,
      deviceOrientation: "portrait",
      windowInfo: {
        width: common_vendor.index.getSystemInfoSync().windowWidth,
        height: common_vendor.index.getSystemInfoSync().windowHeight,
        statusBarHeight: common_vendor.index.getSystemInfoSync().statusBarHeight
      },
      nvBoxRect: {
        wait: true,
        top: 0,
        // left:0,
        width: common_vendor.index.getSystemInfoSync().windowWidth
      },
      style: ""
    };
  },
  watch: {
    config: {
      handler(newObj, oldObj) {
        this.initConfig(newObj);
      },
      immediate: true,
      deep: true
    }
  },
  computed: {
    mainColor() {
      return this.nvConfig.mainColor || getApp().globalData.mainColor || "#2b9939";
    },
    getImgMode() {
      return (style) => {
        if (style && style.indexOf("height") > -1 && style.indexOf("width") > -1) {
          return "aspectFill";
        } else if (style && style.indexOf("height") > -1) {
          return "heightFix";
        } else {
          return "widthFix";
        }
      };
    },
    statusHeight() {
      var statusBarHeight = this.nvConfig.model ? 0 : this.windowInfo.statusBarHeight;
      return statusBarHeight + "px";
    },
    navigatorHeight() {
      var statusBarHeight = this.nvConfig.model ? 0 : this.windowInfo.statusBarHeight;
      var windowWidth = this.deviceOrientation == "portrait" && this.windowInfo.width > 960 ? 375 : this.windowInfo.width;
      return parseInt(88 * windowWidth / 750) + statusBarHeight;
    },
    //导航栏内容组件高度
    nvComponentHeight() {
      let sysPlatform = common_vendor.index.getSystemInfoSync().platform;
      if (sysPlatform == "windows" || sysPlatform == "mac")
        return parseInt(60 * this.windowInfo.width / 750);
      let rect = common_vendor.index.getMenuButtonBoundingClientRect();
      return this.nvConfig.model ? parseInt(60 * this.windowInfo.width / 750) : rect.height;
    },
    //导航栏内容宽度
    nvContentRight() {
      let sysPlatform = common_vendor.index.getSystemInfoSync().platform;
      if (sysPlatform == "windows" || sysPlatform == "mac")
        return parseInt(20 * this.windowInfo.width / 750);
      let rect = common_vendor.index.getMenuButtonBoundingClientRect();
      return (this.nvConfig.model ? 0 : this.windowInfo.width - rect.right + rect.width) + parseInt(20 * this.windowInfo.width / 750);
    },
    //导航栏内容底部定位
    nvContentBottom() {
      let sysPlatform = common_vendor.index.getSystemInfoSync().platform;
      if (sysPlatform == "windows" || sysPlatform == "mac")
        return 0;
      let rect = common_vendor.index.getMenuButtonBoundingClientRect();
      return this.nvConfig.model ? 0 : (parseInt(88 * this.windowInfo.width / 750) - rect.height) / 2 - (rect.top - this.windowInfo.statusBarHeight);
    },
    //安全区域高度
    safeArea() {
      return this.nvConfig.safeArea || common_vendor.index.getSystemInfoSync().safeArea.height;
    },
    nvTitleStyle() {
      let style = {};
      if (this.nvConfig.btn && this.nvConfig.btn.length > 1) {
        style.padding = "0 " + (80 + 80 * (this.nvConfig.btn.length - 1)) + "rpx";
      }
      return style;
    },
    //固定定位判断
    isFixed() {
      let position = this.nvConfig.position || {
        type: "fixed"
      };
      if (typeof position == "string")
        position = {
          type: position
        };
      if (!position.type)
        position.type = "fixed";
      return this.nvConfig.transparent || position.type == "fixed" || position.type == "absolute";
    },
    //判断分享页
    isSharePage() {
      return this.currentPages == 1;
    },
    //安卓微信
    androidwx() {
      if (this.nvConfig.checkAndroidwx && platform == "mp" && common_vendor.index.getSystemInfoSync().platform.indexOf("ios") == -1) {
        return true;
      } else {
        return false;
      }
    },
    //获取字体色
    getTxtColor() {
      return (this.nvConfig.transparent && this.nvConfig.transparent.initColor ? this.transparent.color : "") || this.nvConfig.color || "";
    },
    //获取/转换背景色
    getBgColor() {
      var that = this;
      if (this.nvConfig.bgImage) {
        return "transparent";
      } else if (this.nvConfig.bgColor && (this.nvConfig.bgColor.indexOf("gradient") > -1 || this.nvConfig.bgColor == "transparent")) {
        return this.nvConfig.bgColor;
      } else {
        return this.nvConfig.bgColor || this.nvConfig.transparent ? "rgba(" + getRgbString() + "," + (this.nvConfig.transparent && this.nvConfig.transparent.type != "content" ? this.transparent.opacity : 1) + ")" : "#ffffff";
      }
      function getRgbString() {
        var bgColor = that.nvConfig.bgColor || "#ffffff", returnString = "";
        if (bgColor.indexOf(",") > -1) {
          returnString = bgColor.split("(")[1].replace(")", "").split(",").slice(0, 3).join(",");
        } else {
          if (bgColor.length == 4)
            bgColor = bgColor + bgColor.charAt(bgColor.length - 1) + bgColor.charAt(
              bgColor.length - 1
            ) + bgColor.charAt(bgColor.length - 1);
          var string = bgColor.replace("#", "");
          returnString = parseInt(string.substring(0, 2), 16) + "," + parseInt(string.substring(2, 4), 16) + "," + parseInt(string.substring(4, 6), 16);
        }
        return returnString;
      }
    }
  },
  created() {
  },
  mounted() {
    if (this.nvConfig.color && !this.nvConfig.model) {
      var obj = {
        frontColor: this.nvConfig.color,
        backgroundColor: this.nvConfig.bgColor || "#ffffff"
      };
      common_vendor.index.setNavigationBarColor(obj);
    }
    if (this.nvConfig.transparent && this.nvConfig.transparent.initColor && !this.nvConfig.model) {
      var obj = {
        frontColor: this.transparent.initColor,
        backgroundColor: this.nvConfig.bgColor || "#ffffff"
      };
      common_vendor.index.setNavigationBarColor(obj);
    }
    if (this.nvConfig.transparent && platform == "h5") {
      window.pageYOffset != 0 && this.pageScroll({
        scrollTop: window.pageYOffset
      });
    }
    if (platform == "h5" && !this.nvConfig.model) {
      let setDocTitle = function(t) {
        document.title = t;
        var i = document.createElement("iframe");
        i.style.display = "none";
        i.onload = function() {
          setTimeout(function() {
            i.remove();
          }, 9);
        };
        document.body.appendChild(i);
      };
      if (this.nvConfig.hasOwnProperty("title")) {
        if (!document.title && !this.sysncTitle) {
          common_vendor.index.setNavigationBarTitle({
            title: this.title
          });
          setDocTitle(this.title);
        }
        this.title = this.nvConfig.title;
        if (this.sysncTitle && this.title) {
          common_vendor.index.setNavigationBarTitle({
            title: this.title
          });
          setDocTitle(this.title);
        }
      } else if (this.sysncTitle && document.title != this.title) {
        common_vendor.index.setNavigationBarTitle({
          title: this.title
        });
        setDocTitle(this.title);
      }
      if (!document.title || document.title == "pyh-nv" || document.title == "加载中")
        setTimeout(() => {
          if (getApp().globalData.NAME) {
            common_vendor.index.setNavigationBarTitle({
              title: getApp().globalData.NAME
            });
            setDocTitle(getApp().globalData.NAME);
          }
        }, 200);
    }
    this.getNvBoxRect();
  },
  onUnload() {
    common_vendor.index.offWindowResize();
  },
  expose: ["setStyle", "pageScroll"],
  methods: {
    initConfig(config) {
      this.nvConfig = config;
      if (config.windowInfo)
        this.windowInfo = Object.assign(this.windowInfo, config.windowInfo);
      if (config.hasOwnProperty("show"))
        this.show = config.show;
      if (config.hasOwnProperty("sysncTitle"))
        this.sysncTitle = config.sysncTitle;
      if (config.search && config.search.value && config.search.value != this.inputValue) {
        this.inputValue = config.search.value;
        if (config.search.input)
          this.$emit("nvInput", {
            detail: {
              value: config.search.value
            }
          });
      }
      if (config.transparent) {
        if (config.transparent.reverse)
          this.transparent.opacity = 1;
        if (config.transparent.initColor) {
          var initColor = config.transparent.initColor, finishColor = config.color || "#000000";
          if (initColor.indexOf("#") > -1 && initColor.length == 4) {
            initColor = initColor + initColor.charAt(initColor.length - 1) + initColor.charAt(initColor.length - 1) + initColor.charAt(initColor.length - 1);
          }
          if (finishColor.indexOf("#") > -1 && finishColor.length == 4) {
            finishColor = finishColor + finishColor.charAt(finishColor.length - 1) + finishColor.charAt(
              finishColor.length - 1
            ) + finishColor.charAt(finishColor.length - 1);
          }
          if (!((initColor == "#000000" || initColor == "#ffffff") && (finishColor == "#000000" || finishColor == "#ffffff"))) {
            console.log("状态栏颜色只支持，#000000或#ffffff");
          }
          this.transparent.initColor = initColor;
          this.transparent.color = initColor;
          this.transparent.finishColor = finishColor;
        }
      }
      if (config.tabArr && config.tabArr) {
        let acIndex = 0;
        config.tabArr.forEach((item, index) => {
          if (item.active)
            acIndex = index;
        });
        this.nvTabAcIndex = acIndex;
      }
      if (!config.windowInfo) {
        this.deviceOrientation = common_vendor.index.getSystemInfoSync().deviceOrientation;
        common_vendor.index.onWindowResize((res) => {
          this.windowInfo.width = res.size.windowWidth;
          this.windowInfo.height = res.size.windowHeight;
          if (this.deviceOrientation != res.deviceOrientation)
            this.deviceOrientation = res.deviceOrientation;
        });
      }
      let back = {
        hide: Boolean(this.nvConfig.hideback),
        customEvent: Boolean(this.nvConfig.backpress),
        iconForce: Boolean(this.nvConfig.closeCheckback)
      };
      if (this.nvConfig.back) {
        if (!this.nvConfig.back.hasOwnProperty("hide"))
          this.nvConfig.back.hide = back.hide;
        if (!this.nvConfig.back.hasOwnProperty("customEvent"))
          this.nvConfig.back.customEvent = back.customEvent;
        if (!this.nvConfig.back.hasOwnProperty("iconForce"))
          this.nvConfig.back.iconForce = back.iconForce;
      } else {
        this.nvConfig.back = back;
      }
    },
    setStyle(object) {
      var style = "";
      for (var i in object) {
        style += i + ":" + object[i] + ";";
      }
      this.style = style;
    },
    nvSlotTap(e) {
      this.$emit("nvSlotTap");
    },
    nvLogoTap(e) {
      var url = this.nvConfig.logo.url;
      this.$emit("nvLogoTap");
      url && common_vendor.index.reLaunch({
        url
      });
    },
    nvAddressTap(e) {
      this.$emit("nvAddressTap");
    },
    nvInputTap(e) {
      this.$emit("nvInputTap", this.nvConfig.search);
      this.$emit("searchTap", this.nvConfig.search);
      if (this.nvConfig.search.url || this.nvConfig.search.linkType) {
        this.linkTo({
          currentTarget: {
            dataset: {
              url: this.nvConfig.search.url,
              type: this.nvConfig.search.linkType || ""
            }
          }
        });
      }
    },
    inputChange(e) {
      this.inputValue = e.detail.value;
      if (this.nvConfig.type == "search" && this.nvConfig.search.input)
        this.$emit("nvInput", e);
    },
    inputClear(e) {
      this.inputValue = "";
      if (this.nvConfig.type == "search" && this.nvConfig.search.input)
        this.$emit("nvInput", e);
    },
    formSubmit(e) {
      var e = {
        detail: {
          value: this.inputValue
        }
      };
      this.$emit("nvFormSubmit", e);
    },
    nvBtnTap(e) {
      var e = {
        type: e.currentTarget.dataset.type,
        index: parseInt(e.currentTarget.dataset.index)
      };
      this.$emit("nvBtnTap", e);
    },
    nvTabTap(e) {
      let index = parseInt(e.currentTarget.dataset.index);
      this.nvTabAcIndex = index;
      this.$emit("nvTabTap", {
        index
      });
    },
    toTopTap(e) {
      this.showToTop = false;
      common_vendor.index.pageScrollTo({
        scrollTop: 0,
        duration: this.nvConfig.toTop.duration || (this.nvConfig.toTop.duration === 0 ? 0 : 300)
      });
      this.$emit("nvToTop");
    },
    pageScroll(e = {
      scrollTop: 0
    }) {
      if (!this.nvConfig.transparent)
        return;
      var anchor = this.navigatorHeight;
      if (this.nvConfig.transparent.anchor)
        anchor = this.nvConfig.transparent.anchor;
      var op = parseFloat(parseFloat(e.scrollTop / anchor).toFixed(1));
      if (this.nvConfig.transparent.reverse)
        op = parseFloat(parseFloat(1 - op).toFixed(1));
      let judgment = this.nvConfig.transparent.reverse ? op < 0.5 : op >= 0.5;
      this.transparent.opacity = e.scrollTop <= anchor ? op : this.nvConfig.transparent.reverse ? 0 : 1;
      if (this.nvConfig.transparent.initColor) {
        this.transparent.color = judgment ? this.transparent.finishColor : this.transparent.initColor;
        common_vendor.index.setNavigationBarColor({
          frontColor: this.transparent.color,
          backgroundColor: this.nvConfig.bgColor || "#ffffff"
        });
      }
      if (this.nvConfig.toTop) {
        if (this.showToTop && e.scrollTop < this.safeArea) {
          this.showToTop = false;
        }
        if (!this.showToTop && e.scrollTop >= this.safeArea) {
          this.showToTop = true;
        }
      }
    },
    nvBackTap() {
      if (this.nvConfig.back && this.nvConfig.back.customEvent) {
        this.$emit("nvBackTap", this.nvConfig.back);
        this.$emit("backTap", this.nvConfig.back);
      } else {
        this.linkTo({
          currentTarget: {
            dataset: {
              type: "navigateBack"
            }
          }
        });
      }
    },
    linkTo(e) {
      var url = e.currentTarget.dataset.url, type = e.currentTarget.dataset.type, isInput = e.currentTarget.dataset.isInput;
      if (isInput && this.nvConfig.type == "search" && this.nvConfig.search && this.nvConfig.search.input) {
        return;
      }
      if (this.$nv) {
        this.$nv(url, type);
      } else {
        if (!url && !type)
          return;
        if (url == "/" || url == ".")
          return;
        if (typeof url == "object") {
          common_vendor.index.navigateTo(url);
          return;
        }
        if (typeof url == "number") {
          if (this.currentPages == 1) {
            common_vendor.index.reLaunch({
              url: this.home
            });
          } else {
            common_vendor.index.navigateBack({
              delta: Math.abs(url || 1)
            });
          }
          return;
        }
        if (type) {
          if (type.indexOf("ab") > -1) {
            common_vendor.index.switchTab({
              url
            });
          } else if (type == "-1" || type.indexOf("redirect") > -1 || type.indexOf("rep") > -1) {
            common_vendor.index.redirectTo({
              url
            });
          } else if (type.indexOf("aunch") > -1) {
            common_vendor.index.reLaunch({
              url
            });
          } else if (type.indexOf("ack") > -1) {
            if (this.currentPages == 1) {
              common_vendor.index.reLaunch({
                url: this.home
              });
            } else {
              common_vendor.index.navigateBack();
            }
          } else {
            common_vendor.index.navigateTo({
              url
            });
          }
        } else {
          if (url.indexOf("/") == 0 || url.indexOf(".") == 0) {
            common_vendor.index.navigateTo({
              url
            });
          } else {
            if (url.indexOf("?") > 0) {
              url += "&platform=" + platform;
            } else {
              url += "?platform=" + platform;
            }
            if (platform == "h5") {
              top.location.href = url;
            } else if (platform == "app") {
              plus.runtime.openUrl(url);
            } else {
              common_vendor.index.navigateTo({
                url: "/pages/other/webview/webview?src=" + url.replace("?", "&")
              });
            }
          }
        }
      }
    },
    async getNvBoxRect() {
      let that = this, view = {
        top: 0,
        // left:0,
        width: this.windowInfo.width
      };
      let position = this.nvConfig.position || {
        type: "fixed"
      };
      if (typeof position == "string")
        position = {
          type: position
        };
      if (!position.type)
        position.type = "fixed";
      if (this.nvConfig.model) {
        if (position.hasOwnProperty("top")) {
          this.nvBoxRect = Object.assign(view, {
            wait: false,
            top: position.top
          });
          return;
        }
      } else {
        this.nvBoxRect = Object.assign(view, {
          wait: false,
          top: position.top || 0
        });
        return;
      }
      function getNvBoxRect() {
        return new Promise((resolve, reject) => {
          try {
            if (domModule)
              ;
            else {
              common_vendor.index.createSelectorQuery().in(that).select(".pyh-nv-box").boundingClientRect(
                (data) => {
                  resolve(data);
                }
              ).exec();
            }
          } catch (e) {
            reject(view);
          }
        });
      }
      view = await getNvBoxRect();
      this.nvBoxRect = view;
    }
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return common_vendor.e({
    a: $data.show
  }, $data.show ? common_vendor.e({
    b: $options.isFixed && !($data.nvConfig.fixedAssist && $data.nvConfig.fixedAssist.hide)
  }, $options.isFixed && !($data.nvConfig.fixedAssist && $data.nvConfig.fixedAssist.hide) ? {
    c: common_vendor.s({
      "height": $options.navigatorHeight + "px"
    }),
    d: common_vendor.s({
      "background": $data.nvConfig.fixedAssist && $data.nvConfig.fixedAssist.bgColor || ""
    })
  } : {}, {
    e: $data.nvConfig.bgImage && ($data.nvConfig.model ? !$data.nvBoxRect.wait : true)
  }, $data.nvConfig.bgImage && ($data.nvConfig.model ? !$data.nvBoxRect.wait : true) ? {
    f: $data.nvConfig.bgImage,
    g: common_vendor.s({
      "position": $options.isFixed ? "fixed" : "absolute"
    }),
    h: common_vendor.s({
      "top": $data.nvConfig.model ? $data.nvBoxRect.top + "px" : 0
    }),
    i: common_vendor.s({
      "width": $data.windowInfo.width + "px",
      "height": $options.navigatorHeight + "px"
    })
  } : {}, {
    j: $data.nvConfig.model ? !$data.nvBoxRect.wait : true
  }, ($data.nvConfig.model ? !$data.nvBoxRect.wait : true) ? common_vendor.e({
    k: common_vendor.s({
      "height": $options.navigatorHeight + "px"
    }),
    l: $data.nvConfig.type == "slot"
  }, $data.nvConfig.type == "slot" ? {
    m: common_vendor.n({
      "androidwx": $options.androidwx
    }),
    n: common_vendor.n({
      "nvContentTop": $data.nvConfig.componentsFlex && $data.nvConfig.componentsFlex == "top"
    }),
    o: common_vendor.n({
      "nvContentBottom": $data.nvConfig.componentsFlex && $data.nvConfig.componentsFlex == "bottom"
    }),
    p: common_vendor.o((...args) => $options.nvSlotTap && $options.nvSlotTap(...args))
  } : $data.nvConfig.type == "logo" ? common_vendor.e({
    r: $data.nvConfig.logo.src ? $data.nvConfig.logo.src : "/static/logo.png",
    s: common_vendor.s($data.nvConfig.logo.style),
    t: $options.getImgMode($data.nvConfig.logo.style),
    v: common_vendor.o((...args) => $options.nvLogoTap && $options.nvLogoTap(...args)),
    w: $data.nvConfig.btn && $data.nvConfig.btn.length > 0
  }, $data.nvConfig.btn && $data.nvConfig.btn.length > 0 ? {
    x: common_vendor.f($data.nvConfig.btn, (b, n, i0) => {
      return common_vendor.e({
        a: b.icon
      }, b.icon ? common_vendor.e({
        b: b.icon,
        c: b.text
      }, b.text ? {
        d: common_vendor.t(b.text)
      } : {}, {
        e: b.badge && b.badge.text
      }, b.badge && b.badge.text ? {
        f: common_vendor.t(b.badge.text),
        g: common_vendor.s(b.badge.style || "")
      } : {}, {
        h: common_vendor.o((...args) => $options.nvBtnTap && $options.nvBtnTap(...args), n),
        i: n,
        j: b.type,
        k: common_vendor.s(b.style || "")
      }) : b.text ? common_vendor.e({
        m: common_vendor.t(b.text),
        n: b.badge && b.badge.text
      }, b.badge && b.badge.text ? {
        o: common_vendor.t(b.badge.text),
        p: common_vendor.s(b.badge.style || "")
      } : {}, {
        q: common_vendor.o((...args) => $options.nvBtnTap && $options.nvBtnTap(...args), n),
        r: n,
        s: b.type,
        t: common_vendor.s(b.style || {
          color: $options.getTxtColor
        })
      }) : {}, {
        l: b.text,
        v: n
      });
    })
  } : {}, {
    y: common_vendor.n({
      "androidwx": $options.androidwx
    }),
    z: common_vendor.n({
      "nvContentTop": $data.nvConfig.componentsFlex && $data.nvConfig.componentsFlex == "top"
    }),
    A: common_vendor.n({
      "nvContentBottom": $data.nvConfig.componentsFlex && $data.nvConfig.componentsFlex == "bottom"
    })
  }) : $data.nvConfig.type == "search" ? common_vendor.e({
    C: $data.nvConfig.logo && !$data.nvConfig.address
  }, $data.nvConfig.logo && !$data.nvConfig.address ? {
    D: $data.nvConfig.logo.src ? $data.nvConfig.logo.src : "/static/logo.png",
    E: common_vendor.s($data.nvConfig.logo.style),
    F: $options.getImgMode($data.nvConfig.logo.style),
    G: common_vendor.o((...args) => $options.nvLogoTap && $options.nvLogoTap(...args))
  } : {}, {
    H: $data.nvConfig.address
  }, $data.nvConfig.address ? common_vendor.e({
    I: $data.nvConfig.address.type && $data.nvConfig.address.type == "slot"
  }, $data.nvConfig.address.type && $data.nvConfig.address.type == "slot" ? {} : {
    J: common_vendor.t($data.nvConfig.address[$data.nvConfig.address.fields || "province"] || "广东省"),
    K: $data.nvConfig.address.color || "",
    L: common_vendor.n({
      "nvSBoxFlex": $data.nvConfig.componentsFlex && ($data.nvConfig.componentsFlex == "top" || $data.nvConfig.componentsFlex == "bottom")
    }),
    M: common_vendor.s({
      "width": $data.nvConfig.address.width || "144rpx"
    }),
    N: common_vendor.s({
      "background": $data.nvConfig.address.bgColor || ""
    }),
    O: common_vendor.s({
      "margin-right": Boolean($data.nvConfig.address.bgColor || "") ? "20rpx" : "0"
    }),
    P: common_vendor.s({
      "color": $data.nvConfig.address.color || ""
    }),
    Q: common_vendor.o((...args) => $options.nvAddressTap && $options.nvAddressTap(...args))
  }) : {}, {
    R: $data.nvConfig.search.icon && !$data.nvConfig.search.icon.hide
  }, $data.nvConfig.search.icon && !$data.nvConfig.search.icon.hide ? {
    S: $data.nvConfig.search.icon ? $data.nvConfig.search.icon.size || 18 : 18,
    T: ($data.nvConfig.search.icon ? $data.nvConfig.search.icon.color || "" : "") || $data.nvConfig.search.color || ""
  } : {}, {
    U: $data.inputValue,
    V: $data.nvConfig.search.focus,
    W: $data.nvConfig.search.placeholder,
    X: !$data.nvConfig.search.input,
    Y: common_vendor.o((...args) => $options.inputChange && $options.inputChange(...args)),
    Z: common_vendor.o((...args) => $options.formSubmit && $options.formSubmit(...args)),
    aa: $data.nvConfig.search.confirmType || "search",
    ab: $data.nvConfig.search.placeholderStyle || "",
    ac: $data.nvConfig.search.color || "",
    ad: $data.inputValue
  }, $data.inputValue ? {
    ae: common_vendor.o((...args) => $options.inputClear && $options.inputClear(...args)),
    af: $data.nvConfig.search.color || ""
  } : {}, {
    ag: !$data.nvConfig.search.input
  }, !$data.nvConfig.search.input ? {} : {}, {
    ah: common_vendor.n({
      "nvSBoxFlex": $data.nvConfig.componentsFlex && ($data.nvConfig.componentsFlex == "top" || $data.nvConfig.componentsFlex == "bottom")
    }),
    ai: common_vendor.s({
      "background": $data.nvConfig.search.bgColor || $data.nvConfig.componentBgColor || ""
    }),
    aj: common_vendor.s({
      "border": $data.nvConfig.search.border || ""
    }),
    ak: common_vendor.o((...args) => $options.nvInputTap && $options.nvInputTap(...args)),
    al: $data.nvConfig.search.btn && $data.nvConfig.search.input
  }, $data.nvConfig.search.btn && $data.nvConfig.search.input ? {
    am: common_vendor.t($data.nvConfig.search.btn.text || "搜索"),
    an: common_vendor.o((...args) => $options.formSubmit && $options.formSubmit(...args)),
    ao: common_vendor.s($data.nvConfig.search.btn.style || "background:" + $options.mainColor)
  } : {}, {
    ap: $options.nvComponentHeight + "px",
    aq: $data.nvConfig.btn && $data.nvConfig.btn.length > 0
  }, $data.nvConfig.btn && $data.nvConfig.btn.length > 0 ? {
    ar: common_vendor.f($data.nvConfig.btn, (b, n, i0) => {
      return common_vendor.e({
        a: b.icon
      }, b.icon ? common_vendor.e({
        b: b.icon,
        c: b.text
      }, b.text ? {
        d: common_vendor.t(b.text)
      } : {}, {
        e: b.badge && b.badge.text
      }, b.badge && b.badge.text ? {
        f: common_vendor.t(b.badge.text),
        g: common_vendor.s(b.badge.style || "")
      } : {}, {
        h: common_vendor.o((...args) => $options.nvBtnTap && $options.nvBtnTap(...args), n),
        i: n,
        j: b.type,
        k: common_vendor.s(b.style || "")
      }) : b.text ? common_vendor.e({
        m: common_vendor.t(b.text),
        n: b.badge && b.badge.text
      }, b.badge && b.badge.text ? {
        o: common_vendor.t(b.badge.text),
        p: common_vendor.s(b.badge.style || "")
      } : {}, {
        q: common_vendor.o((...args) => $options.nvBtnTap && $options.nvBtnTap(...args), n),
        r: n,
        s: b.type,
        t: common_vendor.s(b.style || {
          color: $options.getTxtColor
        })
      }) : {}, {
        l: b.text,
        v: n
      });
    }),
    as: common_vendor.n({
      "componentsFlex": $data.nvConfig.componentsFlex
    })
  } : {}, {
    at: common_vendor.n({
      "nvHadBack": !($data.nvConfig.back && $data.nvConfig.back.hide)
    }),
    av: common_vendor.n({
      "nvContentTop": $data.nvConfig.componentsFlex && $data.nvConfig.componentsFlex == "top"
    }),
    aw: common_vendor.n({
      "nvContentBottom": $data.nvConfig.componentsFlex && $data.nvConfig.componentsFlex == "bottom"
    })
  }) : common_vendor.e({
    ax: $data.nvConfig.tabArr && $data.nvConfig.tabArr.length > 0
  }, $data.nvConfig.tabArr && $data.nvConfig.tabArr.length > 0 ? {
    ay: common_vendor.f($data.nvConfig.tabArr, (t, i, i0) => {
      return {
        a: common_vendor.t(t.title),
        b: common_vendor.n($data.nvTabAcIndex == i ? "nTTxt-ac" : "nTTxt"),
        c: $data.nvTabAcIndex == i ? $options.mainColor : $options.getTxtColor,
        d: common_vendor.n($data.nvTabAcIndex == i ? "nTLine-ac" : "nTLine"),
        e: $data.nvTabAcIndex == i ? $options.mainColor : $options.getTxtColor,
        f: common_vendor.n({
          "nvTabHide": t.hide
        }),
        g: common_vendor.o((...args) => $options.nvTabTap && $options.nvTabTap(...args), i),
        h: i,
        i
      };
    }),
    az: common_vendor.n({
      "androidwx": $options.androidwx
    })
  } : {
    aA: common_vendor.t($data.nvConfig.title || $data.title),
    aB: $options.getTxtColor,
    aC: common_vendor.n({
      "androidwx": $options.androidwx
    }),
    aD: common_vendor.n({
      "hideback": $data.nvConfig.back && $data.nvConfig.back.hide
    }),
    aE: common_vendor.s($options.nvTitleStyle)
  }, {
    aF: $data.nvConfig.btn && $data.nvConfig.btn.length > 0
  }, $data.nvConfig.btn && $data.nvConfig.btn.length > 0 ? {
    aG: common_vendor.f($data.nvConfig.btn, (b, n, i0) => {
      return common_vendor.e({
        a: b.icon
      }, b.icon ? common_vendor.e({
        b: b.icon,
        c: b.text
      }, b.text ? {
        d: common_vendor.t(b.text)
      } : {}, {
        e: b.badge && b.badge.text
      }, b.badge && b.badge.text ? {
        f: common_vendor.t(b.badge.text),
        g: common_vendor.s(b.badge.style || "")
      } : {}, {
        h: common_vendor.o((...args) => $options.nvBtnTap && $options.nvBtnTap(...args), n),
        i: n,
        j: b.type,
        k: common_vendor.s(b.style || "")
      }) : b.text ? common_vendor.e({
        m: common_vendor.t(b.text),
        n: b.badge && b.badge.text
      }, b.badge && b.badge.text ? {
        o: common_vendor.t(b.badge.text),
        p: common_vendor.s(b.badge.style || "")
      } : {}, {
        q: common_vendor.o((...args) => $options.nvBtnTap && $options.nvBtnTap(...args), n),
        r: n,
        s: b.type,
        t: common_vendor.s(b.style || {
          color: $options.getTxtColor
        })
      }) : {}, {
        l: b.text,
        v: n
      });
    })
  } : {}, {
    aH: common_vendor.n({
      "nvContentTop": $data.nvConfig.componentsFlex && $data.nvConfig.componentsFlex == "top"
    }),
    aI: common_vendor.n({
      "nvContentBottom": $data.nvConfig.componentsFlex && $data.nvConfig.componentsFlex == "bottom"
    })
  }), {
    q: $data.nvConfig.type == "logo",
    B: $data.nvConfig.type == "search",
    aJ: !($data.nvConfig.back && $data.nvConfig.back.hide) && !$data.nvConfig.address && $data.nvConfig.back.icon && $data.nvConfig.back.icon.path
  }, !($data.nvConfig.back && $data.nvConfig.back.hide) && !$data.nvConfig.address && $data.nvConfig.back.icon && $data.nvConfig.back.icon.path ? {
    aK: common_vendor.o((...args) => $options.nvBackTap && $options.nvBackTap(...args)),
    aL: $options.isSharePage && !($data.nvConfig.back && $data.nvConfig.back.iconForce) && $data.nvConfig.back.icon.homePath ? $data.nvConfig.back.icon.homePath : $data.nvConfig.back.icon.path,
    aM: common_vendor.s($data.nvConfig.back.icon.style || "")
  } : {}, {
    aN: !($data.nvConfig.back && $data.nvConfig.back.hide) && !$data.nvConfig.address && !$data.nvConfig.back.icon
  }, !($data.nvConfig.back && $data.nvConfig.back.hide) && !$data.nvConfig.address && !$data.nvConfig.back.icon ? {
    aO: common_vendor.t($options.isSharePage && !($data.nvConfig.back && $data.nvConfig.back.iconForce) ? "" : ""),
    aP: common_vendor.n({
      "nvhome": $options.isSharePage && !($data.nvConfig.back && $data.nvConfig.back.iconForce)
    }),
    aQ: common_vendor.o((...args) => $options.nvBackTap && $options.nvBackTap(...args)),
    aR: $options.isSharePage && !($data.nvConfig.back && $data.nvConfig.back.iconForce) ? $data.nvConfig.componentBgColor || "" : "",
    aS: $options.getTxtColor,
    aT: $options.isSharePage && !($data.nvConfig.back && $data.nvConfig.back.iconForce) ? "36rpx" : "54rpx"
  } : {}, {
    aU: $data.nvConfig.address && $data.nvConfig.type != "search"
  }, $data.nvConfig.address && $data.nvConfig.type != "search" ? {
    aV: common_vendor.t($data.nvConfig.address[$data.nvConfig.address.fields || "province"] || "广东省"),
    aW: $data.nvConfig.address.color || "",
    aX: common_vendor.n({
      "nvSBoxFlex": $data.nvConfig.componentsFlex && ($data.nvConfig.componentsFlex == "top" || $data.nvConfig.componentsFlex == "bottom")
    }),
    aY: common_vendor.s({
      "width": $data.nvConfig.address.width || "144rpx"
    }),
    aZ: common_vendor.s({
      "background": $data.nvConfig.address.bgColor || ""
    }),
    ba: common_vendor.s({
      "margin-right": Boolean($data.nvConfig.address.bgColor || "") ? "20rpx" : "0"
    }),
    bb: common_vendor.s({
      "color": $data.nvConfig.address.color || ""
    }),
    bc: common_vendor.o((...args) => $options.nvAddressTap && $options.nvAddressTap(...args))
  } : {}, {
    bd: common_vendor.s({
      "width": $data.windowInfo.width + "px",
      "padding-right": $options.nvContentRight + "px",
      "bottom": $options.nvContentBottom + "px",
      "box-shadow": $data.nvConfig.shadow || "none"
    }),
    be: common_vendor.n({
      "noModel": !$data.nvConfig.model
    }),
    bf: common_vendor.s({
      "width": $data.windowInfo.width + "px"
    }),
    bg: common_vendor.s({
      "color": $options.getTxtColor
    }),
    bh: common_vendor.s({
      "background": $options.getBgColor
    }),
    bi: common_vendor.s({
      "opacity": $data.nvConfig.transparent && $data.nvConfig.transparent.type == "content" ? $data.transparent.opacity : 1
    }),
    bj: common_vendor.s({
      "position": $options.isFixed ? "fixed" : "relative"
    }),
    bk: common_vendor.s({
      "top": $options.isFixed && $data.nvConfig.model ? $data.nvBoxRect.top + "px" : 0
    })
  }) : {}, {
    bl: $data.nvConfig.toTop && $data.showToTop
  }, $data.nvConfig.toTop && $data.showToTop ? {
    bm: common_vendor.s($data.nvConfig.toTop && $data.nvConfig.toTop.style || ""),
    bn: common_vendor.o((...args) => $options.toTopTap && $options.toTopTap(...args))
  } : {}, {
    bo: common_vendor.s($data.style)
  }) : {});
}
const Component = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-f36c9d2e"]]);
wx.createComponent(Component);
