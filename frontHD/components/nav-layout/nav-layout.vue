<template>
	<view class="navContainer">
		<view class="uni-flex uni-column navButtonArea ">
			
			<block v-for="(item, index) in guideList" :index="index" :key="index">
				<view v-if="item.show" class="navButton " :class="item.active ? 'btnActiveImg' : 'btnDefaultImg'"     @click="clickNavBtn(item)">
					<text class="navBtnText" >{{item.text}}</text>
				</view>
			</block>
			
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
			hideIds : {
				type: String,			//需要隐藏的id串。  多个id以;分隔
				default: ''
			},			
			btnFunc :{
				type: Function,
				default: null
			},			
		},
		data() {
			return {
				guideList: [
					{
						url: '',
						text: '首页',
						id: 'home',
						navigator: '/pages/index/index',
						active: false,
						show: true,
					},{
						url: '/static/images/home/guide_01.png',
						text: '寺院介绍',
						id: 'shiyuanjieshao',
						navigator: '/pages/siyuan_detail/index',
						active: false,
						show: true,
					},{
						url: '/static/images/home/guide_02.png',
						text: '大殿介绍',
						id: 'dadianjieshao',
						navigator: '/pages/dadian_list/index',
						active: false,
						show: true,
					},{
						url: '/static/images/home/guide_03.png',
						text: '法会介绍',
						id: 'fahuijieshao',
						navigator: '/pages/fahui_list/index',
						active: false,
						show: true,
					}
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
			
			//处理隐藏
			if  (this.hideIds) {
				let arrayHideId = this.hideIds.split(";");
				let that = this;
				arrayHideId.forEach((itemId) => {
					that.guideList.forEach((btnItem) => {
						if (btnItem.id == itemId) {
							btnItem.show = false;
						}
					});					
				});			
			}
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
					uni.showToast({
						title: `点击${item.text}` ,
						icon: 'none'
					});
					
				}				
			},
		},
	}
</script>

<style>
	.navContainer {
		font-size: 14px;
		line-height: 24px;
		
/* 		position: fixed;
    right: 18%;		 */
	}

	.navButtonArea {
		height: 100%;
		/* width: 21%; */
		/* float: right; */
		top: 80rpx;
		/* position: relative; */
		
    position: fixed;
    /* right: 3%;		 */
		right: 50px;		
		z-index: 100;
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