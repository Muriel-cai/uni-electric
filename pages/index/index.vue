<template>
	<pyh-nv ref="nv" :config="nvConfig"></pyh-nv>
	<view class="navBox" :style="{'padding-top':(pageTop+'px')}"> </view>
	<view class="content">
		<view class="handleBox" hover-class="">
			<view class=" flex" @click="toEqList"> {{eqName}} <text class="iconfont icon-icon_xiala_1"></text></view>
			<view class="flex">
			<!-- 	<fui-dropdown-menu ref="editBox" :minWidth="360" right="0" :size="28" color="#fff" background="#000000"
					splitLine="true"  checkmarkColor="#000" isReverse :options="options2" @click="sortItemClick"
					@close="sortClose" radius="15"  maskBackground="rgba(0,0,0,0.5)">
					<view class="fui-filter__item" @tap="getEdit">
						<text class="iconfont icon-shezhi" style="margin-right: 5px;"></text>
					</view>
				</fui-dropdown-menu> -->
			<fui-dropdown-menu :isCheckbox="false" :minWidth="350" radius="15" background="#000000" right="0" :size="28" color="#fff" splitLine :options="options2"
			 isMask="true"  maskBackground="rgba(0,0,0,0.5)" 	ref="editBox" direction="down" @click="tagItemClick" @close="tagClose">
				<view class="fui-select fui-flex__between" @tap="getEdit">
					<text class="iconfont icon-shezhi" style="margin-right: 5px;"></text>
				</view>
			</fui-dropdown-menu>
				<fui-dropdown-menu :isCheckbox="false" :minWidth="300" radius="15" background="#000000" right="0" :size="28" color="#fff" splitLine :options="options1"
				  isMask="true"  maskBackground="rgba(0,0,0,0.5)"	ref="ddmSort" direction="down"  @close="tagClose" @click="sortItemClick">
					<view class="fui-select fui-flex__between" @tap="setAdd">
						<text class="iconfont  icon-plus"></text>
					</view>
				</fui-dropdown-menu>
			</view>
		</view>
		<!--设备信息-->
		<view class="bgBox"></view>
		<view class="eqList">
			<view class="eqItem  ">
				<view class="eqItem_top flex">
					<view class="eqItem_top_img">
						<image :src="eqItem.img" class="eqImg"></image>
					</view>
					<view class="eqItem_top_info ">
						<view class="eqName flex">{{eqItem.name}}
							<text class="lastP"
								:class="eqItem.online>0 ? 'isHand' : 'isSuit'">{{eqItem.online>0 ? '离线' : '在线'}}</text>
						</view>
						<view class="eqDesc color-b6 flex">
							<text class='iconfont icon-detail ' style="margin-right: 5px;"> </text>
							<text class="eqId"> {{eqItem.id}}</text>
						</view>
					</view>
				</view>
				<view class="eqItem_bot">
					<uni-row>
						<uni-col :span="12">
							<view class="flex align-center">
								<view class="eqItem_bot_img">
									<image :src="powerPic" class="botImg"></image>
								</view>
								<view class="eqItem_bot_info">
									<view class="num">{{eqItem.power}} <text class="unit">kw·h</text></view>
									<view class="text">用电量(本月)</view>
								</view>
							</view>
						</uni-col>
						<uni-col :span="12">
							<view class="flex align-center justify-start">
								<view class="eqItem_bot_img">
									<image :src="alarmNumPic" class="botImg"></image>
								</view>
								<view class="eqItem_bot_info">
									<view class="num">{{eqItem.alarmNum}} <text class="unit">起</text></view>
									<view class="text">未读报警数</view>
								</view>
							</view>
						</uni-col>
					</uni-row>
				</view>
			</view>
		</view>
		<!--统计，操作等-->
		<view class="eqTj w690 mar-b30  bg-white">
			<view class="pad-30">
				<view class="flex justify-start mar-b30 color-06">
					<view class="align-center mar-r75" style="">
						<image :src="notCoveredPic" class="eqTjPic"></image>
						<view>漏保质检</view>
					</view>
					<view class="align-center" @click="toStatistics">
						<image :src="statisticsPic" class="eqTjPic"></image>
						<view>用电统计</view>
					</view>
				</view>
				<view class="customBtn">批量分合闸</view>
			</view>
		</view>
		<!--线路列表-->
		<view class="lineBox">
			<view class="lineBox_title">线路列表</view>
			<view class="lineItem" v-for="(item, index) in lineData" :key="index">
				<view class="lineItem_before"><text class="point"></text></view>
				<view class="lineItem_title flex align-center justify-between p-b-50 ">
					<view class="flex">
						<text class="iconfont icon-cluster " style="margin-right: 5px;"></text>
						{{item.name}}
					</view>
					<text class="lastP" :class="eqItem.state>0 ? 'isSerious' :'isSuit'">{{eqItem.state>0 ? '合闸' : '分闸 '}}</text>
				</view>
				<view class="lineItem_text flex align-center">
					<text class="iconfont icon-sever" style="margin-right: 5px;"></text>
					<text>{{item.id}} </text>
					<text class="lastP" :class="eqItem.state>0 ? 'isSuit' : 'isSerious'">{{eqItem.state>0 ? '已分闸' : '已合闸'}}</text>
				</view>
				<view class="lineItem_con">
					<view class="item-box">
						<view class="item">
							<view class="item_name">{{item.leakage}}mA</view>
							<view class="item_desc">漏电流</view>
						</view>
					</view>
				</view>
			</view>
		</view>
	</view>
</template>
<script>
	import rtScroll from '../../components/rt-scroll/rt-scroll.vue'
	export default {
		components: {
			rtScroll
		},
		data() {
			return {
				nvConfig: {
					title: '智能用电',
					color: "#000000",
					// bgColor: ('#6AECFF', '#99F0FC'),
					fixedAssist: {
						hide: true,
						bgColor: "#000"
					},
					transparent: {
						type: 'content',
						initColor: '#6AECFF'
						// type:"content",//全透明为'content',背景透明不传或填'background'
						// anchor:200,//最终距离
					},
				},
				eqName: '切换设备',
				powerPic: '../../static/img/powerNum.png',
				alarmNumPic: '../../static/img/alarmsNum.png',
				notCoveredPic: '../../static/img/notCoveredPic.png',
				statisticsPic: '../../static/img/statisticsPic.png',
				eqItem: {
					img: '../../static/img/eqPic.png',
					name: '青岛巴士',
					online: 0,
					id: '454511132778',
					power: 2839,
					alarmNum: 10
				},
				lineData: [{
					name: '线路1',
					id: '546432121163',
					state: 1, //0 分闸 1 合闸
					leakage: 0,
					temp: 32.5,
					voltage: 220,
					electric: 12
				}],
				options1: [{
					text: '添加新设备',
					value: 1,
					checked: true
				}, {
					text: '扫一扫',
					value: 2
				}],
				sortShow: false,
				options2: [{
					text: '设备基本信息',
					value: 1,
					checked: true
				}, {
					text: '配置网络设置',
					value: 2
				},
				{
					text: '修改设备时区和时间',
					value: 3
				},
				{
					text: '删除设备',
					value: 4
				}],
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
				uni.navigateTo({
					url: '/pages/eqList/index'
				});

			},
			getEdit() {
				this.$refs.editBox.show()
				this.sortShow = true;
			},
			setAdd() {
				this.$nextTick(() => {
					console.log(this.$refs.editBox, '=this.$refs.ddmSort==')
				})
				this.$refs.ddmSort.show()
			},
			sortItemClick(e) {
				console.log(e, '@click="sortItemClick"', e.value)
				// this.sort = e.text
				// this.sortClose()
				if (e.value === 1) {
					uni.navigateTo({
						url: '/pages/eqList/addEq'
					});
				} 
			},
			sortClose() {
				// this.sortShow = false;
			},
			toStatistics() {
				uni.navigateTo({
					url: '/pages/statistics/index'
				});
			}

		}
	}
</script>

<style lang="scss" scoped>
	// @import url("index.scss");
	// @import url('style.scss');

	.navBox {
		background: linear-gradient(180deg, #6AECFF 0%, #99F0FC 100%);
		padding: 88rpx 20rpx 20rpx;
	}

	.mar-r75 {
		margin-right: 75rpx;
	}
	.content {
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
	.eqList {
			width: 100%;
			margin-bottom: 30upx;
	
			.eqItem {
				position: relative;
				background: #fff;
				border-radius: 5px;
	
				&_top {
					padding: 30upx;
					margin-bottom: 20upx;
					border-bottom: 1px solid #F4F5F6;
	
					&_img {
						width: 110upx;
						height: 110upx;
						margin-right: 25upx;
						background: #F1F1F1;
						;
						padding: 10upx;
						border-radius: 5px;
	
						.eqImg {
							width: 100%;
							height: 100%;
						}
					}
	
					&_info {
						.eqName {
							font-size: 32upx;
							padding: 10upx 0 26upx;
						}
	
						.eqDesc {
							color: rgba(0, 0, 0, 0.6);
							line-height: 34upx;
						}
					}
				}
	
				&_bot {
					padding: 30upx;
					margin-bottom: 20upx;
	
					&_img {
						width: 64upx;
						height: 64upx;
						margin-right: 5px;
	
						.botImg {
							width: 100%;
							height: 100%;
						}
					}
	
					&_info {
						text-align: left;
	
						.num {
							font-size: 36upx;
							color: #000000;
							font-weight: 500;
							line-height: 50upx;
						}
	
						.unit {
							font-size: 24upx;
							color: rgba(0, 0, 0, 0.60);
							font-weight: 400;
						}
	
						.text {
							font-size: 28upx;
							color: rgba(0, 0, 0, 0.60);
						}
					}
				}
			}
		}
	
		.eqTjPic {
			width: 72upx;
			height: 72upx;
		}
	
		.lineBox {
			position: relative;
			width: 690upx;
	
			&_title {
				color: $uni-text-color;
				font-weight: bold;
				margin-bottom: 20rpx;
			}
	
			.lineItem {
				position: relative;
				border-left: 6upx solid #02B7DA;
				border-radius: 5upx;
				background: #fff;
				padding: 30upx;
				margin-left: 40rpx;
				color: rgba(0, 0, 0, 0.6);
	
				&_before {
					position: absolute;
					left: -40upx;
					top: 0;
					width: 24upx;
					height: 24upx;
					border-radius: 50%;
					background: rgba(2, 183, 218, 0.20);
					text-align: center;
					line-height: 24upx;
	
					.point {
						position: absolute;
						display: inline-block;
						width: 12upx;
						height: 12upx;
						border-radius: 50%;
						background: rgba(2, 183, 218, 1);
						top: 6upx;
						left: 6upx;
					}
				}
	
				&_text {
					margin-top: 15rpx;
				}
	
				&_con {
					background: rgba(0, 0, 0, 0.05);
					border-radius: 8px;
					margin-top: 30rpx;
					display: flex;
	
					.item-box {
						.item {
							padding: 30rpx 40rpx;
							text-align: center;
	
							&_name {
								font-size: 32rpx;
								color: #000000;
								text-align: center;
								font-weight: 500;
								line-height: 40rpx;
							}
	
							&_desc {
								font-size: 28rpx;
								color: rgba(0, 0, 0, 0.60);
								text-align: center;
								font-weight: 400;
								line-height: 36rpx;
							}
						}
					}
				}
			}
		}
</style>