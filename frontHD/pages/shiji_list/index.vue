<template>
	<view class="container">
		<top-layout topTitle="事迹列表"></top-layout>

		<main-layout :alignLeft="false">
			<template v-slot:contentPage>

				<uni-container-btns btnText='我要供养' :btnFunc="gongYang">
					<template v-slot:page>

						<view style="height: 100%;padding-bottom: 20rpx;">
							<block v-for="(item, index) in shijiList" :key="index">
								<view style="margin: 20rpx;background-color: white;padding: 30rpx;border-radius: 20rpx;" class="bg-img"
									@click="clickItem(item)">

									<view class="head-img">
										<image :src="item.imgSrc" style="width:650rpx;height:300rpx;radius:40rpx;" />
									</view>

									<view style="center;margin-top: 30rpx;margin-bottom: 10rpx;
							 font-size: 36rpx;text-align: center;font-weight: bold;color:#457D6F;max-width: 100%;">
										<view class="name-bg-img" style="padding: 20rpx 40rpx 20rpx 40rpx;min-width: 35%;">
											{{ item.name }}
										</view>
									</view>
									<view
										style="color: rgb(50, 50, 50);padding-top: 20rpx;color:#457D6F;text-indent: 2em;font-size: 28rpx;">
										{{ item.description }}
									</view>

								</view>
							</block>
							<uni-pagination style="margin-top: 40rpx;" :total="total" :pageSize="pageSize" @change="change" />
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
				zhuchiId: '',
				shijiList: [],
				isShow: false,
				itemData: '',
				pageNum: 1,
				pageSize: 0,
				total: 0,
				hasPreviousPage: false,
				hasNextPage: false,
				startData: {
					clientX: 0,
					clientY: 0
				}
			};
		},
		onLoad(options) {
			this.zhuchiId = options.zhuchiId
			this.initData()
		},
		methods: {
			initData() {
				var that = this;
				let id = this.zhuchiId;
				request({
					url: '/shijiInfo/findByZhuchi/page/' + id + '?pageNum=' + this.pageNum,
					method: 'POST'
				}).then((res) => {
					if (res.code === '0') {
						let {
							pageNum,
							total,
							pageSize,
							hasPreviousPage,
							hasNextPage
						} = res.data
						this.pageNum = pageNum
						this.total = total
						this.pageSize = pageSize
						this.hasPreviousPage = hasPreviousPage
						this.hasNextPage = hasNextPage
						let obj = res.data.list;
						obj.forEach((item) => {
							// if (item.fileIds) {
							// 	let list = JSON.parse(item.fileIds)[0];
							// 	item.imgSrc = config.DOWNLOAD_FILE_URL + list;
							// }
							if (item.filePath) {
								let filePath = item.filePath.split('\\').join('/');
								let arrayPath = filePath.split(";");
								item.imgSrc = config.FILE_BASE_URL + arrayPath[0];
								//item.imgSrc = config.FILE_BASE_URL + filePath;
							}
						});
						this.shijiList = obj
					} else {
						uni.showToast({
							title: res.msg,
							icon: 'error'
						});
					}
				});
			},
			// change(pageNum, type) { // 当前页改变
			// 	this.pageNum = pageNum
			// 	this.initData()
			// },
			change(e) { // 当前页改变
				console.log(e);
				this.pageNum = e.current;
				this.initData()
			},
			clickItem(item) {
				uni.navigateTo({
					url: '/pages/shiji_detail/index?shijiId=' + item.id + "&zhuchiId=" + this.zhuchiId,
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