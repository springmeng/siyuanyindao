<template>
	<view class="container">
		<top-layout topTitle="事迹详情"></top-layout>

		<main-layout :alignLeft="false">
			<template v-slot:contentPage>

				<uni-container-btns btnText='我要供养' :btnFunc="gongYang">
					<template v-slot:page>

						<view>
							<view class="nx_swiper">
								<swiper autoplay indicator-dots circular interval="3000">
									<swiper-item v-for="(item, index) in swiperList" :key="index">
										<image :src="item.imgSrc"></image>
									</swiper-item>
								</swiper>
							</view>
						</view>

						<view style="background-color: white;">
							<view class="nx_line">
								<view class="nx_line_title">{{ shiji.name }}</view>
								<view class="nx_line_description">{{ shiji.description }}</view>
							</view>

							<view class="container-item ql-editor">
								<rich-text :nodes="shiji.content"></rich-text>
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

	var app = getApp();
	export default {
		data() {
			return {
				zhuchiId: 0,

				shiji: {
					name: '',
					description: '',
					time: '',
					content: ''
				},

				// 给.scroll增删动画效果
				trans: 'trans',

				// 定位.scroll，初始在第2条.item的位置(因为第一条和最后一条相同)
				//这里省略了计算过程，给了经过计算的scrollBoxItemHeight值
				top: 5,

				// 记录.scroll的高度
				scrollBoxItemHeight: null,

				// 记录.item的高度
				scrollBoxHeight: null,

				// .item的条数
				itemCount: 2,

				timer: null,

				// 计时器的等待时间
				duration: 1000,

				hiddenmodalput: true,
				gongdejine: '',
				gongdezhu: '',
				userTextId: '',
				swiperList: []
			};
		},
		onShow() {},
		onLoad(options) {
			const id = options.shijiId;

			this.zhuchiId = options.zhuchiId;

			this.userTextId = id
			// this.setData({
			//     userTextId: id
			// });
			// 获取数据
			this.getDetail(id);
		},
		methods: {
			/**
			 * 点击tab页
			 */
			toTabPage: function(evt) {
				var dt = evt.currentTarget.dataset;
				var num = dt.num;
				app.globalData.toTabPage(num);
			},

			getDetail(id) {
				request({
					url: '/shijiInfo/' + id
				}).then((res) => {
					if (res.code === '0') {
						let obj = res.data;
						if (obj.content) {
							obj.content = obj.content.replace(/\<img/gi, '<img style="max-width:100%;height:auto" '); //正则替换
						}

						let swiperList = [];
						if (obj.filePath) {
							let filePath = obj.filePath.split('\\').join('/');
							let arrayPath = filePath.split(";");

							console.log('list', arrayPath)
							arrayPath.forEach((item) => {
								let imgObj = {};
								//imgObj.fileId = item;
								imgObj.imgSrc = config.FILE_BASE_URL + item;
								swiperList.push(imgObj);
							});
						}
						this.shiji = obj
						this.swiperList = swiperList
						// this.setData({
						//     shiji: obj,
						//     swiperList
						// });
					} else {
						uni.showToast({
							title: res.msg,
							icon: 'none'
						});
					}
				});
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
<style scoped lang="scss">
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