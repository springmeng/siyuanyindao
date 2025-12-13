<template>
	<view :style="{'background-color':bg}">
		<slot name="page"></slot>
		<view class="bottomContainer">
			<uni-row justify="space-between" style="padding-top: 15px;">

<!-- 				<uni-col :span="4" style="text-align:center" v-if="isShowBtns" @click='btnsClick("wx")'>
					<view style="padding-left: 0rpx;"> <uni-icons type="weixin" size="28"></uni-icons> </view>
					<view style="margin-left: 0rpx;">转发</view>
				</uni-col> -->
				<uni-col :span="4" style="text-align:center" v-if="isShowBackBtn" @click='btnsClick("goback")'>
					<view style="padding-left: 0rpx;"> <uni-icons type="back" size="28"></uni-icons> </view>
					<view style="margin-left: 0rpx;">返回</view>
				</uni-col>

				<uni-col :span="4" style="text-align:center" v-if="isShowPhoneBtn" @click='btnsClick("phone")'>
					<view><uni-icons type="phone" size="28"></uni-icons></view>
					<view>电话</view>
				</uni-col>
				<uni-col :span="4" style="text-align:center" v-if="!isShowPhoneBtn">
					<view>&nbsp;</view>
				</uni-col>
				
				<uni-col :span="4" style="text-align:center" v-if="isShowAddressBtn" @click='btnsClick("map")'>
					<view><uni-icons type="map" size="28"></uni-icons></view>
					<view>地址</view>
				</uni-col>
				<uni-col :span="4" style="text-align:center" v-if="!isShowAddressBtn">
					<view>&nbsp;</view>
				</uni-col>

				<uni-col :span="12" style="text-align:center" v-if="isShowWantToBtn">
					<view>
						<uni-button-submit @click="onClickWantTo" shape="circle" :text="btnText"></uni-button-submit>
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
		name: 'uniContainerBtns',
		props: {
			address: {
				type: String,
				default: '',
			},
			point: {
				type: String,
				default: '',
			},
			bg: {
				type: String,
				default: 'none'
				/* default: '#eaeaea' */
			},
			btnText: {
				type: String,
				default: ''
			},
			isShowBtns: {
				type: Boolean,
				default: true
			},
			isShowBackBtn: {
				type: Boolean,		//是否显示返回按钮
				default: true
			},			
			isShowPhoneBtn: {
				type: Boolean,		//是否显示电话按钮
				default: true
			},			
			isShowAddressBtn: {
				type: Boolean,		//是否显示地址按钮
				default: true
			},			
			isShowWantToBtn: {
				type: Boolean,		//是否显示想要按钮
				default: true
			},			
			
			btnFunc: {
				type: Function,
				default: null
			},
		},
		data() {
			return {
				dataInfo: ''
			}
		},
		watch: {

		},
		mounted() {
			this.getAddress()
		},
		methods: {
			onClickWantTo(e) {
				if (this.btnFunc) {
					this.btnFunc(e);
				}
				// this.$emit('click',true)
				// this.$emit('tap',true) 
			},
			btnsClick(type) {
				if (type === 'map') {
					// let point = this.dataInfo ? this.dataInfo.point.split(',') : '';
					// uni.openLocation({
					// 	latitude: parseFloat(point[1]), //维度
					// 	longitude: parseFloat(point[0]), //经度
					// 	scale: 5, //缩放比例，范围5~18，默认为18
					// 	name: con.common.projectName, //地址名称
					// 	address: this.dataInfo.address, //地址详情
					// })
					this.$refs.popAddress.open()
				} else if (type === 'wx') {
					//如果点击是微信

					// wx.openCustomerServiceChat({
					// 	 extInfo: {url:this.$setting.customerService},
					// 	 corpId:this.$setting.corpId,
					// 	 success(res) {}
					// }) 
					// 开启小程序原生右上角分享按钮
					// uni.showShareMenu({
					//   // https://developers.weixin.qq.com/miniprogram/dev/framework/open-ability/share.html
					//   withShareTicket: true,
					//   menus: ['shareAppMessage', 'shareTimeline']//开启转发好友和转发朋友圈按钮
					// });
					// 复制
					// uni.setClipboardData({
					// 	data: con.common.kfWx,// 复制的内容 
					// 	success: function () {
					// 		uni.showToast({
					// 			title:'已复制微信号！',
					// 			duration:2000
					// 		})
					// 	}
					// });
				} else if (type === 'phone') {
					//let phone = this.dataInfo ? this.dataInfo.phone : '';
					// uni.makePhoneCall({
					// 	phoneNumber: phone, //仅为示例，并非真实的电话号码
					// 	success: function() {},
					// 	fail: function() {}
					// });
					this.$refs.popPhone.open()
				} else if (type === 'goback') {
					//var pages = getCurrentPages(); //获取所有页面的数组对象
					if (getCurrentPages().length<=1) {
						uni.navigateTo({
							url: "/pages/index/index"
						});
					}else {
						uni.navigateBack(1);
					}
					
				}
			},
			popPhoneClose(){
				console.log('点击关闭电话对话框')
			},			
			getAddress() {
				let that = this
				request({
					url: '/addressInfo/front'
				}).then((res) => {
					if (res.code === '0') {
						this.dataInfo = res.data
						console.log('地址：', this.dataInfo)
					}
				});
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
</style>