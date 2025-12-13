<template>
	<view class="mallNavContainer">
		<view class="uni-flex uni-column navButtonArea ">
			
			<view v-for="(item, index) in guideList" :index="index" :key="index" class="navButton " :class="item.active ? 'btnActiveImg' : 'btnDefaultImg'"     @click="clickNavBtn(item)">
				<text class="navBtnText" >{{item.text}}</text>
			</view>
		</view>
	</view>
</template>

<script>
	import loginUtil from '@/utils/loginUtil.js';
	
	export default {
		name: "nav-layout",
		props: {
			activeId : {
				type: String,
				default: ''
			},
			btnFunc :{
				type: Function,
				default: null
			},			
		},
		data() {
			return {
				guideList: [{
						url: '',
						text: '首页',
						id: 'home',
						navigator: '/pages/index/index',
						active: false,
					},{
						url: '/static/images/home/guide_01.png',
						text: '商品列表',
						id: 'shangpinliebiao',
						navigator: '/pages/goods_list/index',
						active: false,
					},{
						url: '/static/images/home/guide_02.png',
						text: '购物车',
						id: 'gouwuche',
						navigator: '/pages/cart/index',
						active: false,
					},{
						url: '/static/images/home/guide_08.png',
						text: '返回',
						id: 'goBack',
						navigator: '',
						active: false,
					},
				],

			};
		},

		created(){
			console.info("current activeId:" + this.activeId)
			this.guideList.forEach((btnItem) => {
				if (btnItem.id == this.activeId) {
					btnItem.active = true;
				}
			});					
		},
		methods: {
			clickNavBtn(item) {
				console.info("click nav btn:", item);
				
				if (item.needLogin) {
					let user = uni.getStorageSync('user');
					let pageUrl = '/pages/login/index?isTabBar=0' ;
					if (!user) {
						// uni.navigateTo({
						// 	url: pageUrl
						// });
						loginUtil.loginWithAnonymous();
						return;
					} else {
						//this.user = user
					}					
				}
				
				if (item.navigator) {
					uni.navigateTo({
						url: item.navigator,
					})					
				}else {
					if (item.id==='goBack'){
						if (getCurrentPages().length<=1) {
							uni.navigateTo({
								url: "/pages/index/index"
							});
						}else {
							uni.navigateBack(1);
						}						
					}else {
						uni.showToast({
							title: `点击${item.text}` ,
							icon: 'none'
						});
					}
					
				}				
			},
		},
	}
</script>

<style>
	.mallNavContainer {
		font-size: 14px;
		line-height: 24px;
		
/* 		position: fixed;
    right: 18%;		 */
	}

	.navButtonArea {
		height: 100%;
		/* width: 21%; */
		float: right;
		top: 80rpx;
		/* position: relative; */
		
    position: fixed;
    right: 3%;		
	}

	.navButton {
		display: grid;
    align-items: center;		
		
		margin-top: 1.5rem;
		width: 256px;
		height: 98upx;
		
		text-align: center;
		
		font-size: 1.5rem;
		font-weight: 400;
		font-family: cursive;
	}
	
	.btnDefaultImg {
		background-image: url('~@/static/images/nav-btn-default.png')
	}
	.btnActiveImg {
		background-image: url('~@/static/images/nav-btn-active.png')
	}
	
	.btnImg {
		width: 256px;
		white-space: normal;
		/* width: 98upx; */
		height: 98upx;
		overflow: hidden;
		padding: 0upx;
		
		/* margin-top: 0upx; */
		/* margin-left: 400upx; */
		float: right;
		/* text-align: left; */
		/* border-radius: 71upx; */
		font-size: 8upx;
		line-height: 98upx;
	}	
	
	.navBtnText{
		color:white;
	}
</style>