<template>
	<view>
		<pyh-nv ref="nv" ></pyh-nv>
		<view class="navBox" :style="{'padding-top':(pageTop+'px')}"></view>
		<view class="content">
			<view class="bgBox"></view>

			<view class="conBox w-100 ">
				<fui-list>
					<fui-list-cell arrow :padding="['20rpx', '22rpx']" v-for="item in lineList">
						<text class="color-06">{{item.name}}</text>
					</fui-list-cell>
				</fui-list>
			</view>
		</view>
	</view>
</template>

<script>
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
				lineList:[
					{
						name: '线路11',
						id:'11',
						model: '98CC4D15C1A2',
						state: 0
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

		}
	}
</script>
<style lang="scss" scoped>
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


	.conBox {
		z-index: 2;
	}
</style>