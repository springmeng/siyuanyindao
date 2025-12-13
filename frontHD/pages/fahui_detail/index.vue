<template>

	<view class="container">
		<top-layout topTitle="法会详情"></top-layout>

		<main-layout :alignLeft="false">
			<template v-slot:contentPage>

				<uni-container-btns btnText="法会预约" :btnFunc="openPopup">
					<template v-slot:page>
						<view style="height: 100%;">
							<view class="index" >
								<view class="nx_swiper">
									<swiper autoplay indicator-dots circular interval="3000">
										<swiper-item v-for="(item, index) in swiperList" :key="index">
											<image :src="item.imgSrc" mode="aspectFill"></image>
										</swiper-item>
									</swiper>
								</view>


								<view class="nx_line">
									<view class="nx_line_title">{{ fahuiInfo.title }}</view>
									<view class="nx_line_description">{{ fahuiInfo.description }}</view>
								</view>
								<view style="background-color: white;padding-bottom: 20rpx;">
									<uni-section title="详情" type="line"></uni-section>
								</view>
								<view class="container-item align-center ql-editor">
									<rich-text :nodes="fahuiInfo.content"></rich-text>
								</view>
								<view style="height:70rpx"></view>
							</view>
							<uni-popup ref="popup" type="bottom" :is-mask-click="false" background-color="white" :round="10">
								<view style="height:10rpx"></view>

								<view class="input" style="margin-bottom: 10px" v-for="(item,index) in fahuiItemInputInfoList">
									<text class="texts"> <text style="color:red;padding-right:10rpx;">※</text>{{item.name}}:</text>
									<view style="margin:20rpx 20rpx 0rpx 20rpx;">
										<uni-easyinput :inputBorder="false" type="text" :placeholder="item.placeHolder"
											v-model="item.inputValue" class="inputs" placeholder-class="inputPlace"></uni-easyinput>
									</view>
								</view>

								<view class="input" style="margin-bottom: 10px">
									<view class="money-list" style="margin-bottom: 20px">
										<block v-for="(item, index) in fahuiInfo.fahuiItemInfos" :key="index">
											<view class="money-list-item2 money-selected " style="color: white"
												v-if="fahuiItemId == item.id" @tap="moneyClick(item)">
												{{ item.name }}<text v-if="item.money >= 0">（¥{{ item.money }}）</text><text v-else>（自定义）</text>
											</view>

											<view class="money-list-item2" v-else @tap="moneyClick(item)">
												{{ item.name }}<text v-if="item.money >= 0">（¥{{ item.money }}）</text><text v-else>（自定义）</text>
											</view>
										</block>
									</view>

									<view>
										<view v-if="itemMoney < 0 " style="display: inline-flex;align-items: center">
											<text class="totalMoney">合计费用:</text>
											<uni-easyinput  type="digit"   maxlength=4 placeholder="请输入金额"
												v-model="money" class="totalMoney" placeholder-class="inputPlace"></uni-easyinput>
										</view>
										<view v-else>
											<text class="totalMoney" v-if="money === ''" >合计费用:{{ money}}</text>
											<text class="totalMoney" v-else >合计费用:{{ money<=0?"免费": money}}</text>
										</view>
									</view>
								</view>

								<uni-row style="margin: 10px 0px;">
									<uni-col :offset="2" :span="9" style="text-align: center">
										<uni-button-submit @click="closePopup" text="取消"></uni-button-submit>
									</uni-col>
									<uni-col :offset="2" :span="9" style="text-align: center">
										<uni-button-submit @click="confirm" text="确认"></uni-button-submit>
									</uni-col>
								</uni-row>
							</uni-popup>
						</view>
					</template>
				</uni-container-btns>

			</template>
		</main-layout>


	</view>
</template>

<script>
	import {request} from '@/request/request.js';
	import {config} from '@/request/config.js';
	import {navToLogin} from '@/utils/util.js';	
	import loginUtil from '@/utils/loginUtil.js';

	export default {
		data() {
			return {
				fahuiUserInfo: [],

				// 给.scroll增删动画效果
				trans: 'trans',

				// 定位.scroll，初始在第2条.item的位置(因为第一条和最后一条相同)
				//这里省略了计算过程，给了经过计算的scrollBoxItemHeight值
				top: 5,

				// 记录.scroll的高度
				scrollBoxItemHeight: null,

				// 记录.item的高度
				scrollBoxHeight: null,

				// .item的条数
				itemCount: 2,

				timer: null,

				// 计时器的等待时间
				duration: 1000,

				fahuiItemId: '',
				gongdejine: '',
				gongdezhu: '',
				fahuiId: '',

				fahuiInfo: {
					title: '',
					description: '',
					content: '',
					fahuiItemInfos: []
				},
				fahuiItemInputInfoList: [],
				swiperList: '',
				phone: '',
				money: '',
				type: '',
				itemMoney: 0,
			};
		},
		onShow() {

		},
		onLoad(options) {
			this.fahuiId = options.id;

			this.loginUrlParas = '?isTabBar=1&url=' + encodeURIComponent('/pages/fahui_detail/index?id='+ this.fahuiId);			
			
			// 获取数据
			this.getDetail(options.id);
		},
		methods: {
			getDetail(id) {
				request({
					url: '/fahuiInfo/' + id
				}).then((res) => {
					if (res.code === '0') {
						let obj = res.data;
						if (obj.content) {
							obj.content = obj.content.replace(/\<img/gi, '<img style="max-width:100%;height:auto" '); //正则替换
						}

						if (obj.content2) {
							obj.content2 = obj.content2.replace(/\<img/gi, '<img style="max-width:100%;height:auto" '); //正则替换
						}

						let swiperList = [];
						if (obj && obj.filePath) {
							let filePaths = obj.filePath.split('\\').join('/');
							let arrayPath = filePaths.split(";");

							arrayPath.forEach((imgItem) => {
								let imgObj = {};
								imgObj.imgSrc = config.FILE_BASE_URL + imgItem;
								swiperList.push(imgObj);
							});

						}

						// if (obj.video) {
						// 	obj.videoSrc = config.DOWNLOAD_FILE_URL + obj.video;
						// }
						this.fahuiInfo = obj
						this.swiperList = swiperList
						// this.setData({
						//     fahuiInfo: obj,
						//     swiperList
						// });
					} else {
						uni.showToast({
							title: res.msg,
							icon: 'none'
						});
					}
				});
			},


			scrollFun() {
				let _this = this; // 本网站箭头函数的语法高亮有问题...
				this.timer = setTimeout(function() {
					// 滚动到最后一条后，去掉动画，改变duration为0，立刻定位到第一条
					if (_this.top >= _this.scrollBoxHeight) {

						this.trans = ''
						this.top = 0
						this.duration = 0
						// 继续
						_this.scrollFun();

						// _this.setData(
						//     {
						//         trans: '',
						//         top: 0,
						//         duration: 0
						//     },
						//     function () {
						//         // 继续
						//         _this.scrollFun();
						//     }
						// );
					} else {
						_this.top += 20;
						this.trans = 'trans'
						this.top = _this.top
						this.duration = 4000
						// _this.setData(
						//     {
						//         trans: 'trans',
						//         top: _this.top,
						//         duration: 4000
						//     },
						//     function () {
						//         _this.scrollFun();
						//     }
						// );
					}
				}, _this.duration);
			},



			openPopup: function(e) {
				let that = this;
				console.log('openPopup==', e)

				let user = uni.getStorageSync('user');

				if (!user) {
					//navToLogin(that.loginUrlParas);
					loginUtil.loginWithAnonymous();							
					return;
				} else {
					//this.user = user
				}
				
				request({
					url: '/checkLogin',
					data: {
						token : user.token,		//会话令牌
					},
					method: 'POST'
				}).then((res) => {
					if (res.code === '0') {
						that.gongdezhu = ''
						that.phone = ''
						that.gongdejine = 0

						//弹出供养窗
						if (that.fahuiInfo.content) {
							//自动选择 随喜
							that.fahuiInfo.fahuiItemInfos.forEach(item => {
								if (item.name === '随喜') {
									that.itemSelect(item.money, item.id); 
								}
							});			
														
							that.$refs.popup.open();
						}
						
					}else if (res.code === '401') {
					// 		uni.showToast({
					// 			title: '登录已失效，请重新登录',
					// 			icon: 'error',
					// 			duration: 2000
					// 		});
														
					// 		navToLogin(that.loginUrlParas);
						console.log('登录已失效，重新登录');
						loginUtil.loginWithAnonymous();							
					} else {
						console.log('检查会话失败！需要重新登录');
						//navToLogin(that.loginUrlParas);
						loginUtil.loginWithAnonymous();			
					}							
					
				});


			},
			closePopup() {
				this.$refs.popup.close();
			},

			onInput: function(e) {
				// let gongdejine = e;
				// if (parseFloat(gongdejine) <= 0) {
				// 	this.gongdejine = 0
				// 	// this.setData({
				// 	//     gongdejine: 0
				// 	// });
				// 	return;
				// }
				// this.gongdejine = parseInt(gongdejine)
				// // this.setData({
				// //     gongdejine: parseInt(gongdejine)
				// // });
			},

			onInput2: function(e) {
				//this.gongdezhu = e;

				// this.setData({
				//     gongdezhu: gongdezhu
				// });
			},


			confirm() {
				let user = uni.getStorageSync('user');
				if (!user) {
					//navToLogin(that.loginUrlParas);
					loginUtil.loginWithAnonymous();			
					return;
				}
				var that = this;
				let money = this.money;
				let itemId = this.fahuiItemId;
				let fahuiItemInputInfoList = this.fahuiItemInputInfoList
				let flag = false;
				
				if (itemId) {
					
				}else {
					uni.showToast({
						title: '请选择法会项目',
						icon: 'error',
						duration: 2000
					});
					return;					
				}
				
				fahuiItemInputInfoList.forEach(item => {
					if (!item.inputValue) {
						uni.showToast({
							title: "请填写" + item.name,
							icon: 'error'
						});
						flag = true;
						return;
					}
				})
				if (flag) {
					return;
				}

			
				//if (money && money >= 0) {
				if (money && money > 0) {
					request({
						url: '/fahuiUserInfo',
						data: {
							token : user.token,		//会话令牌
							fahuiId: that.fahuiInfo.id,
							userId: user.id,
							fahuiUserInputInfoList: fahuiItemInputInfoList,
							money,
							itemId
						},
						method: 'POST'
					}).then((res) => {
						if (res.code === '0') {
							let newOrder = res.data;
							console.log('提交法会订单成功.订单号=' + newOrder.orderNo);
							
							that.closePopup();
							
							// let tiem = setTimeout(function() {
							// 	uni.showToast({
							// 		title: '提交法会订单成功',
							// 		icon: 'success',
							// 		duration: 2000
							// 	});
							// 	clearTimeout(tiem)
							// }, 1000);

							uni.showToast({
								title: '提交法会订单成功',
								icon: 'success',
								duration: 2000
							});
							

							// this.fahuiItemId = ''
							// this.gongdezhu = ''
							// this.phone = ''
							// this.money = ''
							// this.itemMoney = 0
							// this.getDetail(that.fahuiInfo.id);

							//转到支付页面
							uni.navigateTo({
								url: "/pages/order_pay/index?no=" + newOrder.orderNo + "&type=30&price=" + newOrder.money 
							});
						}else if (res.code === '401') {
								console.log('提交法会订单失败！需要重新登录');
								// uni.showToast({
								// 	title: '登录已失效，请重新登录',
								// 	icon: 'error',
								// 	duration: 2000
								// });

								// navToLogin(that.loginUrlParas);															
								loginUtil.loginWithAnonymous();			
						} else {
							uni.showToast({
								title: '法会预约失败!' + res.msg,
								icon: 'error'
							});
						}
					});
					

				} else {
					uni.showToast({
						title: '无效合计费用',
						icon: 'error',
						duration: 2000
					});
					return;
				}
			},

			moneyClick(item) {
			this.itemSelect(item.money, item.id)
			},
			
			itemSelect(money, itemId ) {
				this.itemMoney = money
				if  (money<0) {
					//自定义 金额
					this.money = 0.01
				}else {
					this.money = money
				}
				
				this.fahuiItemId = itemId
				this.fahuiInfo.fahuiItemInfos.forEach(item => {
					if (item.id == itemId) {
						this.fahuiItemInputInfoList = item.fahuiItemInputInfoList
					}
				})
			},

		}
	};
</script>
<style lang="scss" scoped>
	@import './index.scss';

	.container {
		font-size: 14px;
		line-height: 24px;
		min-height: 1080px;
		background-image: url('~@/static/images/bj.png');
		background-size: cover;
		background-repeat: no-repeat;
		height: 100%;
		// padding-bottom: 50rpx;
	}
	
	.totalMoney{
		font-size: 20px;
		font-weight: bold;
		color: red;
	}	
</style>