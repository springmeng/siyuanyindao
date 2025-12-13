<template>
	<view class="container">
		<top-layout :topTitle="dadian.name"></top-layout>

		<main-layout :alignLeft="false">
			<template v-slot:contentPage>

				<uni-container-btns btnText='我要供殿' :btnFunc="gongDian">
					<template v-slot:page>

						<view>
							<view class="nx_swiper">
								<swiper autoplay indicator-dots circular interval="3000">
									<swiper-item v-for="(item, index) in bannerList" :key="index">
										<image :src="item.imgSrc"></image>
									</swiper-item>
								</swiper>
							</view>
						</view>

						<view v-if="videoSrc" class="nx_line">
							<view>
								<uni-section class="mb-10" title="大殿视频" type="line"></uni-section>

								<view style="height: 862rpx; overflow: hidden; position: relative; border-radius: 20rpx">
									<video :src="videoSrc" id="myVideo" style="width: 100%; height: 100%" :show-center-play-btn="false"
										:show-play-btn="true" controls autoplay objectFit="cover" :picture-in-picture-mode="['push', 'pop']"
										@enterpictureinpicture="bindVideoEnterPictureInPicture"
										@leavepictureinpicture="bindVideoLeavePictureInPicture"></video>
								</view>
							</view>
						</view>

						<view style="background-color: white;">
							<view style="padding-top: 15rpx;">
							</view>

							<uni-section class="mb-10" title="大殿介绍" type="line"></uni-section>

							<view v-if="dadian.content" class="ql-editor" style="padding: 30rpx;font-size: 32rpx;line-height: 69rpx">
								<rich-text :nodes="repairRichHtml(dadian?dadian.content:'')"></rich-text>
							</view>
						</view>


							<uni-popup ref="popup" type="bottom" :is-mask-click="false" background-color="white" :round="10">
								<view style="height:10;"></view>
<!-- 								<view class="input" style="margin-bottom: 10px" @click="selectGong">
									<text class="texts" style="margin-right: 20rpx;"> <text
											style="color:red;padding-right:10rpx">※</text>{{ type }}:</text>
									<view style="margin-left:20rpx">
										<input type="text" data-typename="jine" disabledColor="#fff" disabled border="none"
											:placeholder="'请选择' + type" v-model="itemName" class="inputs" placeholder-class="inputPlace" />
									</view>
								</view> -->
								<view class="input" style="margin-bottom: 10px">
									<text class="texts"><text style="color:red;padding-right:10rpx">※</text>缘主:</text>
									<uni-easyinput style="padding-left: 20rpx;" confirm-type="send" type="textarea" autoHeight
										:inputBorder="false" maxlength="100" v-model="gongdezhu" placeholder="请填写缘主"
										placeholder-class="inputPlace"></uni-easyinput>
								</view>
								<view class="input" style="margin-bottom: 10px">
									<text class="texts"><text style="color:red;padding-right:10rpx">※</text>手机号:</text>
									<uni-easyinput confirm-type="send" type="number" :inputBorder="false" maxlength="11" v-model="phone"
										placeholder="请填写手机号" placeholder-class="inputPlace"></uni-easyinput>
								</view>

								<view class="input" style="margin-bottom: 10px">
									<view style="display: inline-flex;align-items: center">
										<text class="totalMoney">费用(元):</text>
										<uni-easyinput  type="digit"   maxlength=4 placeholder="请输入金额"
											v-model="money" class="totalMoney" placeholder-class="inputPlace"></uni-easyinput>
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

					</template>
				</uni-container-btns>
			</template>
		</main-layout>

	</view>
</template>

<script>
	import {
		request
	} from '@/request/request.js';
	import {
		config
	} from '@/request/config.js';
	import {
		repairRichText
	} from '@/utils/util.js';
	
	import loginUtil from '@/utils/loginUtil.js';
	
	export default {
		data() {
			return {
				id: 0,
				video: '',
				videoSrc: '',

				bannerList: [],

				dadian: {
					content: '',
					name: '',
				},

				advertiser: '',
				advertiserList: [],
				post: {
					content: ''
				},

				advertiserTimer: null,
				advertiserIndex: 0,
				

				type:'供殿',
				gongdejine: 0,
				gongdezhu: '',
				phone: '',
				moneyIndex: '',
				money: '',
				day: '',				
			};
		},
		onShow() {
			//this.getVideoInfo();
			this.getDetailInfo();
			//this.getAdvertiserInfo();
		},

		onLoad(options) {
			this.id = options.dadianId;
		},
		onUnload() {
			// 	if (this.advertiserTimer) {
			// 		console.info("关闭公告定时器");
			// 		clearInterval(this.advertiserTimer)
			// 	}
		},

		methods: {
			// // 公告点击跳转
			// advertiserClick(val) {
			// 	//console.log('公告点击:', val)
			// 	console.log('公告点击跳转:', this.advertiserList[val])
			// 	uni.navigateTo({
			// 		url: '/pages/siyuan_gonggao_detail/index?gonggaoId=' + this.advertiserList[val].id,
			// 	})
			// },


			getDetailInfo() {
				this.bannerList = [];
				this.videoSrc = "";

				if (!this.id) {
					return;
				}

				request({
					url: '/dadianInfo/' + this.id
				}).then((res) => {
					if (res.code === '0') {
						let obj = res.data;

						if (obj.filePath) {
							let filePaths = obj.filePath.split('\\').join('/');
							let arrayPath = filePaths.split(";");


							arrayPath.forEach((imgItem) => {
								let imgObj = {};
								imgObj.imgSrc = config.FILE_BASE_URL + imgItem;
								this.bannerList.push(imgObj);
							});
						}

						//如果有视频
						if (obj.videoFilePath) {
							this.videoSrc = config.FILE_BASE_URL + obj.videoFilePath;
						}

						if (obj.content) {
							obj.content = obj.content.replace(/\<img/gi, '<img style="max-width:100%;height:auto" '); //正则替换
						}
						this.dadian = obj

					} else {
						uni.showToast({
							title: res.msg,
							icon: 'error'
						});
					}
				});

			},


			repairRichHtml(data) {
				return repairRichText(data)
			},

			gongDian(e) {
				console.info("供养大殿=" + this.dadian.id);
				
				//显示弹出窗
				this.openPopup(e);
			},

			openPopup: function(e) {
				let  that = this;
				console.log('openPopup==', e)

				let user = uni.getStorageSync('user');
				let loginPageUrl = '/pages/login/index?isTabBar=1&url=/pages/dadian_detail/index$dadianId-'+this.id;

				if (!user) {
					// uni.navigateTo({
					// 	url: loginPageUrl
					// });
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
						//弹出供养窗
						that.$refs.popup.open();
						
					}else if (res.code === '401') {
					// 		uni.showToast({
					// 			title: '登录已失效，请重新登录',
					// 			icon: 'error',
					// 			duration: 2000
					// 		});
														
					// 		uni.navigateTo({
					// 			url: loginPageUrl
					// 		});
						console.log('登录已失效，重新登录');
						loginUtil.loginWithAnonymous();
					} else {
						console.log('检查会话失败！需要重新登录');
						uni.navigateTo({
							url: loginPageUrl
						});	
					}							
					
				});


			},
			closePopup() {
				this.$refs.popup.close();
			},
			
			
			confirm() {
				let user = uni.getStorageSync('user');
				let loginPageUrl = '/pages/login/index?isTabBar=1&url=/pages/dadian_detail/index$dadianId-'+this.id;

				if (!user) {
					// uni.navigateTo({
					// 	url: loginPageUrl
					// });
					loginUtil.loginWithAnonymous();	
					return;
				} else {
					//this.user = user
				}
								
				//弹出确认 
				var that = this;
				let gongdezhu = this.gongdezhu;
				let phone = this.phone;
				let money = this.money;
				let itemId = this.id;
				// if (itemId) {

				// } else {
				// 	uni.showToast({
				// 		title: '请选择' + this.type,
				// 		icon: 'error',
				// 		duration: 2000
				// 	});
				// 	return;
				// }
				if (gongdezhu) {} else {
					uni.showToast({
						title: '请填写缘主',
						icon: 'error',
						duration: 2000
					});
					return;
				}
				if (phone) {} else {
					uni.showToast({
						title: '请填写手机号',
						icon: 'error',
						duration: 2000
					});
					return;
				}
				if (phone) {
					let reg = /^[1][3,4,5,7,8][0-9]{9}$/;
					if (!reg.test(phone)) {
						uni.showToast({
							title: '请填写正确的手机号',
							icon: 'error',
						});
						return;
					}
				}

				if (!money || money<0.01) {
					uni.showToast({
						title: '无效合计费用',
						icon: 'error',
						duration: 2000
					});
					return;
				}
				
				request({
					url: '/gongUserInfo',
					data: {
						itemId: itemId,
						type: "供殿",
						day: this.day,
						token : user.token,		//会话令牌
						userId: user.id,
						gongdezhu: gongdezhu,
						money,
						phone
					},
					method: 'POST'
				}).then((res) => {
					if (res.code === '0') {
							let newOrder = res.data;
							console.log('提交福田订单成功.订单号=' + newOrder.orderNo);
													

						that.closePopup();
						
						uni.showToast({
							title: '提交福田订单成功',
							icon: 'success',
							duration: 2000
						});

						
						//转到支付页面
						uni.navigateTo({
							url: "/pages/order_pay/index?no=" + newOrder.orderNo + "&type=20&price=" + newOrder.money + "&name=供殿" 
						});

					}else if (res.code === '401') {
							console.log('提交福田订单失败！需要重新登录');
							// uni.showToast({
							// 	title: '登录已失效，请重新登录',
							// 	icon: 'error',
							// 	duration: 2000
							// });
														
							// uni.navigateTo({
							// 	url: loginPageUrl
							// });														
							loginUtil.loginWithAnonymous();
							
					} else {
						uni.showToast({
							title: '供殿失败!' + res.msg,
							icon: 'error'
						});
					}
				});

			},
			
			bindVideoEnterPictureInPicture() {},

			bindVideoLeavePictureInPicture() {},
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
		padding-bottom: 50rpx;
	}

	.totalMoney{
		font-size: 20px;
		font-weight: bold;
		color: red;
	}
	
	::v-deep .u-notice {
		margin: 15rpx;
	}

	::v-deep .u-notice-bar {
		border-radius: 20rpx;
		background: linear-gradient(to right, rgb(5, 177, 5), #457D6F);
	}
</style>