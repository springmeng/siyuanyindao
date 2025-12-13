<template>
	<!-- <view class="container" :style="{height: windowHeight + 'px'}"> -->
	<view class="container" >
		<top-layout></top-layout>

		<nav-layout activeId="dadianjieshao"></nav-layout>

		<main-layout>
			<template v-slot:contentPage>
		
				<view class="uni-margin-wrap">
					<uni-grid :column="3" :show-border="false" :highlight="true" @change="dadianItemChange">
						<uni-grid-item v-for="(item, index) in dadianList" :index="index" :key="index">
							<view class="grid-item-box">
								<image :src="item.imgSrc" class="dadian-image" mode="aspectFill" />						
								<text class="text">{{item.name}}</text>
							</view>
						</uni-grid-item>
					</uni-grid>
				</view>	
		
			</template>
		</main-layout>		
	</view>
</template>

<script>
	import {request} from '@/request/request.js';
	import {config} from '@/request/config.js';	
	
	export default {
		data() {
			return {
				config,
				dadianList : [],
				windowHeight : 0,
			}
		},
		onLoad(){
		
		},
		onShow() {
			const sys = uni.getSystemInfoSync()
			this.windowHeight = sys.windowHeight	
						
			request({
				url: '/dadianInfo/front'
			}).then((res) => {
				if (res.code === '0') {
					let obj = res.data;
					obj.forEach((item) => {
						// if (item.fileIds) {
						// 	let list = JSON.parse(item.fileIds)[0];
						// 	item.imgSrc = config.DOWNLOAD_FILE_URL + list;
						// }
						
						if (item.filePath) {
							let filePaths = item.filePath.split('\\').join('/');
							let arrayPath = filePaths.split(";");
							item.imgSrc = config.FILE_BASE_URL + arrayPath[0];							
							
							//item.imgSrc = config.FILE_BASE_URL + filePath;
						}
													
					});
					this.dadianList = obj
				} else {
					uni.showToast({
						title: res.msg,
						icon: 'error'
					});
				}
			});
		},
				
		methods: {
			dadianItemChange(e) {
				let {
					index
				} = e.detail;
								
				// let user = uni.getStorageSync('user');
				// let loginPageUrl = '/pages/login/index?isTabBar=1&url=/pages/dadian_list/index' ;
				// if (!user) {
				// 	uni.navigateTo({
				// 		url: loginPageUrl
				// 	});
				// 	return;
				// } else {
				// 	//this.user = user
				// }
							
				let item  = this.dadianList[index];
				
				if(item) {
					uni.navigateTo({
						url: '/pages/dadian_detail/index?dadianId=' + item.id,
					})
				}
			},
		}
	}
</script>

<style lang="scss">
	.container {
		font-size: 14px;
		line-height: 24px;		
		min-height: 1080px;
		background-image: url('~@/static/images/bj.png');		
	}

	.uni-margin-wrap{
		margin-top: 50rpx;
	}
	
	.swiper {
		height: 300rpx;
	}
	.swiper-item {
		display: block;
		height: 300rpx;
		line-height: 300rpx;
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
	
	.dadian-image {
		width: 80%;
  //   height: 80%;
  //   border-radius: 25rpx;
		border:15px solid transparent; 
		border-image: url('~@/static/images/kuang_01.png');
		border-image-slice:15; 
		border-image-width:1 1 1 1; 
		border-image-outset:0; 
		border-image-repeat:round;		
	}

	.text {
		margin-top: 5px;
		color: white;
		font-size: 1.5rem;
		font-weight: 400;
		font-family: cursive;		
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
