<script>
	export default {
		onLaunch: function() {
			//console.warn('当前组件仅支持 uni_modules 目录结构 ，请升级 HBuilderX 到 3.1.0 版本以上！')
			console.log('App Launch')
		},
		onShow: function() {
			console.log('App Show')
		},
		onHide: function() {
			console.log('App Hide')
		}
	}
</script>

<style lang="scss">
	/*每个页面公共css */
	@import '@/uni_modules/uni-scss/index.scss';
	
	/* #ifndef APP-PLUS-NVUE */
		/* uni.css - 通用组件、模板样式库，可以当作一套ui库应用 */
		// @import './common/css/uni.scss';
		@import './common/css/uni.css';
			
		@import '@/static/customicons.css';
		// 设置整个项目的背景色
		page {
			background-color: #f5f5f5;
			height: 100%;
			font-size: 28rpx;		
		}
	/* #endif */
	
	/* H5 兼容 pc 所需 */
	/* #ifdef H5 */
		@media screen and (min-width: 768px) {
			body {
				overflow-y: scroll;
			}
		}

		/* 顶栏通栏样式 */
		/* .uni-top-window {
			left: 0;
			right: 0;
		} */

		uni-page-body {
			background-color: #F5F5F5 !important;
			min-height: 100% !important;
			height: auto !important;
		}

		.uni-top-window uni-tabbar .uni-tabbar {
			background-color: #fff !important;
		}

		.uni-app--showleftwindow .hideOnPc {
			display: none !important;
		}

	/* #endif */
	
	
	.example-info {
		font-size: 14px;
		color: #333;
		padding: 10px;
	}
</style>
