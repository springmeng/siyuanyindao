<template>
	<view class="mainContainer" :class="alignLeft ? 'alignLeft' : 'alignCenter'" >
		<slot name="contentPage"></slot>
		<!-- <view style="height: 50rpx;" ></view> -->
	</view>
</template>

<script>
	export default {
		name:"main-layout",
		
		props: {
			alignLeft:{
				type: Boolean,
				default: true
			},			
		},
				
		data() {
			return {
				
			};
		}
	}
</script>

<style>
	.mainContainer{
		width: 70%;
		/* margin-left: 55px; */
    padding-top: 60px;		
	}
	
	.alignCenter{
		margin: 0 auto;
	}
	
	.alignLeft{
		/* margin-left: 55px; */
		margin-left: 5%; 
		
	}
	
</style>