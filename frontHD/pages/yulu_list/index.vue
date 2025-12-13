<template>

	<view class="container">
		<top-layout topTitle="法师语录"></top-layout>

		<main-layout :alignLeft="false">
			<template v-slot:contentPage>

				<uni-container-btns btnText='我要供养' :btnFunc="gongYang">
					<template v-slot:page>

						<view style="height: 100%">
							<view class="backgroundJilu">
								<view>
									<image :src="avaterImg" mode="scaleToFill" style="width:100%;height:360rpx;" />
								</view>

								<view>
									<view class="head-def1">
										<scroll-view scroll-x="true">
											<view style="display: flex;padding-left: 20rpx;">
												<view v-for="(item, index) in list" :key="index" @click="onYearClick(item,index)"
													class="head-year" :style="{'background-color':(index) === selectIndex?'#457D6F':''}">
													{{item.year}}
												</view>
											</view>
										</scroll-view>
									</view>

									<view v-if="yuluList.length > 0">
										<!-- <view class="head-def"></view> -->
										<view class="item" v-for="(item, index) in yuluList" :key="index" @click="clickItem(item)">
											<view style="flex: 1;">
												<view style="padding: 30rpx 30rpx 0rpx 30rpx;display: flex;">
													<view style="flex: 1;font-size: 32rpx;">{{ item.content }}</view>
												</view>
												<view style="display: flex;padding: 20rpx 30rpx 30rpx 30rpx;">
													<view style="flex: 1; text-align: right;color: #686868; font-size: 12px">{{ item.riqi }}
													</view>
												</view>
											</view>
											<view style="height: 40rpx;width:100%;background-color: white;"></view>
										</view>
									</view>
								</view>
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

	export default {
		data() {
			return {
				user: {},
				config,
				bofang: false,
				audioCtx: {},
				id: '',
				yuluList: [],
				avaterImg: '/static/imgs/homebg.png',
				list: [],
				selectIndex: 0,
			};
		},
		onLoad(options) {
			this.id = options.zhuchiId
			this.list = []
			let year = new Date().getFullYear()
			for (let i = year; i >= 2021; i--) {
				this.list.push({
					year: i
				})
			}
			this.selectIndex = 0
			this.getYulujilu(year, this.id);
		},
		onShow() {
			// let user = uni.getStorageSync('user');
			// let pageUrl = '/page_login/vues/index?isTabBar=0&url=/page_xiaofei/vues/index';
			// if (!user) {
			// 	uni.navigateTo({
			// 		url: pageUrl
			// 	});
			// 	return;
			// } else {
			// 	this.user = user
			// 	// this.setData({
			// 	//     user
			// 	// });
			// }
			// if (user.isNew == '是') {
			// 	uni.navigateTo({
			// 		url: "/page_info/vues/index"
			// 	});
			// 	return;
			// }
		},
		methods: {
			getYulujilu(year, id) {
				request({
					url: '/yuluInfo/findByZhuchi/' + id + '/' + year
				}).then((res) => {
					if (res.code === '0') {
						this.yuluList = res.data;
					}
				});
			},
			clickItem(item) {
				uni.navigateTo({
					url: '/pages/yulu_detail/index?yuluId=' + item.id,
				})
			},
			toxiaofei() {
				uni.navigateBack(1);
			},
			onYearClick(item, index) {
				this.selectIndex = index
				this.getYulujilu(item.year, this.id);
			},

			gongYang(e) {
				let id = this.id
				console.info("供养法师id=" + id);
				uni.navigateTo({
					url: '/pages/futian_detail/index?type=供僧&zhuchiId=' + id,
				})

			},
		}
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
</style>