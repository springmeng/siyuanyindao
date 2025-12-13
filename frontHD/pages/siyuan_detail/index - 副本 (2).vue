<template>
	<view class="container">
		<!-- <image class="background" src="/static/images/bj.png"></image> -->
		
		<top-layout></top-layout>
		
		<nav-layout activeId="shiyuanjieshao"></nav-layout>

		<main-layout>
			<template v-slot:contentPage>
				

		<!-- <view class="mainContainer"> -->
		
		<view class="nx_line">
			<view style="margin: 20rpx;">
				 <uni-notice-bar showIcon single scrollable :fontSize="15" @click="advertiserClick(advertiserIndex)"
					:text="advertiser"  :speed="60" color="#FFFFFF" background-color="none" style="z-index:1"></uni-notice-bar>
			</view>			
			<view>
				<view style="height: 862rpx; overflow: hidden; position: relative; border-radius: 20rpx">
					<video :src="src" id="myVideo" style="width: 100%; height: 100%" :show-center-play-btn="false"
						:show-play-btn="true" controls autoplay objectFit="cover" :picture-in-picture-mode="['push', 'pop']"
						@enterpictureinpicture="bindVideoEnterPictureInPicture"
						@leavepictureinpicture="bindVideoLeavePictureInPicture"></video>
				</view>
			</view>
		</view>
		<view style="background-color: white;">
			<view style="padding-top: 15rpx;">
			</view>
<!-- 			<uni-cell-group :border="false" :customStyle="{'padding-bottom': '30rpx'}" :isLink="false">
			</uni-cell-group> -->
				<uni-section class="mb-10" title="寺院介绍"  type="line"></uni-section>
			
			<view class="ql-editor" style="padding: 30rpx;font-size: 32rpx;line-height: 69rpx">
				<rich-text :nodes="repairRichHtml(siyuanDetail?siyuanDetail.content:'')"></rich-text>
			</view>
		</view>
		
			</template>
		</main-layout>		
		<!-- </view>	 -->
	</view>
</template>

<script>
	import {request} from '@/request/request.js';
	import {config} from '@/request/config.js';
	import {repairRichText} from '@/utils/util.js';
	
	export default {
		data() {
			return {
				gongfoList: [],
				video: '',
				src: '',

				siyuanDetail: {
					content: ``
				},

				advertiser: '',
				advertiserList: [],
				advertiserTimer: null,
				advertiserIndex: 0,				
				
				post: {
					content: ''
				},
				

			};
		},
		onShow() {
			this.getVideoInfo();
			this.getDetailInfo();
			this.getAdvertiserInfo();
		},
		
		onHide() {
			if (this.advertiserTimer) {
				console.info("关闭公告定时器");
				clearInterval(this.advertiserTimer)
			}				
		},
		
		methods: {
			// 公告点击跳转
			advertiserClick(val) {
				//console.log('公告点击:', val)
				console.log('公告点击跳转:', this.advertiserList[val])
				uni.navigateTo({
				 	url: '/pages/siyuan_gonggao_detail/index?gonggaoId=' + this.advertiserList[val].id,
				})
			},
			
			getVideoInfo() {
				request({
					url: '/siyuanVideoInfo'
				}).then((res) => {
					if (res.code === '0') {
						const list = res.data;
						//let src = config.DOWNLOAD_FILE_URL + list.fileId;
						let src = config.FILE_BASE_URL + list.filePath;
						
						this.video = list,
						this.src = src
						// this.setData({
						//     video: list,
						//     src: src
						// });
					}
				});
			},

			getDetailInfo() {
				request({
					url: '/siyuanDetailInfo'
				}).then((res) => {
					if (res.code === '0') {
						const list = res.data;
						this.siyuanDetail = list
						// this.setData({
						//     siyuanDetail: list
						// });
					}
				});
			},

			getAdvertiserInfo() {
				request({
					url: '/siyuanAdvertiserInfo'
				}).then((res) => {
					if (res.code === '0') {
						let advertiserTemp = res.data;
						if (advertiserTemp && advertiserTemp.length > 0) {
							// let temp = []
							// advertiserTemp.forEach(e => {
							// 	temp.push(e.content)
							// })
							this.advertiserList = advertiserTemp;
							this.advertiser = advertiserTemp[0].title;
							
							this.startAdvertiserTimer();
						}
						// this.advertiser= list
						// this.setData({
						//     advertiser: list
						// });
					}
				});
			},
			
			startAdvertiserTimer() {
				console.info("开始公告定时器");
				//开始公告定时器
				this.advertiserTimer = setInterval(() => {
						//需要定时执行的代码
						if (this.advertiserList && this.advertiserList.length > 0) {
							this.advertiserIndex++;
							if (this.advertiserIndex>=this.advertiserList.length) {
								this.advertiserIndex = 0;
							}
							
							this.advertiser=this.advertiserList[this.advertiserIndex].title;
							
						}
					
					}, 5000)				
			},
				
			
			repairRichHtml(data) {
				return repairRichText(data)
			},
			bindVideoEnterPictureInPicture() {},

			bindVideoLeavePictureInPicture() {}
		}
	};
</script>
<style scoped lang="scss">
	@import './index.css';

	.container {
		font-size: 14px;
		line-height: 24px;
		
		background-image: url('~@/static/images/bj.png');
	}
	
	.mainContainer{
		width: 70%;
		margin-left: 55px;
    padding-top: 50px;		
	}
	
	.uni-noticebar-icon {
		z-index: 1;
	}
	
	.background {
		width: 100%;
		height: 100%;
		position: fixed;
		background-size: 100% 100%;
		// z-index: 0;
		/* filter: blur(5px); */
	}
	
	::v-deep .u-notice {
		margin: 15rpx;
	}

	::v-deep .u-notice-bar {
		border-radius: 20rpx;
		background: linear-gradient(to right, rgb(5, 177, 5), #457D6F);
	}
</style>