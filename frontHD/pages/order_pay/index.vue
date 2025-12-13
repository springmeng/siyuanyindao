<template>
	<view class="container">
		<top-layout topTitle="支付"></top-layout>

		<main-layout :alignLeft="false">
			<template v-slot:contentPage>

				<total-layout btnText='确认支付' :isShowPrice="false" :btnBackFunc="goBack" :btnWantToFunc="confirmPay"
					:price="totalPrice">
					<template v-slot:page>

						<view class="list" :style="{height: windowHeight + 'px'}">
							<view class="price-area">
								<view class="price-title">应付金额：</view>
								<view class="shop-price">
									<text>¥</text>
									<text class="shop-price-text">{{ integerPriceStr }}</text>
									<text>{{ decimalPriceStr }}</text>
								</view>
							</view>

							<uni-section style="margin-top: 8px;" title="请选择支付方式" type="line">
								<view class="uni-list">
									<radio-group @change="payModeChange">
										<label class="uni-list-cell uni-list-cell-pd" v-for="(item, index) in payModes" :key="item.value">
											<view>
												<radio :value="item.value" :checked="index === currPayModeIndex" />
											</view>
											<image class="payImg" :src="item.imgUrl" mode="aspectFill"></image>
											<view>{{item.text}}</view>
										</label>
									</radio-group>
								</view>

							</uni-section>
						</view>

						<uni-popup ref="popupQrCode" type="bottom" :is-mask-click="false" background-color="white" :round="10">
							<view class="payCode-title">请使用微信扫码完成支付</view>
							<view style="text-align: center;">
								<image class="payCode-img" :src="payCodeImgUrl" mode="widthFix"></image>
							</view>

							<view class="woodsbtn_cancle uni-bg-red" @click="cancelQrCodePay">取消支付</view>
							<view class="woodsbtn_finish" @click="finishPay">支付完成，通知商家</view>
						</uni-popup>


					</template>
				</total-layout>

			</template>
		</main-layout>


	</view>
</template>

<script>
	import {request} from '@/request/request.js';
	import {config} from '@/request/config.js';
	import {navToLogin} from '@/utils/util.js';			
	
	import goodsCartUtil from '@/utils/goodsCartUtil.js';
	import loginUtil from '@/utils/loginUtil.js';

	//订单类型
	const ORDER_TYPE_MALL = 10; //10-商城订单
	const ORDER_TYPE_FUTIAN = 20; //20-福田订单
	const ORDER_TYPE_FAHUI = 30; //30-法会订单
	const ORDER_TYPE_YUYUE = 40; //40-预约订单
	const ORDER_TYPE_JUANZENG = 50; //50-捐赠订单

	export default {
		data() {
			return {
				windowHeight: 0,

				orderName: "", //订单名称
				orderNo: "", //订单号
				orderType: 0, //订单类型， 0-未知，10-商城订单，20-福田订单，30-法会订单
				totalPrice: 0, //订单合计
				totalNum: 0, //订单商品总数量

				integerPriceStr: "0",
				decimalPriceStr: ".00",

				goods: [],

				payModes: [],

				currPayModeIndex: 0,

				payCodeImgUrl: "",

				loginPageUrl: "",
			};
		},

		onLoad(options) {
			const sys = uni.getSystemInfoSync()
			this.windowHeight = sys.windowHeight

			this.orderNo = options.no;
			this.totalPrice = Number(options.price);

			if (options.type) {
				this.orderType = Number(options.type);
			}
			if (options.name) {
				this.orderName = (options.name);
			}
			var decimalLength = 2;
			var priceStrArr = typeof this.totalPrice === 'number' &&
				(this.totalPrice / 1).toFixed(decimalLength).split('.');
			this.integerPriceStr = priceStrArr && priceStrArr[0];
			this.decimalPriceStr = decimalLength && priceStrArr ? ".".concat(priceStrArr[1]) : '';

			this.loginUrlParas = '?isTabBar=1&url=' + encodeURIComponent('/pages/order_pay/index?no=' + this.orderNo + "&price=" +
				this.totalPrice + "&type=" + this.orderType + "&name=" + this.orderName);			


			if (config.IS_DEV_ENT) {
				this.payModes = [{
					text: '微信扫码支付',
					value: "20",
					imgUrl: "/static/images/pay/wx.png",
				}, {
					text: '锦鲤支付',
					value: "10",
					imgUrl: "/static/images/pay/jinli.png"
				}];
			} else {
				this.payModes = [{
					text: '微信扫码支付',
					value: "20",
					imgUrl: "/static/images/pay/wx.png",
				}];

			}
		},
		methods: {
			goBack(e) {
				let that = this
				uni.showModal({
					title: '提示',
					content: '确定退出支付吗？',
					success: function(res) {
						if (res.confirm) {
							that.orderPayFail(that.orderNo, "用户取消支付");
						} else {
							console.log('用户点击取消');
						}
					}
				});

			},

			orderPayFail(orderNo, failDesc) {
				let user = uni.getStorageSync('user');
				if (!user) {
					// uni.navigateTo({
					// 	url: this.loginPageUrl
					// });
					loginUtil.loginWithAnonymous();	
					return;
				} else {
					//this.user = user
				}

				if (this.orderType === ORDER_TYPE_MALL) {
					this.orderPayFailForMall(orderNo, failDesc, user);
				} else if (this.orderType === ORDER_TYPE_FUTIAN) {
					this.orderPayFailForFutian(orderNo, failDesc, user);
				} else if (this.orderType === ORDER_TYPE_FAHUI) {
					this.orderPayFailForFahui(orderNo, failDesc, user);
				} else if (this.orderType === ORDER_TYPE_YUYUE) {
					this.orderPayFailForYuyue(orderNo, failDesc, user);
				} else if (this.orderType === ORDER_TYPE_JUANZENG) {
					this.orderPayFailForJuanzeng(orderNo, failDesc, user);
				} else {
					uni.showToast({
						title: '支付失败!未知的订单类型=' + this.orderType,
						icon: 'error',
						duration: 2000
					});

					//返回首页
					uni.navigateTo({
						url: "/pages/index/index"
					});
					return;
				}
			},

			orderPayFailForMall(orderNo, failDesc, user) {
				let that = this

				let orderData = {}
				orderData.token = user.token; //会话令牌
				orderData.memberId = user.id;
				orderData.memberName = user.name;
				orderData.orderNo = orderNo;
				orderData.payRetDesc = failDesc;
				orderData.payMode = that.payModes[that.currPayModeIndex].value; //支付方式

				request({
					url: `/mallOrder/notifyPayFail`,
					data: orderData,
					method: 'put'
				}).then((res) => {
					if (res.code === '0') {
						console.info("通知后台商城订单支付失败.返回成功.orderNo=" + orderNo);
					} else {
						console.error("通知后台商城订单支付失败.返回不成功.orderNo=" + orderNo + "|" + res.msg)
						uni.showToast({
							title: res.msg,
							icon: 'none'
						});
					}

					//转到商品列表		
					uni.navigateTo({
						url: "/pages/goods_list/index"
					});

				});
			},

			orderPayFailForFutian(orderNo, failDesc, user) {
				let that = this

				let orderData = {}
				orderData.token = user.token; //会话令牌
				orderData.userId = user.id;
				orderData.orderNo = orderNo;
				orderData.payRetDesc = failDesc;
				orderData.payMode = that.payModes[that.currPayModeIndex].value; //支付方式

				request({
					url: `/gongUserInfo/notifyPayFail`,
					data: orderData,
					method: 'put'
				}).then((res) => {
					if (res.code === '0') {
						console.info("通知后台福田订单支付失败.返回成功.orderNo=" + orderNo);
					} else {
						console.error("通知后台福田订单支付失败.返回不成功.orderNo=" + orderNo + "|" + res.msg)
						uni.showToast({
							title: res.msg,
							icon: 'none'
						});
					}

					if (that.orderName === '供殿') {
						//回到大殿列表
						uni.navigateTo({
							url: "/pages/dadian_list/index"
						});

					} else {
						//回到福田列表
						uni.navigateTo({
							url: "/pages/futian_list/index"
						});

					}

				});
			},

			orderPayFailForFahui(orderNo, failDesc, user) {
				let that = this

				let orderData = {}
				orderData.token = user.token; //会话令牌
				orderData.userId = user.id;
				orderData.orderNo = orderNo;
				orderData.payRetDesc = failDesc;
				orderData.payMode = that.payModes[that.currPayModeIndex].value; //支付方式

				request({
					url: `/fahuiUserInfo/notifyPayFail`,
					data: orderData,
					method: 'put'
				}).then((res) => {
					if (res.code === '0') {
						console.info("通知后台法会订单支付失败.返回成功.orderNo=" + orderNo);
					} else {
						console.error("通知后台法会订单支付失败.返回不成功.orderNo=" + orderNo + "|" + res.msg)
						uni.showToast({
							title: res.msg,
							icon: 'none'
						});
					}

					//转到法会列表		
					uni.navigateTo({
						url: "/pages/fahui_list/index"
					});

				});
			},

			orderPayFailForYuyue(orderNo, failDesc, user) {
				let that = this

				let orderData = {}
				orderData.token = user.token; //会话令牌
				orderData.userId = user.id;
				orderData.orderNo = orderNo;
				orderData.payRetDesc = failDesc;
				orderData.payMode = that.payModes[that.currPayModeIndex].value; //支付方式

				request({
					url: `/yuyueInfo/notifyPayFail`,
					data: orderData,
					method: 'put'
				}).then((res) => {
					if (res.code === '0') {
						console.info("通知后台预约订单支付失败.返回成功.orderNo=" + orderNo);
					} else {
						console.error("通知后台预约订单支付失败.返回不成功.orderNo=" + orderNo + "|" + res.msg)
						uni.showToast({
							title: res.msg,
							icon: 'none'
						});
					}

					// //转到预约列表		
					// uni.navigateTo({
					// 	url: "/pages/yuyue_list/index"
					// });
					//转到佛事列表		
					uni.navigateTo({
						url: "/pages/foshi_list/index"
					});

				});
			},

			orderPayFailForJuanzeng(orderNo, failDesc, user) {
				let that = this

				let orderData = {}
				orderData.token = user.token; //会话令牌
				orderData.userId = user.id;
				orderData.orderNo = orderNo;
				orderData.payRetDesc = failDesc;
				orderData.payMode = that.payModes[that.currPayModeIndex].value; //支付方式

				request({
					url: `/rixingyishanUserInfo/notifyPayFail`,
					data: orderData,
					method: 'put'
				}).then((res) => {
					if (res.code === '0') {
						console.info("通知后台捐赠订单支付失败.返回成功.orderNo=" + orderNo);
					} else {
						console.error("通知后台捐赠订单支付失败.返回不成功.orderNo=" + orderNo + "|" + res.msg)
						uni.showToast({
							title: res.msg,
							icon: 'none'
						});
					}

					//转到日行一善列表		
					uni.navigateTo({
						url: "/pages/rixingyishan_list/index"
					});

				});
			},

			payModeChange: function(evt) {
				//支付 方式 改变
				for (let i = 0; i < this.payModes.length; i++) {
					if (this.payModes[i].value === evt.detail.value) {
						this.currPayModeIndex = i;
						break;
					}
				}
			},

			confirmPay(e) {
				console.info("点击确认支付", e);
				let user = uni.getStorageSync('user');
				if (!user) {
					// uni.navigateTo({
					// 	url: this.loginPageUrl
					// });
					loginUtil.loginWithAnonymous();	
					return;
				} else {
					//this.user = user
				}

				if (this.orderType === ORDER_TYPE_MALL) {
					this.confirmPayForMall(this.orderNo, user);
				} else if (this.orderType === ORDER_TYPE_FUTIAN) {
					this.confirmPayForFutian(this.orderNo, user);
				} else if (this.orderType === ORDER_TYPE_FAHUI) {
					this.confirmPayForFahui(this.orderNo, user);
				} else if (this.orderType === ORDER_TYPE_YUYUE) {
					this.confirmPayForYuyue(this.orderNo, user);
				} else if (this.orderType === ORDER_TYPE_JUANZENG) {
					this.confirmPayForJuanzeng(this.orderNo, user);

				} else {
					uni.showToast({
						title: '确认支付失败!未知的订单类型=' + this.orderType,
						icon: 'error',
						duration: 2000
					});
					return;
				}

			},

			confirmPayForMall(orderNo, user) {
				let that = this

				let orderData = {}
				orderData.token = user.token; //会话令牌
				orderData.memberId = user.id;
				orderData.memberName = user.name;
				orderData.orderNo = orderNo; //订单号
				orderData.payMode = that.payModes[that.currPayModeIndex].value; //支付方式

				//正式请求支付信息
				request({
					url: '/mallOrder/requestPay',
					data: orderData,
					method: 'POST'
				}).then((res) => {
					if (res.code === '0') {
						let orderPayInfo = res.data;
						console.log('商城订单请求支付成功.订单号=' + orderPayInfo.orderNo);

						//清空购物车
						goodsCartUtil.setOrderGoodsInfo(null);
						goodsCartUtil.clearGoodsCart();

						if (orderPayInfo.payMode === 10) {
							//如果锦鲤支付
							if (orderPayInfo.payStatus === 20) {
								//如果支付成功
								uni.showToast({
									title: '支付成功',
									icon: 'success',
									duration: 2000
								});

								let tiem = setTimeout(function() {
									clearTimeout(tiem)
									
									that.navForFinish();
								}, 1000);		

							} else {
								uni.showToast({
									title: '支付失败!' + res.msg,
									icon: 'error',
									duration: 2000
								});

							}

						} else if (orderPayInfo.payMode === 20) {
							//微信扫码支付
							if (orderPayInfo.payStatus === 10) {
								//10-未支付， 弹出扫码窗口。
								console.info('支付URL=' + orderPayInfo.payCodeUrl);

								if (orderPayInfo.payCodeImgUrl) {
									that.payCodeImgUrl = config.QRCODE_BASE_URL + orderPayInfo.payCodeImgUrl;
								}

								that.openPopupQrCode()


							} else {
								uni.showToast({
									title: '支付失败!' + res.msg,
									icon: 'error',
									duration: 2000
								});

							}
						} else {
							//如果其他支付
							uni.showToast({
								title: '支付成功',
								icon: 'success',
								duration: 2000
							});
							let tiem = setTimeout(function() {
								clearTimeout(tiem)
								
								that.navForFinish();
							}, 1000);		
						}

					} else if (res.code === '401') {
						console.log('提交商城订单支付失败！需要重新登录');
						// uni.showToast({
						// 	title: '登录已失效，请重新登录',
						// 	icon: 'error',
						// 	duration: 2000
						// });

						// navToLogin(that.loginUrlParas);
						loginUtil.loginWithAnonymous();	
					} else {
						uni.showToast({
							title: '提交商城订单支付失败.' + res.msg,
							icon: 'error',
							duration: 2000
						});

					}
				});

			},

			confirmPayForFutian(orderNo, user) {
				let that = this

				let orderData = {}
				orderData.token = user.token; //会话令牌
				orderData.userId = user.id;
				orderData.orderNo = orderNo;
				orderData.payMode = that.payModes[that.currPayModeIndex].value; //支付方式


				//正式请求支付信息
				request({
					url: '/gongUserInfo/requestPay',
					data: orderData,
					method: 'POST'
				}).then((res) => {
					if (res.code === '0') {
						let orderPayInfo = res.data;
						console.log('福田订单请求支付成功.订单号=' + orderPayInfo.orderNo);


						if (orderPayInfo.payMode === 10) {
							//如果锦鲤支付
							if (orderPayInfo.payStatus === 20) {
								//如果支付成功
								uni.showToast({
									title: '支付成功',
									icon: 'success',
									duration: 2000
								});

								let tiem = setTimeout(function() {
									clearTimeout(tiem)
									
									that.navForFinish();
								}, 1000);		

							} else {
								uni.showToast({
									title: '支付失败!' + res.msg,
									icon: 'error',
									duration: 2000
								});

							}

						} else if (orderPayInfo.payMode === 20) {
							//微信扫码支付
							if (orderPayInfo.payStatus === 10) {
								//10-未支付， 弹出扫码窗口。
								console.info('支付URL=' + orderPayInfo.payCodeUrl);

								if (orderPayInfo.payCodeImgUrl) {
									that.payCodeImgUrl = config.QRCODE_BASE_URL + orderPayInfo.payCodeImgUrl;
								}

								that.openPopupQrCode()


							} else {
								uni.showToast({
									title: '支付失败!' + res.msg,
									icon: 'error',
									duration: 2000
								});

							}
						} else {
							//如果其他支付
							uni.showToast({
								title: '支付成功',
								icon: 'success',
								duration: 2000
							});

							let tiem = setTimeout(function() {
								clearTimeout(tiem)
								
								that.navForFinish();
							}, 1000);		
						}

					} else if (res.code === '401') {
						console.log('提交福田订单支付失败！需要重新登录');
						// uni.showToast({
						// 	title: '登录已失效，请重新登录',
						// 	icon: 'error',
						// 	duration: 2000
						// });

						// navToLogin(that.loginUrlParas);
						loginUtil.loginWithAnonymous();	
					} else {
						uni.showToast({
							title: '提交福田订单支付失败.' + res.msg,
							icon: 'error',
							duration: 2000
						});

					}
				});

			},

			confirmPayForFahui(orderNo, user) {
				let that = this

				let orderData = {}
				orderData.token = user.token; //会话令牌
				orderData.userId = user.id;
				orderData.orderNo = orderNo;
				orderData.payMode = that.payModes[that.currPayModeIndex].value; //支付方式


				//正式请求支付信息
				request({
					url: '/fahuiUserInfo/requestPay',
					data: orderData,
					method: 'POST'
				}).then((res) => {
					if (res.code === '0') {
						let orderPayInfo = res.data;
						console.log('法会订单请求支付成功.订单号=' + orderPayInfo.orderNo);


						if (orderPayInfo.payMode === 10) {
							//如果锦鲤支付
							if (orderPayInfo.payStatus === 20) {
								//如果支付成功
								uni.showToast({
									title: '支付成功',
									icon: 'success',
									duration: 2000
								});
								
								let tiem = setTimeout(function() {
									clearTimeout(tiem)
									
									that.navForFinish();
								}, 1000);		
								
							} else {
								uni.showToast({
									title: '支付失败!' + res.msg,
									icon: 'error',
									duration: 2000
								});

							}

						} else if (orderPayInfo.payMode === 20) {
							//微信扫码支付
							if (orderPayInfo.payStatus === 10) {
								//10-未支付， 弹出扫码窗口。
								console.info('支付URL=' + orderPayInfo.payCodeUrl);

								if (orderPayInfo.payCodeImgUrl) {
									that.payCodeImgUrl = config.QRCODE_BASE_URL + orderPayInfo.payCodeImgUrl;
								}

								that.openPopupQrCode()


							} else {
								uni.showToast({
									title: '支付失败!' + res.msg,
									icon: 'error',
									duration: 2000
								});

							}
						} else {
							//如果其他支付
							uni.showToast({
								title: '支付成功',
								icon: 'success',
								duration: 2000
							});

							let tiem = setTimeout(function() {
								clearTimeout(tiem)
								
								that.navForFinish();
							}, 1000);		
						}

					} else if (res.code === '401') {
						console.log('提交法会订单支付失败！需要重新登录');
						// uni.showToast({
						// 	title: '登录已失效，请重新登录',
						// 	icon: 'error',
						// 	duration: 2000
						// });

						// navToLogin(that.loginUrlParas);
						loginUtil.loginWithAnonymous();	
					} else {
						uni.showToast({
							title: '提交法会订单支付失败.' + res.msg,
							icon: 'error',
							duration: 2000
						});

					}
				});

			},


			confirmPayForYuyue(orderNo, user) {
				let that = this

				let orderData = {}
				orderData.token = user.token; //会话令牌
				orderData.userId = user.id;
				orderData.orderNo = orderNo;
				orderData.payMode = that.payModes[that.currPayModeIndex].value; //支付方式

				//正式请求支付信息
				request({
					url: '/yuyueInfo/requestPay',
					data: orderData,
					method: 'POST'
				}).then((res) => {
					if (res.code === '0') {
						let orderPayInfo = res.data;
						that.orderPayInfo = orderPayInfo;
						console.log('预约订单请求支付成功.订单号=' + orderPayInfo.orderNo);


						if (orderPayInfo.payMode === 10) {
							//如果锦鲤支付
							if (orderPayInfo.payStatus === 20) {
								//如果支付成功
								uni.showToast({
									title: '支付成功',
									icon: 'success',
									duration: 2000
								});

								let tiem = setTimeout(function() {
									clearTimeout(tiem)
									
									that.navForFinish();
								}, 1000);		

							} else {
								uni.showToast({
									title: '支付失败!' + res.msg,
									icon: 'error',
									duration: 2000
								});

							}

						} else if (orderPayInfo.payMode === 20) {
							//微信扫码支付
							if (orderPayInfo.payStatus === 10) {
								//10-未支付， 弹出扫码窗口。
								console.info('支付URL=' + orderPayInfo.payCodeUrl);

								if (orderPayInfo.payCodeImgUrl) {
									that.payCodeImgUrl = config.QRCODE_BASE_URL + orderPayInfo.payCodeImgUrl;
								}

								that.openPopupQrCode()

							} else {
								uni.showToast({
									title: '支付失败!' + res.msg,
									icon: 'error',
									duration: 2000
								});
							}

						} else {
							//如果其他支付
							uni.showToast({
								title: '支付成功',
								icon: 'success',
								duration: 2000
							});

							let tiem = setTimeout(function() {
								clearTimeout(tiem)
								
								that.navForFinish();
							}, 1000);		
						}

					} else if (res.code === '401') {
						console.log('提交预约订单支付失败！需要重新登录');
						// uni.showToast({
						// 	title: '登录已失效，请重新登录',
						// 	icon: 'error',
						// 	duration: 2000
						// });

						// navToLogin(that.loginUrlParas);
						loginUtil.loginWithAnonymous();	
					} else {
						uni.showToast({
							title: '提交预约订单支付失败.' + res.msg,
							icon: 'error',
							duration: 2000
						});

					}
				});

			},


			confirmPayForJuanzeng(orderNo, user) {
				let that = this

				let orderData = {}
				orderData.token = user.token; //会话令牌
				orderData.userId = user.id;
				orderData.orderNo = orderNo;
				orderData.payMode = that.payModes[that.currPayModeIndex].value; //支付方式

				//正式请求支付信息
				request({
					url: '/rixingyishanUserInfo/requestPay',
					data: orderData,
					method: 'POST'
				}).then((res) => {
					if (res.code === '0') {
						let orderPayInfo = res.data;
						that.orderPayInfo = orderPayInfo;
						console.log('捐赠订单请求支付成功.订单号=' + orderPayInfo.orderNo);


						if (orderPayInfo.payMode === 10) {
							//如果锦鲤支付
							if (orderPayInfo.payStatus === 20) {
								//如果支付成功
								uni.showToast({
									title: '支付成功',
									icon: 'success',
									duration: 2000
								});

								let tiem = setTimeout(function() {
									clearTimeout(tiem)
									
									that.navForFinish();
								}, 1000);		
							} else {
								uni.showToast({
									title: '支付失败!' + res.msg,
									icon: 'error',
									duration: 2000
								});

							}

						} else if (orderPayInfo.payMode === 20) {
							//微信扫码支付
							if (orderPayInfo.payStatus === 10) {
								//10-未支付， 弹出扫码窗口。
								console.info('支付URL=' + orderPayInfo.payCodeUrl);

								if (orderPayInfo.payCodeImgUrl) {
									that.payCodeImgUrl = config.QRCODE_BASE_URL + orderPayInfo.payCodeImgUrl;
								}

								that.openPopupQrCode()

							} else {
								uni.showToast({
									title: '支付失败!' + res.msg,
									icon: 'error',
									duration: 2000
								});

							}
							
						} else {
							//如果其他支付
							uni.showToast({
								title: '支付成功',
								icon: 'success',
								duration: 2000
							});

							let tiem = setTimeout(function() {
								clearTimeout(tiem)
								
								that.navForFinish();
							}, 1000);		
						}

					} else if (res.code === '401') {
						console.log('提交捐赠订单支付失败！需要重新登录');
						// uni.showToast({
						// 	title: '登录已失效，请重新登录',
						// 	icon: 'error',
						// 	duration: 2000
						// });

						// navToLogin(that.loginUrlParas);
						loginUtil.loginWithAnonymous();	
					} else {
						uni.showToast({
							title: '提交捐赠订单支付失败.' + res.msg,
							icon: 'error',
							duration: 2000
						});

					}
				});

			},


			openPopupQrCode() {
				//弹出二维码窗
				this.$refs.popupQrCode.open();

				//开启支付倒计时
			},
			closePopupQrCode() {
				//关闭支付定时器

				//关闭二维码窗
				this.$refs.popupQrCode.close();
			},

			cancelQrCodePay(e) {
				//取消二维码支付
				console.log('用户点击取消二维码支付');

				let that = this
				uni.showModal({
					title: '提示',
					content: '确定退出支付吗？',
					success: function(res) {
						if (res.confirm) {
							that.closePopupQrCode();
							that.orderPayFail(that.orderNo, "用户取消二维码支付");
						}
					}
				});
			},

			finishPay(e) {
				//支付完成，通知商家
				console.log('用户点击支付完成');
				let that = this
				
				if (that.orderType === ORDER_TYPE_MALL) {
					uni.showToast({
						title: '谢谢您的惠顾！',
						icon: 'success',
						duration: 2000
					});
				} else  {
					uni.showToast({
						title: '感谢您的慷慨捐助！',
						icon: 'success',
						duration: 2000
					});
				}

				let tiem = setTimeout(function() {
					clearTimeout(tiem)

					that.closePopupQrCode();

					that.navForFinish();

				}, 1000);

			},

			navForFinish() {
				let that = this

				if (that.orderType === ORDER_TYPE_MALL) {
					//回到商品列表
					uni.navigateTo({
						url: "/pages/goods_list/index"
					});
				} else if (that.orderType === ORDER_TYPE_FUTIAN) {
					if (that.orderName === '供殿') {
						//回到大殿列表
						uni.navigateTo({
							url: "/pages/dadian_list/index"
						});

					} else {
						//回到福田列表
						uni.navigateTo({
							url: "/pages/futian_list/index"
						});

					}
				} else if (that.orderType === ORDER_TYPE_FAHUI) {
					//回到法会列表
					uni.navigateTo({
						url: "/pages/fahui_list/index"
					});
				} else if (that.orderType === ORDER_TYPE_YUYUE) {
					//回到佛事列表
					uni.navigateTo({
						url: "/pages/foshi_list/index"
					});
				} else if (that.orderType === ORDER_TYPE_JUANZENG) {
					//回到日行一善列表
					uni.navigateTo({
						url: "/pages/rixingyishan_list/index"
					});						
				} else {
					uni.navigateTo({
						url: "/pages/index/index"
					});
				}
			},

		},


	};
</script>
<style lang="scss" scoped>
	@import '../../common/uni-ui.scss';

	.container {
		font-size: 14px;
		line-height: 24px;
		min-height: 1080px;
		background-image: url('~@/static/images/bj.png');
		background-size: cover;
		background-repeat: no-repeat;
		height: 100%;
	}


	page {
		display: flex;
		flex-direction: column;
		box-sizing: border-box;
		background-color: #efeff4;
		min-height: 100%;
		height: auto;
	}




	.shop {
		flex: 1;
		display: flex;
		flex-direction: column;
		justify-content: space-between;
	}

	.shop-picture {
		width: 110px;
		height: 110px;
	}

	.shop-picture-column {
		width: 100%;
		// height: 170px;
		height: 370px;
		margin-bottom: 10px;
	}

	.shop-price {
		// margin-top: 5px;
		font-size: 12px;
		color: #ff5a5f;
	}

	.shop-price-text {
		font-size: 20px;
	}

	.hot-tag {
		background: #ff5a5f;
		border: none;
		color: #fff;
	}

	.button-box {
		height: 30px;
		line-height: 30px;
		font-size: 12px;
		background: #007AFF;
		color: #fff;
	}

	.uni-link {
		flex-shrink: 0;
		margin-left: 0px;
	}

	.ellipsis {
		display: flex;
		overflow: hidden;
	}

	.submitForm {
		background-color: white;
		margin: 20px;
		padding: 20px;
	}

	.uni-list-cell {
		justify-content: flex-start;
	}

	.payImg {
		width: 50px;
		height: 50px;
	}

	.price-area {
		background-color: white;
		display: flex;
		padding: 10px;
	}

	.price-title {
		font-weight: bold;
		font-size: 20px;
		color: #ff5a5f;
		// margin-top: 5px;	
	}

	.payCode-title {
		text-align: center;
		font-size: 24px;
		color: green;

		margin: 20rpx auto
	}

	.payCode-img {
		width: 300px;
		height: 300px;
	}

	.woodsbtn_cancle {
		width: 80%;
		box-sizing: border-box;
		padding: 25rpx 30rpx;
		background-color: red;
		border-radius: 10rpx;
		color: #fff;
		text-align: center;
		margin: 80rpx auto;
	}

	.woodsbtn_finish {
		width: 80%;
		box-sizing: border-box;
		padding: 25rpx 30rpx;
		background-color: green;
		border-radius: 10rpx;
		color: #fff;
		text-align: center;
		margin: 80rpx auto;
	}
</style>