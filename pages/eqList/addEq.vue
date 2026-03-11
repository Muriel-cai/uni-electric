<template>
	<view>
		<pyh-nv ref="nv" :config="nvConfig"  @nvBackTap="nvBackTap"></pyh-nv>
		<view class="navBox" :style="{'padding-top':(pageTop+'px')}"> </view>
		<view class="content">
			<view>
				2222
			</view>
		</view>
	</view>
</template>

<script>
  import fuiInput from "@/components/firstui/fui-input/fui-input.vue"
	export default {
		components:{
			fuiInput
		},
		data() {
			return {
				nvConfig:{
					title:"添加设备",
					// shadow: "0px 8px 8px -4px #999",//阴影 box-shadow样式  写你未写的诗篇
				}
			}
		},
		onPageScroll(e) {
			this.$refs.nv.pageScroll(e)
		},
		computed: {   
			pageTop() {
				return parseInt(88 * uni.getSystemInfoSync().windowWidth / 750) + uni.getSystemInfoSync().statusBarHeight
			}
		},
		onLoad() {
		
		},
		methods: {
			nvBackTap(){
				console.log("返回按钮");
			}
		}
	}
</script>

<style>
	/*  */
.navBox {
	padding: 88rpx 20rpx 20rpx;
}
</style>
