<template>
	<view class="container">
		<!-- <image class="background" src="/static/images/home-bg.png"></image> -->

		<swiper class="swiper"  :style="{height:windowHeight + 'px'}"  circular :indicator-dots="indicatorDots" :autoplay="autoplay" :interval="interval"
			:duration="duration" >
			<swiper-item v-for="(item, index) in bannerList" :index="index" :key="index">
				<view class="swiper-item" :style="{height:windowHeight +'px', lineHeight:windowHeight + 'px'}">
					<image mode="scaleToFill" style="width: 100%; height: 100%;" :src="item.imgSrc"></image>
				</view>
			</swiper-item>
		</swiper>			
				
		<top-layout></top-layout>
		
		<nav-layout activeId="home" hideIds="home"></nav-layout>
	
		
<!-- 		<main-layout>
			<template v-slot:contentPage>
				<view class="nx_line">

				</view>

			</template>
		</main-layout>
		 -->


	</view>
</template>

<script>
	import {request	} from '@/request/request.js';
	import {config} from '@/request/config.js';
	import loginUtil from '@/utils/loginUtil.js';
		
	export default {
		data() {
			return {
				
				indicatorDots: true,
				autoplay: true,
				interval: 5000,
				duration: 600,
				bannerList: [
					{
						imgSrc: '/static/images/home-bg.png',
					}					
				],
				nvueWidth: 730,
				
				windowHeight : 900,
			}
		},
		
		onLoad(){
			loginUtil.loginWithAnonymous();
		},
		
		onShow() {
			const sys = uni.getSystemInfoSync();
			this.windowHeight = sys.windowHeight;	
			
			this.getSiyuanImageInfoList();
		},
				
		methods: {
			
			getSiyuanImageInfoList() {
				//获取寺院背景图
				var that = this;

				let data = {
					kind: 10,
				};

				var url = '/siyuanImageInfo/front/page?pageNum=1&pageSize=10';
				request({
					url: url,				
					data: data,	
					method: 'POST'
				}).then((res) => {
					if (res.code === '0') {
						let bannerList = res.data.list;
						if (bannerList.length > 0) {
							that.bannerList = [];
						}
						
						bannerList.forEach((imgItem) => {
							if (imgItem.filePath) {
								
								let filePath = imgItem.filePath.split('\\').join('/');							
								
								let imgObj = {};
								imgObj.imgSrc = config.FILE_BASE_URL + filePath;
								that.bannerList.push(imgObj);
							}
					
						});
						
					} 
				});
			},
						
		}
	}
</script>

<style lang="scss">
	.container {
		font-size: 14px;
		line-height: 24px;
		// min-height: 940px;
	}

	.background {
		width: 100%;
		height: 100%;
		position: fixed;
		background-size: 100% 100%;
		z-index: 0;
		/* filter: blur(5px); */
	}

	.topImg {
		width: 100%;
		height: 110rpx;
		position: fixed;
		left: 0;
		top: 0;
	}
	
	.topTitle {
		font-size: 2rem;
		font-weight: 600;
		font-family: cursive;
		color: white;
	}

	.navButtonArea {
    height: 100%;
    width: 30%;
    float: right;
    top: 120rpx;
    position: relative;
	}
	
	.navButton {
		margin-top: 1rem;
		width: 256px;
		
		font-size: 1.5rem;
		font-weight: 400;
		font-family: cursive;		
	}
	
	.demo-uni-col {
		height: 72rpx;
		border-radius: 5px;
	}

	.dark_deep {
		background-color: #99a9bf;
	}

	.dark {
		background-color: #d3dce6;
	}

	.light {
		background-color: #e5e9f2;
	}
	
	.swiper {
		// height: 900px;
	}
	.swiper-item {
		display: block;
		// height: 900px;
		// line-height: 900px;
		text-align: center;
	}
	.swiper-list {
		margin-top: 40rpx;
		margin-bottom: 0;
	}
	.uni-common-mt {
		margin-top: 60rpx;
		position: relative;
	}
	.info {
		position: absolute;
		right: 20rpx;
	}
	.uni-padding-wrap {
		width: 550rpx;
		padding: 0 100rpx;
	}
	
	.guide-image {
		width: 90%;
    height: 100%;
    border-radius: 25rpx;
	}

	.text {
		font-size: 14px;
		margin-top: 5px;
	}



	.grid-dynamic-box {
		margin-bottom: 15px;
	}

	.grid-item-box {
		flex: 1;
		// position: relative;
		/* #ifndef APP-NVUE */
		display: flex;
		/* #endif */
		flex-direction: column;
		align-items: center;
		justify-content: center;
		padding: 15px 0;
	}

	.grid-item-box-row {
		flex: 1;
		// position: relative;
		/* #ifndef APP-NVUE */
		display: flex;
		/* #endif */
		flex-direction: row;
		align-items: center;
		justify-content: center;
		padding: 15px 0;
	}

	.grid-dot {
		position: absolute;
		top: 5px;
		right: 15px;
	}



	/* #ifdef H5 */
	@media screen and (min-width: 768px) and (max-width: 1425px) {
	// 	.swiper {
	// 		height: 630px;
	// 	}
	}

	@media screen and (min-width: 1425px) {
	// 	.swiper {
	// 		height: 830px;
	// 	}
	}

	/* #endif */
		
	.mb-10 {
		margin-bottom: 10px;
	}	
</style>

