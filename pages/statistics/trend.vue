<template>
	<view>
		<pyh-nv ref="nv" :config="nvConfig" @nvBackTap="nvBackTap"></pyh-nv>
		<view class="navBox" :style="{'padding-top':(pageTop+'px')}"> </view>
		<view class="trendBox w690">
			<view class="trendBox_item">
				<view class="trendBox_item_title flex align-center justify-between">
					<text>用电趋势（kW·h）</text>
					<view class="flex align-center justify-between">
						<view class="daySel">
							<text class="dayText" :class="{'activeDay': dayType == '1'}" @click="setDayaType(1)">日</text>
							<text class="dayText" :class="{'activeDay': dayType == '2'}" @click="setDayaType(2)">月</text>
						</view>
						<view class="dateSel" @tap="dateSelect">{{dateSel}} <text class="iconfont icon-icon_xiala_1 "></text></view>
					</view>
				</view>
				<view class="charts-box">
					<qiun-data-charts type="line" :opts="opts" :chartData="trendData" :ontouch="true" />
				</view>
				<view>
					<zb-table :show-header="true" :columns="column" :stripe="false" :fit="false" @rowClick="rowClick"
						:summary-method="getSummaries" :border="true" @edit="buttonEdit" @dele="dele" :data="listData"></zb-table>
				</view>
				<w-picker :visible.sync="dateVisible" mode="date" startYear="2017" endYear="2029" :current="true"
					themeColor="#02B7DA" fields="day" @confirm="onConfirmDate($event,'date')" @cancel="onCancelDate"
					:disabled-after="false" ref="date"></w-picker>
			</view>
			<view class="trendBox_item">
				<view class="trendBox_item_title flex align-center justify-between">
					<text>近两个月用电情况</text>
					<view class="flex align-center justify-between">
						<view class="daySelect mar-r10" @tap="timeSelect(1)">
							<text>{{lastDay}}号</text>
							<text class="iconfont icon-icon_xiala_1 "></text>
						</view>
						<text class="ev-desc mar-r10 ">至</text>
						<view class="daySelect" @tap="timeSelect(2)">
							<text>{{nextDay}}号</text>
							<text class="iconfont icon-icon_xiala_1 "></text>
						</view>
					</view>
				</view>
				<view class="charts-box">
					<qiun-data-charts type="column" :opts="kwhopts" :chartData="kwhData" :ontouch="true" />
				</view>
				<w-picker :visible.sync="dateVisible" mode="date" startYear="2017" endYear="2045" :current="true"
					themeColor="#02B7DA" fields="day" @confirm="onConfirmDate($event,'date')" @cancel="onCancelDate"
					:disabled-after="false" ref="date"></w-picker>
				<w-picker :visible.sync="timeVisible" value="selVal" mode="selector" default-type="name" themeColor="#02B7DA"
					:default-props="defaultProps" :options="selectorList" @confirm="onConfirmTime($event,'selector')"
					@cancel="onCancelTime" ref="selector"></w-picker>
			</view>
		</view>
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
					title: "设备用电趋势",
					// shadow: "0px 8px 8px -4px #999",//阴影box-shadow样式
				},
				dayType: '1',
				dateSel: '',
				trendData: {},
				kwhData: {},
				lastDay: '1',
				nextDay: '',
				pickerType: 1,
				timeVisible: false,
				result: {
					result: ""
				},
				defaultProps: {
					label: "name",
					value: "id"
				},
				selectorList: [],
				opts: {
					color: ["#EA3535", "#FF9500"],
					// padding: [15,10,0,15],
					enableScroll: true,
					xAxis: {
						disableGrid: true,
						scrollShow: true,
						itemCount: 4
					},
					legend: {
						show: false
					},
					yAxis: {
						gridType: "solid",
						dashLength: 1
					},
					extra: {
						line: {
							type: "curve",
							width: 1,
							activeType: "hollow"
						}
					}
				},
				kwhopts: {
					color: ["#02B7DA", "#05CA00"],
					padding: [15, 15, 0, 5],
					enableScroll: false,
					legend: {},
					xAxis: {
						disableGrid: true
					},
					yAxis: {
						data: [{
							min: 0
						}]
					},
					extra: {
						column: {
							type: "group",
							width: '20',
							activeBgColor: "#000000",
							activeBgOpacity: 0.08,
							linearType: "opacity",
							seriesGap: 5,
							linearOpacity: 0.33,
							customColor: [
								"#F9FEF9", "#F9FEF9"
							]
						}
					}
				},
				timeLine: [],
				dateList: [1, 2, 3, 4, 5, 6, 7, 8, 9],
				column: [],
				listData: [{
						name: '设备1',
						0: '0',
						1: '2',
						2: ''
					},
					{
						name: '上东2',
						0: '1',
						1: '1',
						2: '0'
					},
				],
				dateVisible: false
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
			this.setColumn()
			this.setNum()
			this.dateSel = parseTime(new Date(), '{y}-{m}-{d}')
			this.nextDay = parseTime(new Date(), '{d}')
		},
		onReady() {
			this.getTrendData();
			this.getkwhData();
		},
		methods: {
			nvBackTap() {
				console.log("返回按钮--");

			},
			setDayaType(type) {
				this.dayType = type
			},
			dateSelect() {
				this.dateVisible = true
			},
			onConfirmDate(res, type) {
				// this.result = res;
				// console.log(res)
				this.dateSel = res.value
				this.dateVisible = false
			},
			onCancelDate() {
				this.dateVisible = false
			},
			// 日期选择
			setNum() {
				let self = this;
				const now = new Date();	
				let num = now.getDate(0)+ 1;
				// let num = 31;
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
			setColumn() {
				this.column = []
				let num = 23;
				let firstRow = {
					name: 'name',
					label: '对象/时间',
					width: 100,
					fixed: true,
					emptyString: '--',
				};
				this.column.push(firstRow)
				for (let i = 0; i < num; i++) {
					let row = {
						with: 60
					}
					row.label = i + ':00-' + i + ':59'
					row.name = i
					this.timeLine.push(row.label)
					this.column.push(row)
				}
			},
			getTrendData() {
				//模拟从服务器获取数据时的延时
				setTimeout(() => {
					let res = {
						categories: this.timeLine,
						series: [{
								name: "目标值",
								data: [35, 36, 31, 33, 13, 34, 35, 36, 31, 33, 13, 34]
							},
							{
								name: "完成量",
								data: [18, 27, 21, 24, 6, 28, 35, 36, 24, 6, 28, 34]
							}
						]
					};
					this.trendData = JSON.parse(JSON.stringify(res));
				}, 500);
			},
			timeSelect(type) {
				this.pickerType = type
				this.timeVisible = true
				if (type == 1) {
					this.selVal = this.lastDay
				} else {
					this.selVal = this.nextDay
				}
			},
			onConfirmTime(res, type) {
				// this.result = res;
				// console.log(res)
				if (this.pickerType == 1) {
					this.lastDay = res.value
				} else {
					this.nextDay = res.value
				}
				this.timeVisible = false
			},
			onCancelTime() {
				this.timeVisible = false
			},
			getkwhData() {
				setTimeout(() => {
					console.log('设备--getkwhData-')

					//模拟服务器返回数据，如果数据格式和标准格式不同，需自行按下面的格式拼接
					let res = {
						categories: ["设备1", "设备2"],
						series: [{
								name: "本月",
								data: [35, 36]
							},
							{
								name: "上月",
								data: [16, 11]
							}

						]
					};
					this.kwhData = JSON.parse(JSON.stringify(res));
				}, 500);
			}
		}
	}
</script>

<style lang="scss" scoped>
	.navBox {
		padding: 88rpx 20rpx 20rpx;
	}

	.trendBox {
		position: relative;

		&_item {
			background: #fff;
			border-radius: 10px;
			padding: 30rpx 10rpx;
			margin-bottom: 30rpx;

			&_title {
				position: relative;
				padding-left: 40rpx;
				height: 45rpx;
				line-height: 45rpx;
				font-size: 32rpx;
				color: #000000;
				font-weight: 400;
				margin-bottom: 30rpx;

				&:before {
					position: absolute;
					content: '';
					left: 15rpx;
					top: 2rpx;
					width: 3px;
					height: 40rpx;
					background: $uni-color-primary;
				}

				.daySel {
					background: rgba(0, 0, 0, 0.06);
					width: 122rpx;
					height: 46rpx;
					border-radius: 4px;
					padding: 5rpx;
					font-size: 26rpx;
					color: rgba(0, 0, 0, 0.60);
					text-align: center;
					font-weight: 400;

					.dayText {
						display: inline-block;
						width: 56rpx;
						height: 36rpx;
						line-height: 36rpx;
					}

					.activeDay {
						background: #fff;
						color: $uni-color-primary;
					}
				}

				.dateSel {
					background: rgba(0, 0, 0, 0.06);
					border-radius: 4px;
					height: 46rpx;
					line-height: 46rpx;
					margin-left: 10rpx;
					padding: 5rpx;
					font-size: 26rpx;
					color: rgba(0, 0, 0, 0.60);
				}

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

			.charts-box {
				margin-bottom: 30rpx;
			}
		}
	}
</style>