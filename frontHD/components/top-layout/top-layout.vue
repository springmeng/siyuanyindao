<template>
	<view class="topContainer">
		<!-- <image class="background" src="/static/images/home-bg.png"></image> -->
		
		<image class="topImg" src="/static/images/top.png"></image>
		
		<view style="position: absolute; top: 18px; text-align: center; width: 100%">
			<text class="topTitle">{{topTitle}}</text>
		</view>		
	</view>
</template>

<script>
	import {config} from '@/request/config.js';
		
	export default {
		name:"top-layout",
		props: {
			topTitle : {
				type: String,
				default: config.ORG_NAME + '引导系统',		//寺院引导系统
			},
		},
		// created() {
		// 	console.info("current topTitle:" + this.topTitle)
			
		// 	if (this.topTitle=='') {
		// 		this.topTitle='寺院引导系统'
		// 	}
		// },
		data() {
			return {
				
			};
		}
	}
</script>

<style>
	.topContainer {
		font-size: 14px;
		line-height: 24px;
/* 		z-index: 100;
		position: relative; */
	}

	.topImg {
		
		width: 100%;
		height: 110rpx;
		position: absolute;
		left: 0;
		top: 0;
	}
	
	.topTitle {
		font-size: 2rem;
		font-weight: 600;
		font-family: cursive;
		color: white;
	}

</style>