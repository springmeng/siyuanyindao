<template>
	<view class="container">
		<top-layout topTitle="确认订单"></top-layout>


		<main-layout :alignLeft="false">
			<template v-slot:contentPage>

				<total-layout btnText='提交订单' :btnBackFunc="goBack" :btnWantToFunc="submitOrder" :price="totalPrice" :num="totalNum">
					<template v-slot:page>
						
						<view class="list" :style="{height: windowHeight + 'px'}"> 
							<!-- 基于 uni-list 的页面布局 -->
							<uni-list :class="{ 'uni-list--waterfall': formData.waterfall }">
									
									<uni-list-item :border="!formData.waterfall" class="uni-list-item--waterfall" title="商品列表" v-for="item in goods"
									 :key="item.id" >
																	 
										<!-- 通过header插槽定义列表左侧图片 -->
										<template v-slot:header>
											<view class="uni-thumb shop-picture" :class="{ 'shop-picture-column': formData.waterfall }">
												<image :src="item.mainImgSrc" mode="aspectFill"></image>
											</view>
										</template>
										
										<template v-slot:body>
											<view class="shop">
												<view>
													<view class="uni-title">
														<text class="uni-ellipsis-2">{{ item.name }}</text>
													</view>
													<view>
														<text class="uni-tag hot-tag">{{ item.sellingPoint }}</text>
														<text class="uni-tag">{{ item.tag }}</text>
													</view>
												</view>
												<view>
													<view class="shop-price">
														<text>¥</text>
														<text class="shop-price-text">{{ item.integerPriceStr }}</text>
														<text>{{ item.decimalPriceStr }}</text>
													</view>

												<view style="align-self: center">
													x{{item.num}}
												</view>
												</view>
											</view>
											
										</template>
										<!-- 通过body插槽定义商品布局 -->
										
									</uni-list-item>
								
								
							</uni-list>
						
							<view>
								<uni-forms class="submitForm"  ref="valiForm" :rules="rules" :modelValue="valiFormData">	
								 
									<uni-forms-item label="收货方式" required name="receiptMode">
										<uni-data-checkbox v-model="valiFormData.receiptMode" :localdata="receiptModes" />
									</uni-forms-item>
									<uni-forms-item label="姓名" required name="receiptName">
										<uni-easyinput maxlength="64" v-model="valiFormData.receiptName" placeholder="请输入收货人姓名" />
									</uni-forms-item>
									<uni-forms-item label="手机号" required name="receiptPhone">
										<uni-easyinput maxlength="18" type="number" v-model="valiFormData.receiptPhone" placeholder="请输入收货人手机号" />
									</uni-forms-item>
									<uni-forms-item v-if="valiFormData.receiptMode===20" label="地址" required>
										<uni-easyinput maxlength="255" v-model="valiFormData.receiptAddress" placeholder="请输入收货人地址" />
									</uni-forms-item>
									<uni-forms-item label="留言">
										<uni-easyinput maxlength="255"  type="textarea" v-model="valiFormData.buyerRemark" placeholder="请输入买家留言" />
									</uni-forms-item>																
								</uni-forms>
							</view>
						</view>						
					
					</template>
				</total-layout>					

			</template>
		</main-layout>


	</view>
</template>

<script>
	import {request} from '@/request/request.js';
	import {config} from '@/request/config.js';
	
	import goodsCartUtil from '@/utils/goodsCartUtil.js';
	import loginUtil from '@/utils/loginUtil.js';

	export default {
		data() {
			return {
				windowHeight:0,
				
				totalPrice :0,		//商品合计
				totalNum :0,			//商品总数量
				
				goods: [],    
				
				formData: {
					waterfall: false, // 布局方向切换
					status: 'loading', // 加载状态
				},				
				
				receiptModes: [{
					text: '自提',
					value: 10
				}, {
					text: '邮寄',
					value: 20
				}],
				
				valiFormData: {
					receiptMode:10,
					receiptName: '',
					receiptPhone: '',
					receiptAddress: '',
					buyerRemark: '',
				},		
						
				// 校验规则
				rules: {
					receiptName: {
						rules: [{
							required: true,
							errorMessage: '收货人姓名不能为空'
						}]
					},
					receiptPhone: {
						rules: [{
							required: true,
							errorMessage: '收货人电话不能为空'
						}, {
							format: 'number',
							errorMessage: '收货人电话只能输入数字'
						}]
					}
				},
			};
		},

		onLoad(options) {
			const sys = uni.getSystemInfoSync()
			this.windowHeight = sys.windowHeight	
						
			//获取选择的产品    
			var  orderGoodsInfo = goodsCartUtil.getOrderGoodsInfo();
			if (!orderGoodsInfo) {
				return
			}
			
			//保存临时订单数据
			let tmpConfirmOrder = uni.getStorageSync('tmpConfirmOrder');
			if (tmpConfirmOrder) {
				this.valiFormData = tmpConfirmOrder;
			}
			
			this.goods = orderGoodsInfo.goods;
			this.totalPrice = orderGoodsInfo.totalPrice;
			this.totalNum = orderGoodsInfo.totalNum;
			
		},
		methods: {
			goBack(e) {
					uni.navigateTo({
						url: "/pages/goods_list/index"
					});
				
			},
			submitOrder(e) {
				let  that = this;
				
				console.info("点击提交订单", e);
				
				let user = uni.getStorageSync('user');
				let loginPageUrl = '/pages/login/index?isTabBar=1&url=/pages/order_confirm/index';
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
				}).then((checkRes) => {
					if (checkRes.code === '0') {

						that.$refs['valiForm'].validate().then(res => {
							if (that.valiFormData.receiptMode===20) {
								//邮寄必须提供地址
								if(that.valiFormData.receiptAddress==="") {
									uni.showToast({
										title: '邮寄方式，需要提供地址信息！',
										icon: 'error'
									})
									return
								}
							}
							
							if (that.valiFormData.receiptPhone) {
								let reg = /^[1][3,4,5,7,8][0-9]{9}$/;
								if (!reg.test(that.valiFormData.receiptPhone)) {
									uni.showToast({
										title: '请填写正确的手机号',
										icon: 'error',
									});
									return;
								}
							}					
							//校验通过
							// uni.showToast({
							// 	title: `校验通过`
							// })

							// let orderContent = ""		//订单内容
							let products = [];			//产品列表
							that.goods.forEach(item => {
								// orderContent+=item.name+"(" + item.num + "x" +  item.price + ")"
								// orderContent+=";"
								
								let product = {
									id: item.id,
									num: item.num,
								}
								
								products.push(product);
							});	
							if (products.length===0) {
									uni.showToast({
										title: '请先选择商品',
										icon: 'error'
									})
									return;
							}
							
							//保存临时订单数据
							uni.setStorageSync('tmpConfirmOrder', that.valiFormData);
							 
							let  orderData = {}
							orderData.token = user.token;		//会话令牌
							orderData.memberId = user.id;		//会员ID
							orderData.memberName = user.name;
							orderData.totalNum = that.totalNum;	//订单商品总数
							orderData.totalPrice = that.totalPrice; //订单总价，单位为元
							//orderData.orderContent = orderContent;

							orderData.receiptMode = that.valiFormData.receiptMode; //收货方式
							orderData.receiptName = that.valiFormData.receiptName; //收货人名称
							orderData.receiptPhone = that.valiFormData.receiptPhone; //收货人电话
							orderData.receiptAddress = that.valiFormData.receiptAddress; //收货详细地址
							orderData.buyerRemark  = that.valiFormData.buyerRemark; //买家备注
							orderData.productsInfo = JSON.stringify(products); //购买的产品信息，
							orderData.createBy = config.ORG_ID;					//所属机构ID

							//正式提交订单
							request({
								url: '/mallOrder',
								data: orderData,
								method: 'POST'
							}).then((res) => {
								if (res.code === '0') {
									let newOrder = res.data;
									console.log('提交订单成功.订单号=' + newOrder.orderNo);
									
									uni.showToast({
										title: '提交订单成功',
										icon: 'success',
										duration: 2000
									});

									//清空购物车订单
									goodsCartUtil.setOrderGoodsInfo(null);
									
									//清空临时订单数据
									uni.setStorageSync('tmpConfirmOrder', null);
									
									//转到支付页面
									uni.navigateTo({
										url: "/pages/order_pay/index?no=" + newOrder.orderNo + "&type=10&price=" + newOrder.totalPrice
									});							
								}else if (res.code === '401') {
									console.log('提交订单失败！需要重新登录');
									// uni.showToast({
									// 	title: '登录已失效，请重新登录',
									// 	icon: 'error',
									// 	duration: 2000
									// });
																
									// uni.navigateTo({
									// 	url: loginPageUrl
									// });							
									loginUtil.loginWithAnonymous();	
								}else {
									uni.showToast({
										title: '提交订单失败.' + res.msg,
										icon: 'error',
										duration: 2000
									});
									
								}
							});
							
						}).catch(err => {
							console.log('err', err);
						})
						
					}else if (checkRes.code === '401') {
							// uni.showToast({
							// 	title: '登录已失效，请重新登录',
							// 	icon: 'error',
							// 	duration: 2000
							// });
														
							// uni.navigateTo({
							// 	url: loginPageUrl
							// });								
							console.log('登录已失效，请重新登录');
							loginUtil.loginWithAnonymous();	
					} else {
						console.log('检查会话失败！需要重新登录');
					// 	uni.navigateTo({
					// 		url: loginPageUrl
					// 	});	
						loginUtil.loginWithAnonymous();	
					}							
					
				});
								

								
			},
			
		}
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

	.tips {
		color: #67c23a;
		font-size: 14px;
		line-height: 40px;
		text-align: center;
		background-color: #f0f9eb;
		height: 0;
		opacity: 0;
		transform: translateY(-100%);
		transition: all 0.3s;
	}

	.tips-ani {
		transform: translateY(0);
		height: 40px;
		opacity: 1;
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
		margin-top: 5px;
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

	.uni-ellipsis-1 {
		overflow: hidden;
		white-space: nowrap;
		text-overflow: ellipsis;
	}

	.uni-ellipsis-2 {
		overflow: hidden;
		font-size: 1.2rem;
		text-overflow: ellipsis;
		display: -webkit-box;
		-webkit-line-clamp: 2;
		-webkit-box-orient: vertical;
	}


	// 默认加入 scoped ，所以外面加一层提升权重
	.list {
		background-color: #f4f4f4;
		
		.uni-list--waterfall {

			/* #ifndef H5 || APP-VUE */
			// 小程序 编译后会多一层标签，而其他平台没有，所以需要特殊处理一下
			::v-deep .uni-list {
				/* #endif */
				display: flex;
				flex-direction: row;
				flex-wrap: wrap;
				padding: 5px;
				box-sizing: border-box;

				/* #ifdef H5 || APP-VUE */
				// h5 和 app-vue 使用深度选择器，因为默认使用了 scoped ，所以样式会无法穿透
				::v-deep
				/* #endif */
				.uni-list-item--waterfall {
					width: 50%;
					box-sizing: border-box;

					.uni-list-item__container {
						padding: 10px;
						flex-direction: column;
					}
				}

				/* #ifndef H5 || APP-VUE */
			}

			/* #endif */
		}
	}	

	
	.submitForm {
	    background-color: white;
	    margin: 20px;
	    padding: 20px;
	}
</style>