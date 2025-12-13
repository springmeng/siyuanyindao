<template>

	<view class="container">
		<top-layout topTitle="法师相册"></top-layout>

		<main-layout :alignLeft="false">
			<template v-slot:contentPage>

				<uni-container-btns btnText='我要供养' :btnFunc="gongYang">
					<template v-slot:page>

						<view style="height: 100%;padding-bottom: 20rpx;display: flex;flex-wrap: wrap;">
							<view v-for="(item, index) in photoTypeList" :key="index">
								<view style="margin: 20rpx;background-color: white;border-radius: 20rpx;overflow: hidden" class="bg-img"
									@click="clickItem(item)">
									<view class="head-img">
										<image :src="item.imgSrc" style="width:225px;height:225px;radius:30rpx;" />
									</view>
								</view>
								<view style="margin-bottom: 10rpx;text-align: center;
				 font-size: 36rpx;font-weight: bold;color:#457D6F;max-width: 100%;">
									<view class="name-bg-img" style="padding: 0rpx 40rpx 20rpx 40rpx;min-width: 35%;">
										{{ item.name }}
									</view>
								</view>
<!-- 								<view style="color: rgb(50, 50, 50);collor:#457D6F;text-indent: 2em;font-size: 28rpx;">
									{{ item.number }}
								</view> -->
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
				config,
				photoTypeList: [],
				isShow: false,
				itemData: '',

				zhuchiId: 0,
			};
		},
		onLoad(options) {
			var that = this;
			let id = options.zhuchiId;
			that.zhuchiId = id;

			request({
				url: '/photoTypeInfo/findByZhuchi/' + id
			}).then((res) => {
				if (res.code === '0') {
					let obj = res.data;
					obj.forEach((item) => {
						if (item.fileIds) {
							let list = JSON.parse(item.fileIds)[0];
							item.imgSrc = config.DOWNLOAD_FILE_URL + list;
						}
					});
					this.photoTypeList = obj
				} else {
					uni.showToast({
						title: res.msg,
						icon: 'error'
					});
				}
			});
		},
		methods: {
			clickItem(item) {
				uni.navigateTo({
					url: '/pages/photo/index?typeId=' + item.id + "&typeName=" + item.name,
				})
			},
			gongYang(e) {
				let id = this.zhuchiId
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