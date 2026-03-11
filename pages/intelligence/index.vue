<template>
	<view>
		<pyh-nv ref="nv" :config="nvConfig"></pyh-nv>
		<view class="navBox" :style="{'padding-top':(pageTop+'px')}"></view>
		<view class="content">
			<view class="handleBox " hover-class="">
				<view class=" flex"> {{eqName}}<text class="iconfont icon-icon_xiala_1"></text></view>
				 <view class=""> 
				<!-- 	<fui-dropdown-menu ref="ddmSort" :minWidth="300" right="0" :size="28" color="#fff" background="#000000" splitLine="true" isCheckMark
						checkmarkColor="#000" isReverse :options="options1" @click="sortItemClick" @close="sortClose" radius="15" isMask="true" maskBackground="rgba(0,0,0,0.5)"
					>
						<view class="fui-filter__item" @tap="filterTap">
							<text class="iconfont  icon-plus"></text>
						
						</view>
					</fui-dropdown-menu> -->
					<fui-dropdown-menu :isCheckbox="false" :minWidth="300" background="#000000" right="0" :size="28" color="#fff" splitLine :options="options1"
						ref="ddmSort" direction="down" @click="tagItemClick" @close="tagClose">
						<view class="fui-select fui-flex__between" @tap="tagTap">
							<text class="iconfont  icon-plus"></text>
						</view>
					</fui-dropdown-menu>
				</view>
			</view>
			<view class="bgBox"></view>
			<view class="conBox w-100 " >
				<view class="listBox">
					<view class="listBox_item flex"  v-for="(item, index) in dataList" :key="index">
						<view class="listBox_item_info ">
							<view class="eqName flex">{{item.time}} 
								<text class="lastP" :class="item.status == 1 ? 'isLoop' : 'isSingle'">{{item.status == 1 ? '循环定时' : '单次定时'}}</text>
							</view>
							<view class="eqTime color-b6 flex" v-if="item.status == 1">
								<text class='iconfont icon-time-circle ' style="margin-right: 5px;"> </text>
								<text class="eqT"> {{item.data}}</text>
							</view>
							<view class="lineInfo color-b6 flex">
								<text class="lineType" :class="item.type == 1 ? 'color-suc' : 'color-fail'"> {{item.type == 1 ? '分闸' : '合闸'}}</text>
								<text class="lineName">{{item.lineName}}</text>
							</view>
						</view>
					</view>
				</view>
			</view>
		</view>
	</view>
</template>

<script>
	import fuiDropdownMenu from "@/components/firstui/fui-dropdown-menu/fui-dropdown-menu.vue"
	export default {
		components:{
			fuiDropdownMenu
		},
		data() {
			return {
				nvConfig:{
					title:"",
					// bgColor:"#ffffff",
					color:"#000000",
					fixedAssist:{
						hide:true,
						// bgColor:"#2b9939"
					},
					transparent:{
						// initColor:"#ffffff",
						type:"content",//全透明为'content',背景透明不传或填'background'
						// anchor:200,//最终距离
					},
				},
				eqName: '切换设备',
				dataList: [
					{
						time:'12:10:00',
						status:1, // 循环定时，单次定时
						data: '周一，周二',
						type: 1,  // 分闸，合闸
						lineName: '线路1'
					},
					{
						time:'2024-07-13 12:10:00',
						status:2, // 循环定时，单次定时
						data: '周一，周二',
						type: 2,  // 分闸，合闸
						lineName: '线路1'
					},
				],
				options1: [{
					text: '默认排序',
					value: 1,
					checked: true
				}, {
					text: '测试11',
					value: 2
				}, {
					text: '测试222',
					value: 3
				}],
				sortShow: false
			}
		},
		onPageScroll(e) { this.$refs.nv.pageScroll(e)},
		computed:{
			pageTop(){return parseInt(88*uni.getSystemInfoSync().windowWidth/750) + uni.getSystemInfoSync().statusBarHeight}
		},
		onLoad() {
			
		},
		methods: {
			tagTap() {
				this.$nextTick(()=>{
						console.log( this.$refs.ddmSort, '=this.$refs.ddmSort==')
				})
				this.$refs.ddmSort.show()
				this.sortShow = true;
				// if (type === 1) {
				// 	this.$refs.ddmRange.show()
				// 	this.rangeShow = true;
				// } else {
				// 	this.$refs.ddmSort.show()
				// 	this.sortShow = true;
				// }
			},
			sortItemClick(e) {
				console.log(e)
				// this.sort = e.text
				this.sortClose()
			},
			sortClose() {
				// this.sortShow = false;
			},
		}
	}
</script>
<style lang= "scss" scoped>
	.navBox{background: linear-gradient(180deg, #6AECFF 0%, #99F0FC 100%);padding: 88rpx 20rpx 20rpx;}
	.content {
		position: relative;
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		width: 690upx;
		padding: 10upx 30upx 20upx;
		.iconfont {
			font-size: 24px;
		}
	
		.bgBox {
			position: absolute;
			width: 100%;
			height: 300rpx;
			background: linear-gradient(180deg, #99F0FC 0%, #DCF4F8 50%, #F4F5F6 91%);
			padding: 30rpx 0 80rpx;
			top: 0;
			left: 0;
			right: 0;
			z-index: 0;
		}
	}
	
	.handleBox {
		position: relative;
		width: 100%;
		height: 42upx;
		font-size: 32upx;
		display: flex;
		justify-content: space-between;
		align-items: center;
		padding-bottom: 45upx;
		z-index: 3;
	}
	.conBox {
			z-index: 2;
		}
		.listBox {
			width: 100%;
			margin : 40upx 0 30upx;
			&_item {
				padding: 30upx;
				margin-bottom: 20upx;
				border-radius: 5px;
				background: #fff;
				&_info {
					width: 640rpx;
					.eqName {
						font-size: 34upx;
						padding: 10upx  0upx;
						
					}
					.eqTime {
						color: rgba(0, 0, 0, 0.6);
						line-height: 34upx;
						font-size: 24upx;
						margin-bottom: 15upx;
						.iconfont{
							font-size: 28upx;
						}
					}
					.lineInfo{
						background: rgba(0,0,0,0.05);
						border-radius: 8px;
						padding: 12rpx 15rpx;
						margin: 22rpx 0 0;
						.lineType{
							font-weight: 500;
						}
						.lineName{
							position: relative;
							margin-left: 40upx;
							color:rgba(0, 0, 0, 0.4);
							::before{
								position: absolute;
								content: '';
								left: -20rpx;
								height: 100%;
								width: 1px;
								background: rgba(0, 0, 0, 0.4);
								
							}
						}
					}
				}
			}
			
		}
</style>
