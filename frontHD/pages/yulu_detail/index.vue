<template>
	<view class="container">
		<top-layout topTitle="语录详情"></top-layout>

		<main-layout :alignLeft="false">
			<template v-slot:contentPage>

				<uni-container-btns btnText='我要供养' :btnFunc="gongYang">
					<template v-slot:page>

						<view style="padding-bottom: 100rpx;">
							<image class="background" mode="scaleToFill" :src="blackgroundImgUrl"></image>
								
							<view style="color: #351f0c;position: relative;" class="index-bg">
								<view class="nx_line"
									style="padding: 40rpx 10rpx 10rpx 10rpx; border-radius: 20rpx;position: relative;">
									<view class="nx_line_content_center" style="font-size: 36rpx;">
										<view style="display: flex;justify-content: center;">
											<view class="name-bg-img">语 录</view>
										</view>
									</view>
									<view class="nx_line" style="position: relative; text-align: right">
										<view class="nx_line_description">{{ yulu.riqi }}</view>
									</view>
								</view>
							</view>

							<view class="container-item ql-editor" style="position: relative;">
								<rich-text :nodes="yulu.content" style="line-height: 55rpx;"></rich-text>
							</view>
						</view>

					</template>
				</uni-container-btns>
			</template>
		</main-layout>
	</view>
</template>

<script>
	import {
		request
	} from '@/request/request.js';
	import {
		config
	} from '@/request/config.js';

	import loginUtil from '@/utils/loginUtil.js';

	export default {
		data() {
			return {
				zhuchiId: 0,
				
				blackgroundImgUrl: config.IMG_BASE_URL+'/bg-01.png',
				
				user: {},
				config,
				number: '1',
				yulu: {}
			};
		},
		onShow() {
			let user = uni.getStorageSync('user');
			let pageUrl = '/page_login/vues/index?isTabBar=0&url=/pages/yulu_detail/index';
			if (!user) {
				// uni.navigateTo({
				// 	url: pageUrl
				// });
				loginUtil.loginWithAnonymous();
				return;
			} else {
				this.user = user
			}
			if (user.isNew == '是') {
				uni.navigateTo({
					url: "/page_info/vues/index"
				});
				return;
			}
		},
		onLoad(options) {
			var that = this;
			let id = options.yuluId;
			that.zhuchiId = options.zhuchiId;

			request({
				url: '/yuluInfo/' + id
			}).then((res) => {
				if (res.code === '0') {
					let yulu = res.data;
					if (yulu.content) {
						yulu.content = yulu.content.replace(/\<img/gi, '<img style="max-width:100%;height:auto" '); //正则替换
					}
					this.yulu = yulu
				}
			});
		},
		methods: {
			gongYang(e) {
				let id = this.zhuchiId
				console.info("供养法师id=" + id);
				uni.navigateTo({
					url: '/pages/futian_detail/index?type=供僧&zhuchiId=' + id,
				})

			},
		},

	};
</script>
<style lang="scss" scoped>
	@import './index.css';

	.container {
		font-size: 14px;
		line-height: 24px;
		min-height: 1080px;
		background-image: url('~@/static/images/bj.png');
		background-size: cover;
		background-repeat: no-repeat;
		height: 100%;
		padding-bottom: 50rpx;
	}

	.font-color {
		color: $uni-navbar-bgi;
	}
</style>