<template>
	<view :style="{'background-color':bg}">
		<slot name="page"></slot>
		<view class="bottomContainer">
			<uni-row justify="space-between" style="padding-top: 15px;">

				<uni-col :span="2" style="text-align:center" v-if="isShowBackBtn" @click='btnsClick'>
					<view style="padding-left: 0rpx;"> <uni-icons type="back" size="28"></uni-icons> </view>
					<view style="margin-left: 0rpx;">返回</view>
				</uni-col>

				<uni-col :span="18" style="text-align:end; margin-top: 0px;padding-right: 10px;" >

					<view v-if="isShowPrice">已选{{num}}件,合计:
						<view v-if="hasPrice" class="shop-price">
							<text>{{ currency }} </text>
							<text class="shop-price-text">{{integerStr}}</text>
							<text>{{decimalStr}}</text>
						</view>		
					</view>
					<view v-else="">
						<text>&nbsp;</text>
					</view>
				</uni-col>

				<uni-col :span="4" style="text-align:center" v-if="isShowWantToBtn">
					<view style="border-radius: 100px;overflow: hidden;margin: 0 10px;">
						<button size="default" type="default" shape="circle"  class="wantTo" @click="onClickWantTo" >{{btnText}}</button>
					</view>
				</uni-col>
			</uni-row>
		</view>
		
		<uni-popup ref="popPhone" type="dialog">
			<uni-popup-dialog type="success" cancelText="关闭" title="电话" :content="dataInfo.phone" 
				@close="popPhoneClose"></uni-popup-dialog>
		</uni-popup>
		
		<uni-popup ref="popAddress" type="dialog">
			<uni-popup-dialog type="success" cancelText="关闭" title="地址" :content="dataInfo.address" 
				></uni-popup-dialog>
		</uni-popup>		
	</view>
</template>

<script>
	import con from '@/common/constant';
	import {
		request
	} from '@/request/request.js';

	export default {
		name: 'uniTotalLayout',
		props: {
			bg: {
				type: String,
				default: '#eaeaea'
			},
			btnText: {
				type: String,
				default: ''
			},
			price: {
					type: null,				//合计金额
					observer: 'updatePrice',
			},
			num: {
					type: Number,				//合计数量
					default: 0,
			},			
			currency: {
					type: String,
					default: '¥',
			},			
			
			isShowPrice: {
				type: Boolean,		//是否显示合计金额
				default: true
			},	
						
			isShowBackBtn: {
				type: Boolean,		//是否显示返回按钮
				default: true
			},			
		
			isShowWantToBtn: {
				type: Boolean,		//是否显示想要按钮
				default: true
			},			
			
			btnBackFunc: {
				type: Function,
				default: null
			},
						
			btnWantToFunc: {
				type: Function,
				default: null
			},
		},
		data() {
			return {
				dataInfo: '',
				hasPrice: false,			//是否有价格
				integerStr: "0",			//价格整形部分
				decimalStr: ".00",		//价格小数部分	
			}
		},
		mounted() {
			this.calcPrice(this.price)
		},
		watch: {
				// 监视价格属性
				price: {
						// handler函数名称是固定的，不能随意更改
						handler(newValue, oldValue) {
							console.log("new price:" + newValue)
							console.log("old price:" + oldValue)
							
							this.calcPrice(newValue)
							// var price = newValue, decimalLength = 2;
							// var priceStrArr = typeof price === 'number' &&
							// 		(price / 1).toFixed(decimalLength).split('.');
							// this.hasPrice = typeof price === 'number';
							// this.integerStr = priceStrArr && priceStrArr[0];
							// this.decimalStr = decimalLength && priceStrArr ? ".".concat(priceStrArr[1]) : '';
								
						}
				}
		},
		methods: {
			calcPrice: function (price) {
					//var price = this.price, decimalLength = 2;
					var decimalLength = 2;
					var priceStrArr = typeof price === 'number' &&
							(price / 1).toFixed(decimalLength).split('.');
					this.hasPrice = typeof price === 'number';
					this.integerStr = priceStrArr && priceStrArr[0];
					this.decimalStr = decimalLength && priceStrArr ? ".".concat(priceStrArr[1]) : '';
			},			
			onClickWantTo(e) {
				if (this.btnWantToFunc) {
					this.btnWantToFunc(e);
				}
				// this.$emit('click',true)
				// this.$emit('tap',true) 
			},
			btnsClick(e) {
				if (this.btnBackFunc) {
					this.btnBackFunc();
				}else {
					if (getCurrentPages().length<=1) {
						uni.navigateTo({
							url: "/pages/index/index"
						});
					}else {
						uni.navigateBack(1);
					}
				}					
			},

		}
	}
</script>
<style lang="scss" scoped>
	.bottomContainer {
		position: fixed;
		bottom: 0;
		// left: 0;
		// right: 0;
		//height: 97rpx;
		
		background-color: #fff;
		padding-top: 4rpx;
		border-top: #eaeaea59 solid 1rpx;
		
		height: 74px;
		width: 70%;
	}

	.uni-button1 {
		position: 'none';
		/* display: block; */
		margin-left: auto;
		margin-right: auto;
		// padding-left: 0px !important;
		// padding-right: 0px !important;
		box-sizing: border-box;
		/* text-align: center; */
		/* text-decoration: none; */
		border: #fff solid 0px !important;
		line-height: 1;
		border-radius: 5px;
		-webkit-tap-highlight-color: transparent;
		overflow: hidden;
		font-size: 15px;
		background-color: #ffffff;
		text-align: center;
		display: flex;
		align-items: center;
		justify-content: center;
		flex-direction: column;

		&:after {
			border: 0px solid rgba(0, 0, 0, .2);
		}
	}

	.uni-button:after {
		border: 0px solid rgba(0, 0, 0, .2);
	}
	
	.shop-price {
		// margin-top: 5px;
		font-size: 16px;
		color: #ff5a5f;
	}
	
	.shop-price-text {
		font-size: 20px;
		font-weight: bold;
	}		
	.wantTo {
    background: linear-gradient(90deg, rgb(254, 96, 53), rgb(239, 18, 36));
    color: rgb(255, 255, 255);
	}
</style>