<template>
	<view>
		<pyh-nv ref="nv" :config="nvConfig" @nvBackTap="nvBackTap"></pyh-nv>
		<view class="navBox" :style="{'padding-top':(pageTop+'px')}"> </view>
		<view class="content">
			<view class="handleBox" hover-class="">
				<view>
					<text class="iconfont icon-linechart" @click="to"></text>
				</view>
			</view>
			<!--设备信息-->
			<view class="bgBox"></view>
			<view class="conBox w-100 ">
				<view class="levelBox">
					<text class="numBox"> 0</text>
					<text class="numBox"> 0</text>
					<text class="numBox"> 7</text>
					<text class="numBox"> 4</text>
					<text class="numBox"> 5</text>
					<text class="numBox"> 7</text>
					<text class="point"></text>
					<text class="numBoxaMin">1</text>
					<text class="numBoxaMin">5</text>
					<text class="numBoxaMin">0</text>
				</view>
				<view class="levelText">本年用电量(kW·h）</view>
				<view class="evbox  bg-white">
					<view class="evbox_title flex align-center justify-between pad-30">
						<view>设备用电（kW·h）</view>
						<view class="flex  align-center">
							<view class="daySelect mar-r10" @tap="dateSelect(1)">
								<text>{{lastDay}}号</text>
								<text class="iconfont icon-icon_xiala_1 "></text>
							</view>
							<text class="ev-desc mar-r10 ">至</text>
							<view class="daySelect" @tap="dateSelect(2)">
								<text>{{nextDay}}号</text>
								<text class="iconfont icon-icon_xiala_1 "></text>
							</view>
						</view>
					</view>
					<view class="evbox_con">
						<uni-row>
							<uni-col :span="12">
								<view class="flex align-center">
									<view class="evbox_con_img">
										<image :src="lastMonthPic" class="botImg"></image>
									</view>
									<view class="evbox_con_info">
										<view class="text">上个月{{lastDay}}-{{nextDay}}号</view>
										<view class="num">{{lastNum}}</view>

									</view>
								</view>
							</uni-col>
							<uni-col :span="12">
								<view class="flex align-center">
									<view class="evbox_con_img">
										<image :src="currentMonthPic" class="botImg"></image>
									</view>
									<view class="evbox_con_info">
										<view class="text">本月{{lastDay}}-{{nextDay}}号</view>
										<view class="num">{{nextNum}}</view>
									</view>
								</view>
							</uni-col>
						</uni-row>
					</view>
				</view>
				<!--线路用电列表-->
				<view class="lineBox">
					<view class="lineBox_title">线路用电（kW·h）</view>
					<view class="lineItem" v-for="(item, index) in lineData" :key="index">
						<view class="lineItem_before"><text class="point"></text></view>
						<view class="lineItem_title flex align-center justify-between p-b-50 ">
							<view class="flex">
								<text class="iconfont icon-cluster " style="margin-right: 5px;"></text>
								<text class="color-black">{{item.name}}</text>
							</view>
							<text class="num">{{item.evTotalNum}}</text>
						</view>
						<view class="lineItem_text flex align-center justify-between ">
							<view class="flex align-center">
								<text class="iconfont icon-sever" style="margin-right: 5px;"></text>
								<text>{{item.id}}</text>
								<text class="lastP"
									:class="item.state>0 ? 'isSuit' : 'isSerious'">{{item.state>0 ? '已分闸' : '已合闸'}}</text>
							</view>
							<text class="desc">本年用电量</text>
						</view>
						<view class="lineItem_con ">
							<view class="item-box flex align-center justify-between">
								<view class="flex">
									<view class="item">
										<view class="item_name">{{item.lastMonthNum}}</view>
										<view class="item_desc">上月<text class="font-custom">{{lastDay}}-{{nextDay}} </text></view>
									</view>
									<view class="item">
										<view class="item_name color-base">{{item.currentMonthNum}}</view>
										<view class="item_desc ">本月 <text class="font-custom">{{lastDay}}-{{nextDay}}</text></view>
									</view>
								</view>
								<view class="flex">
									<view class="item">
										<view class="iconBox"><text class="iconfont icon-deploymentunit"></text></view>
										<view class="item_desc color-base text-min">连接</view>
									</view>
									<view class="item" @click="toTrend">
										<view class="iconBox"><text class="iconfont icon-linechart"></text></view>
										<view class="item_desc color-base text-min">趋势</view>
									</view>
								</view>
							</view>
						</view>
					</view>
				</view>
			</view>
		</view>
		<w-picker :visible.sync="dateVisible" value="selVal" mode="selector" default-type="name" 	themeColor="#02B7DA"
			:default-props="defaultProps" :options="selectorList" @confirm="onConfirm($event,'selector')" @cancel="onCancel"
			ref="selector"></w-picker>
	</view>
</template>

<script>
	import wPicker from "@/components/w-picker/w-picker.vue";
	import {
		parseTime
	} from '@/common/index.js'
	export default {
		components: {
			wPicker
		},
		data() {
			return {
				nvConfig: {
					title: "用电统计",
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
				pickerType: 1,
				dateVisible: false,
				result: {
					result: ""
				},
				defaultProps: {
					label: "name",
					value: "id"
				},
				selectorList: [],
				selVal: '',
				levelNum: '110',
				lastDay: '1',
				nextDay: '',
				lastNum: '22.00',
				nextNum: '15656.23',
				lastMonthPic: '../../static/img/lastMonth.png',
				currentMonthPic: '../../static/img/currentMonth.png',
				lineData: [{
					name: '线路1',
					id: '546432121163',
					state: 1, //0 分闸 1 合闸
					evTotalNum: 2451.56,
					lastMonthNum: 30,
					currentMonthNum: 32.5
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
			this.setNum()
			this.nextDay= parseTime(new Date(), '{d}')
		},
		methods: {
			nvBackTap(e) {
				console.log(e);
			},
			setNum() {
				let self = this;
				const now = new Date();
				// 将日期设置为下个月的第0天，即当前月的最后一天
				// now.setDate();
				// 获取当前月份的最后一天，即为当前月的天数
			
				let num = now.getDate(0)+ 1;
				console.log(now.getDate(0), '===now.getDate()', num) ;
				self.selectorList = []
				for (let i = 1; i < num; i++) {
					(function(j) {
						let row = {};
						row.name = j + '号';
						row.id = j;
						self.selectorList.push(row)
					})(i)
				}
			},
			toTrend() {
				uni.navigateTo({
					url: '/pages/statistics/trend'
				});
			},
			dateSelect(type) {
				this.pickerType = type
				this.dateVisible = true
				if (type == 1) {
					this.selVal = this.lastDay
				} else {
					this.selVal = this.nextDay
				}

			},
			onConfirm(res, type) {
				// this.result = res;
				console.log(res)
				if (this.pickerType == 1) {
					this.lastDay = res.value
				} else {
					this.nextDay = res.value
				}
				this.dateVisible = false
			},
			onCancel() {
				this.dateVisible = false
			}
		}
	}
</script>
<style lang="scss" scoped>
	// @import url('index.scss');
	.font-custom {
		font-family: UniDreamLED;
	}

	.navBox {
		background: linear-gradient(180deg, #6AECFF 0%, #99F0FC 100%);
		padding: 88rpx 20rpx 20rpx;
		// display: flex;align-items: center;justify-content: center;width: 100%;font-size: 16px;font-weight: bold;
	}

	.conBox {
		z-index: 2;
	}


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
		width: 100%;
		height: 42upx;
		font-size: 32upx;
		display: flex;
		justify-content: space-between;
		align-items: center;
		padding-bottom: 45upx;
		z-index: 10;
	}

	.levelBox {
		display: flex;
		align-items: flex-end;
		justify-content: center;
		width: 100%;
		background: linear-gradient(180deg, #99F0FC 0%, #DCF4F8 41%);
		padding: 30rpx 0;

		.numBox {
			display: block;
			width: 64rpx;
			height: 88rpx;
			background: rgba(0, 0, 0, 0.43);
			border-radius: 8px;
			font-family: UniDreamLED;
			font-size: 68rpx;
			line-height: 88rpx;
			color: #FFFFFF;
			text-align: center;
			margin-right: 10rpx;
		}

		.point {
			display: block;
			width: 10rpx;
			height: 10rpx;
			background: #EA3535;
			border-radius: 50%;
			margin-right: 10rpx;
		}

		.numBoxaMin {
			display: block;
			width: 48rpx;
			height: 58rpx;
			background: rgba(179, 0, 0, 0.3);
			border-radius: 8px;
			font-family: UniDreamLED;
			font-size: 56rpx;
			color: #EA3535;
			text-align: center;
			margin-right: 10rpx;
			line-height: 58rpx;
		}
	}

	.levelText {
		font-family: PingFangSC-Regular;
		font-size: 28rpx;
		color: #000000;
		text-align: center;
		font-weight: 400;
		margin-bottom: 30rpx;
	}

	.evbox {
		border-radius: 5px;

		&_title {
			border-bottom: 1px solid rgba(0, 0, 0, 0.2);

			.daySelect {
				display: flex;
				align-items: center;
				justify-content: space-between;
				width: 110rpx;
				height: 46rpx;
				border: 1px solid rgba(151, 151, 151, 1);
				border-radius: 4px;
				font-size: 26rpx;
				color: #000000;
				text-align: center;
				font-weight: 400;
				line-height: 46rpx;
				padding: 0 5rpx;
			}

			.ev-desc {
				font-size: 24rpx;
				color: rgba(0, 0, 0, 0.60);
				text-align: center;
				font-weight: 400;
			}
		}

		&_con {
			padding: 30upx;
			margin-bottom: 40upx;

			&_img {
				width: 80upx;
				height: 80upx;
				margin-right: 5px;

				.botImg {
					width: 100%;
					height: 100%;
				}
			}

			&_info {
				text-align: left;

				.num {
					font-family: UniDreamLED;
					font-size: 40rpx;
					color: #000000;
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
			color: rgba(0, 0, 0, 0.4);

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

			&_title {
				font-size: 32rpx;

				.num {
					color: $uni-text-color;
					font-weight: bold;
					font-family: UniDreamLED;
					font-size: 40rpx;
				}
			}

			&_text {
				margin-top: 15rpx;
				font-size: 24rpx;
				color: rgba(0, 0, 0, 0.4);

				.desc {
					font-size: 28rpx;
					color: rgba(0, 0, 0, 0.6)
				}
			}

			&_con {
				border-radius: 8px;

				.item-box {
					.item {
						padding: 30rpx 20rpx 30rpx 0rpx;
						text-align: center;

						&:last-child {
							padding-right: 0;
						}

						.iconBox {
							width: 60rpx;
							height: 60rpx;
							background: rgba(2, 183, 218, 0.16);
							border: 1px solid rgba(2, 183, 218, 1);
							border-radius: 50%;
							line-height: 60rpx;

							.iconfont {
								color: $uni-color-primary;
								font-size: 36rpx;
							}
						}

						&_name {
							font-size: 40rpx;
							color: #000000;
							text-align: left;
							font-weight: 400;
							line-height: 60rpx;
							margin-bottom: 8rpx;
							font-family: UniDreamLED;
						}

						&_desc {
							font-size: 28rpx;
							color: rgba(0, 0, 0, 0.60);
							text-align: center;
							font-weight: 400;
							line-height: 36rpx;
						}

						.text-min {
							font-size: 20rpx;
							line-height: 30rpx;
						}
					}
				}

			}
		}
	}
</style>