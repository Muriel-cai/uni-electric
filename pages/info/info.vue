<template>
	<view>
		<pyh-nv ref="nv" :config="nvConfig"></pyh-nv>
		<view class="navBox" :style="{'padding-top':(pageTop+'px')}"></view>
		<view class="content">
			<view class="bgBox"></view>

			<view class="conBox w-100 ">
				<view class="userInfo mar-b10">
					<view class="userInfo-con">
						<view class="picBox">
							<image class="avatar" :src="avatar"></image>
						</view>
						<view class="textInfo">
							<view class="w-100">
								<view class="userText d-flex flex-space-between">
									<text class="userName">{{userName}}</text>
								</view>
								<view class="userText ">
									<text> {{phoneNum}} </text> 
								</view>
							</view>
						</view> 
					</view>
					<view class="listBox ">
						<view class="flex align-center justify-between">
							<view class="flex align-center">
								<text class="iconfont icon-container"></text>
								<text class="text ">我的设备</text>
							</view>
							<text class="iconfont icon-jiantou color-06"></text>
						</view>
					</view>
					<view class="listBox ">
						<view class="flex align-center justify-between mar-b50">
							<view class="flex align-center">
								<text class="iconfont icon-container"></text>
								<text class="text ">使用说明</text>
							</view>
							<text class="iconfont icon-jiantou color-06"></text>
						</view>
						<view class="flex align-center justify-between mar-b50">
							<view class="flex align-center">
								<text class="iconfont icon-question-circle"></text>
								<text class="text ">帮助</text>
							</view>
							<text class="iconfont icon-jiantou color-06"></text>
						</view>
						<view class="flex align-center justify-between mar-b50">
							<view class="flex align-center">
								<text class="iconfont icon-info-circle"></text>
								<text class="text ">关于</text>
							</view>
							<text class="iconfont icon-jiantou color-06"></text>
						</view>
						<view class="flex align-center justify-between ">
							<view class="flex align-center">
								<text class="iconfont icon-setting"></text>
								<text class="text ">设置</text>
							</view>
							<text class="iconfont icon-jiantou color-06"></text>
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
					title: "",
					// bgColor:"#ffffff",
					color: "#000000",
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
				avatar: '../../static/img/avatar.jpg',
				userName: '张新城',
				phoneNum: '18756123654'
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
	.navBox {
		background: linear-gradient(180deg, #6AECFF 0%, #99F0FC 100%);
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

	.userInfo {
		width: 100%;
		height: auto;
		// background: linear-gradient(180deg, #A7F1FC 0%, #DCF4F8 50%, #F4F5F6 91%);
		padding: 0rpx 0 80rpx;

		&-con {
			position: relative;
			width: 100%;
			height: auto;
			display: flex;
			justify-content: left;
			padding: 40rpx;
		}

		.picBox {
			width: 140rpx;
			height: 140rpx;
			float: left;
			border-radius: 50%;
			margin-right: 40rpx;

			.avatar {
				width: 140rpx;
				height: 140rpx;
				border-radius: 50%;
			}
		}

		.textInfo {
			width: 490rpx;
			height: auto;
			display: flex;
			align-items: center;

			.userText {
				height: auto;
				line-height: 50rpx;
				color: rgba(0, 0, 0, 0.6);
				font-size: 32rpx;
			}

			.userName {
				height: 50rpx;
				line-height: 50rpx;
				font-size: 36rpx;
				margin-bottom: 16rpx;
				color: #000;
				font-weight: 500;
			}
		}

		.listBox {
			position: relative;
			background: #fff;
			padding: 25upx 30upx;
			border-radius:8upx ;
			margin-bottom: 30upx;
			.text{
				margin-left: 20upx;
				font-size: 32upx;
			}
			.icon-jiantou{
				font-size: 30upx;
			}
		}
	}
</style>