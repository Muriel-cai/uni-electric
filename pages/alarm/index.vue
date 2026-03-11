<template>
	<pyh-nv ref="nv" :config="nvConfig"></pyh-nv>
	<view class="navBox" :style="{'padding-top':(pageTop+'px')}"></view>
	<view class="content">
		<view class="handleBox" hover-class="">
			<view class=" flex align-center"> {{eqName}}<text class="iconfont icon-icon_xiala_1"></text></view>
		</view>
		<view class="bgBox"></view>
		<view class="conBox w-100 ">
			<view class=" w-100 flex   justify-between">
				<!-- <view class=" flex">线路<text class="iconfont icon-icon_xiala_1"></text></view> -->
				<view >
					<fui-dropdown-menu :isCheckbox="false" :minWidth="750" radius="0" background="#fff" :left="-30" :size="28"
						color="#000" splitLine :options="options1" isMask="false" ref="ddmSort" direction="down" @close="tagClose"
						@click="sortItemClick">
						<view class="fui-select fui-flex__betwee flex  align-center" @tap="setLine">
							<text>线路</text>
							<text class="iconfont  icon-icon_xiala_1"></text>
						</view>
					</fui-dropdown-menu>
				</view>
				<view class=" ">
					<fui-dropdown-menu :isCheckbox="false" :minWidth="750" radius="0" background="#fff" :left="-325" :size="28"
						color="#000" splitLine :options="optionsType" isMask="false" ref="typeSort" direction="down"
						@close="tagClose" @click="sortItemClick">
						<view class="fui-select fui-flex__betwee flex" @tap="setType">
							<text>类型</text>
							<text class="iconfont  icon-icon_xiala_1"></text>
						</view>
					</fui-dropdown-menu>
					<!-- <text class="iconfont icon-icon_xiala_1"></text> -->
				</view>
				<view class="">
					<fui-dropdown-menu :isCheckbox="false" :minWidth="750" radius="0" background="#fff" :left="-30" :size="28"
						color="#000" splitLine :options="optionsTime" isMask="false" ref="timeSort" direction="down"
						@close="tagClose" @click="sortItemClick">
						<view class="fui-select fui-flex__betwee flex" @tap="setTime">
							<text>时间</text>
							<text class="iconfont  icon-icon_xiala_1"></text>
						</view>
					</fui-dropdown-menu>
					<!-- <text class="iconfont icon-icon_xiala_1"></text> -->
				</view>
				<!-- <view class=" flex"><text class="iconfont icon-icon_xiala_1"></text></view> -->
			</view>
			<view class="listBox">
				<view class="listBox_item flex" :class="{'alarmBox': item.type == 1}" v-for="(item, index) in alarmList"
					:key="index">
					<view class="listBox_item_img">
						<image :src="item.type == 1 ? alarmPic1 : alarmPic2" class="eqImg"></image>
					</view>
					<view class="listBox_item_info ">
						<view class="eqName flex">{{item.name}}
							<text class="lastP" :class="item.type ==1 ? 'isSerious' : 'isSuit'">{{item.alarmName}}</text>
						</view>
						<view class="eqTime color-b6 flex">
							<text class='iconfont icon-time-circle ' style="margin-right: 5px;"> </text>
							<text class="eqT"> {{item.time}}</text>
						</view>
					</view>
				</view>
			</view>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				nvConfig: {
					title: '',
					color: "#000000",
					fixedAssist: {
						hide: true,
					},
					transparent: {
						type: 'content',
						// initColor: ('#FFD333', '#FEEC5F'),
						// bgColor:'#FFD333'
						// type:"content",//全透明为'content',背景透明不传或填'background'
						// anchor:200,//最终距离
					},
				},
				eqName: '切换设备',
				alarmPic1: '../../static/img/alarmPic.png',
				alarmPic2: '../../static/img/waringPic.png',
				alarmList: [{
						name: "线路1",
						time: '2024-08-02 10:06:25',
						type: 1,
						alarmName: '掉电报警'
					},
					{
						name: "线路2",
						time: '2024-05-22 20:46:50',
						type: 2,
						alarmName: '过压预警'
					}
				],
				options1: [{
					text: '线路1',
					value: 1,
					checked: true
				}, {
					text: '线路2',
					value: 2
				}],
				sortShow: false,
				optionsType: [{
						text: '全部',
						value: 1,
						checked: true
					}, {
						text: '报警',
						value: 2
					},
					{
						text: '预警',
						value: 3
					}
				]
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
			setLine() {
				this.$nextTick(() => {
					// console.log(this.$refs.ddmSort, '=this.$refs.ddmSort==')
					this.$refs.ddmSort.show()
				})
			},
			setType() {
				this.$nextTick(() => {
					this.$refs.typeSort.show()
				})
			}
		}
	}
</script>

<style lang="scss" scoped>
	.navBox {
		background: linear-gradient(180deg, #FFD333 0%, #FEEC5F 100%);
		padding: 88rpx 20rpx 20rpx;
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
			font-size: 36rpx;
		}

		.bgBox {
			position: absolute;
			width: 100%;
			height: 300rpx;
			background: linear-gradient(180deg, #FEEC5F 0%, #F4F5F6 90%);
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
		z-index: 2;
	}

	.conBox {
		z-index: 2;
	}

	.listBox {
		width: 100%;
		margin: 40upx 0 30upx;

		&_item {
			padding: 30upx;
			margin-bottom: 20upx;
			border-radius: 5px;
			background: #fff;

			&_img {
				width: 110upx;
				height: 110upx;
				margin-right: 25upx;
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

				.eqTime {
					color: rgba(0, 0, 0, 0.6);
					line-height: 34upx;
					font-size: 26upx;
				}
			}
		}

		.alarmBox {
			background-image: linear-gradient(180deg, rgba(250, 81, 81, 0.23) 0%, rgba(250, 81, 81, 0.00) 50%);
		}
	}
</style>