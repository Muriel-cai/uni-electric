<template>
	<view>
		<pyh-nv ref="nv" :config="nvConfig"  @nvBackTap="nvBackTap"></pyh-nv>
		<view class="navBox" :style="{'padding-top':(pageTop+'px')}"> </view>
		<view class="content">
			<view class="handleBox" hover-class="">
				<view class=" flex" @click="toEqList"> {{eqName}} <text class="iconfont icon-icon_xiala_1"></text></view>
				<view>
					<text class="iconfont icon-shezhi" style="margin-right: 5px;" @click="getMore"></text>
					<text class="iconfont icon-plus" @click="add"></text>
				</view>
			</view>
			<!--设备信息-->
			<view class="bgBox"></view>
			<view class="conBox w-100 ">
				<fui-input :bottomLeft="0" placeholder="请输入设备号或者设备名称" v-model="text" radius="15" inputBorder="true"
					borderColor="#666" :padding="['10rpx', '22rpx']" :placeholderStyle="{'font-size': '24rpx', 'line-height': '24rpx'}">
					<template v-slot:left>
						<text class="iconfont icon-search color-06" style="font-size: rpx;"></text>
					</template>
				</fui-input>
				<view>
					<view class="descText">当前设备</view>
					<view class="nowName">{{eqNameActive}}</view>
				</view>
				<view>
					<fui-list>
					  <fui-list-cell arrow :padding="['20rpx', '22rpx']" v-for="item in eqList">
							<text class="color-06">{{item.name}}</text>
						</fui-list-cell>
					</fui-list>
				</view>
			</view>
		</view>
	</view>
</template>

<script>
	import fuiInput from "@/components/firstui/fui-input/fui-input.vue"
	import fuiList from "@/components/firstui/fui-list/fui-list.vue"
	import fuiListCell from "@/components/firstui/fui-list-cell/fui-list-cell.vue"
	export default {
		components: {
			fuiInput,
			fuiList,
			fuiListCell
		},
		data() {
			return {
				nvConfig: {
					title: "选择线路",
					fixedAssist: {
						hide: true,
						// bgColor:"#2b9939"
					},
					transparent: {
						// initColor:"#ffffff",
						type: "content", //全透明为'content',背景透明不传或填'background'
						// anchor:200,//最终距离
					},
				},
				eqName: '切换设备',
				eqNameActive: '当前设备名称',
				eqList: [{
					name: '测试111',
					id: '111'
				},
				{
					name: '测试222',
					id: '222'
				}]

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
			nvBackTap(e) {
				console.log(e);
			}
		}
	}
</script>
<style lang="scss" scoped>
	// @import url('index.scss');
	.navBox {
		background: linear-gradient(180deg, #6AECFF 0%, #99F0FC 100%);
		padding: 88rpx 20rpx 20rpx;
		// display: flex;align-items: center;justify-content: center;width: 100%;font-size: 16px;font-weight: bold;
	}
	.conBox {
		z-index: 2;
	}
	.descText{
		font-size: 20rpx;
		line-height: 28rpx;
		margin: 10rpx 0;
		color:rgba(0,0,0,0.6)
	}
	.nowName{
		font-size: 32rpx;
		line-height: 44rpx;
		margin-bottom: 30rpx;
	}
	.content {
		position: relative;
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		width: 690upx;
		padding: 10upx 30upx 20upx;
		.iconfont{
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
		width: 100%;
		height: 42upx;
		font-size: 32upx;
		display: flex;
		justify-content: space-between;
		align-items: center;
		padding-bottom: 45upx;
		z-index: 10;
	}
	.eqList{
		width: 100%;
		margin-bottom: 30upx;
	  .eqItem{
			position: relative;
			background: #fff;
			border-radius: 5px;
			&_top{
				padding: 30upx;
				margin-bottom: 20upx;
				border-bottom: 1px solid #F4F5F6;
				&_img{
				  width: 110upx;
				  height: 110upx;
				  margin-right:25upx ;
					background:  #F1F1F1;;
					padding: 10upx;
					border-radius: 5px;
					.eqImg{
						width: 100%;
						height: 100%;
					}
				}
				&_info{
				  .eqName{
				    font-size: 32upx;
				    padding: 10upx 0 26upx;
				  }
				  .eqDesc{
				    color: rgba(0,0,0,0.6);
						line-height: 34upx;
				  }
				}
			}
			&_bot{
				padding: 30upx;
				margin-bottom: 20upx;
				&_img{
				  width: 64upx;
				  height: 64upx;
					margin-right: 5px;
					.botImg{
						width: 100%;
						height: 100%;
					}
				}
				&_info{
					text-align: left;
					.num{
						font-size: 36upx;
						color: #000000;
						font-weight: 500;
						line-height: 50upx;
					}
					.unit{
						font-size: 24upx;
						color: rgba(0,0,0,0.60);
						font-weight: 400;
					}
					.text{
						font-size: 28upx;
						color: rgba(0,0,0,0.60);
					}
				}
			}
	  }
	}
	.lineBox{
		position: relative;
		padding-left: 40upx;
		width: 650upx;
		&_title{
			color: $uni-color-primary;
			font-weight: bold;
		}
		.lineItem{
			position: relative;
			border-left:6upx solid #02B7DA ;
			border-radius: 5upx;
			background: #fff;
			padding: 30upx;
			color:rgba(0,0,0,0.6);
			&_before{
				position: absolute;
				left:-40upx;
				top:0;
				width: 24upx;
				height: 24upx;
				border-radius:50% ;
				background: rgba(2,183,218,0.20);
				text-align: center;
				line-height: 24upx;
				.point{
					display: inline-block;
					width: 12upx;
					height: 12upx;
					border-radius:50% ;
					background: rgba(2,183,218,1);
				}
			}
			&_text{
				margin-top: 15rpx;
			}
			&_con{
				background: rgba(0,0,0,0.05);
				border-radius: 8px;
			}
		}
	}
</style>