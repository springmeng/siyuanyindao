<template>
		<view class="bottomButtonArea ">
			<view  class="bottomButton btnDefaultImg btnLeft"  @click="clickGoBackBtn">
				<text class="bottomBtnText" >返回</text>				
			</view>
						
			<view v-if="rightBtnText" class="bottomButton btnDefaultImg btnRight"  @click="clickRightBtn">
				<text class="bottomBtnText" >{{rightBtnText}}</text>				
			</view>
		</view>
</template>

<script>
	export default {
		name:"bottom-layout",
		
		props: {
			rightBtnText : {
				type: String,
				default: ''
			},
			rightBtnFunc :{
				type: Function,
				default: null
			},			
		},
				
		data() {
			return {
				
			};
		},
		
		methods: {
			clickRightBtn(e) {
				if (this.rightBtnFunc) {
					this.rightBtnFunc(e);
				}				
			},
			
			clickGoBackBtn(e){
				console.info("点击返回按钮")
				uni.navigateBack(1);
			}
		},
	}
</script>

<style>

	.bottomButtonArea {
		height: 74px;
		width: 100%;
		/* display: flex; */
		bottom:  0rpx;
		position: fixed;
	}

	.bottomButton {
		display: grid;
    align-items: center;		
		
		/* margin-top: 1.5rem;
		height: 98upx; */
		width: 190px; /* 256px; */
		height: 100%;
		
		margin: 0 10px;
		
		text-align: center;
		
		font-size: 1.5rem;
		font-weight: 400;
		font-family: cursive;
		
		background-image: url('~@/static/images/btn-bg.png');
    background-size: contain;
    background-repeat: round;		
	}

	.bottomBtnText{
		color:white;
	}
	
	.btnLeft{
		float: left;
	}
	
	.btnRight{
		float: right;
	}	
</style>