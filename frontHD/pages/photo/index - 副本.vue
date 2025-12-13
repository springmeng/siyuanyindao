<template>
	<view style="height: 100%;padding-bottom: 20rpx;display: flex;flex-wrap: wrap;">
		<view v-for="(item, index) in photoList" :key="index">
			<view style="margin:20rpx;background-color: white;border-radius: 20rpx;" class="bg-img" @click="clickItem(item)">
				<view class="head-img">
					<image :src="item.imgSrc" style="width:200rpx;height:200rpx;radius:30rpx;" @click="previewImg(index)"  />
				</view>
			</view>
		</view>
	</view>
</template>
<script>
	import {request} from '@/request/request.js';
	import {config} from '@/request/config.js';
	
	export default {
		data() {
			return {
				config,
				photoList: [],
				isShow: false,
				itemData: ''
			};
		},
		onLoad(options) {
			var that = this;
			let id = options.typeId;
			request({
				url: '/photoInfo/findByType/' + id
			}).then((res) => {
				if (res.code === '0') {
					let obj = res.data;
					obj.forEach((item) => {
						if (item.fileIds) {
							let list = JSON.parse(item.fileIds)[0];
							item.imgSrc = config.DOWNLOAD_FILE_URL + list;
						}
					});
					this.photoList = obj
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
					url: '/pages/photo/index?typeId=' + item.id,
				})
			},
			previewImg(index) {
				let _this = this;
				let imgsArray = [];
				for (let i = 0; i < this.photoList.length; i++) {
					imgsArray.push(this.photoList[i].imgSrc);
				}
				// // #ifdef MP
				// uni.previewImage({
				// 	current: index - 1,
				// 	urls: imgsArray,
				// 	indicator: 'number',
				// 	loop: true
				// });
				// // #endif
				uni.previewImage({
					urls: imgsArray,
					current: index - 1,
					indicator: "default",
					loop: true
				})
			},
		}
	};
</script>
<style lang="scss" scoped>
	@import './index.css';
</style>