<template>
	<view class="container">
		<top-layout topTitle="预约"></top-layout>

		<main-layout :alignLeft="false">
			<template v-slot:contentPage>	
	
			<view style="background-color: white;padding: 20rpx;border-radius: 10rpx;margin-bottom: 160rpx;">
				<view style="padding-left: 20rpx;">
					<uni-forms :modelValue="yuyueInfo" labelPosition="top"  errorType="toast" ref="uForm">

						<uni-forms-item label-width="100" label="预约类型"  borderBottom required>
								<uni-data-select
									v-model="yuyueInfo.typeId"
									:localdata="yuyueTypeRange"
									@change="yuyueTypeChange"
								></uni-data-select>
						</uni-forms-item>

						<uni-forms-item label-width="100" label="费用(元)"  borderBottom required >
							<text class="totalMoney">{{yuyueInfo.money}}</text>
						</uni-forms-item>
														
						<uni-forms-item label-width="100" label="预约时间" prop="time" borderBottom required @click="selectTime">
							<uni-datetime-picker :show="isDateShow" :formatter="formatter" v-model="yuyueInfo.timeSel" 
								type="datetime" placeholder="请选择预约时间" :start="yuyueInfo.timeSel">
							</uni-datetime-picker>								
						</uni-forms-item>



						<uni-forms-item label-width="100" label="预约人" prop="address" borderBottom required>
							<uni-easyinput placeholder="请填写预约人姓名" v-model="yuyueInfo.username" border="none" maxlength="20"/>
						</uni-forms-item>

						<uni-forms-item label-width="200" label="联系电话" prop="telephone" borderBottom required>
							<uni-easyinput placeholder="请填写联系电话" v-model="yuyueInfo.telephone" border="none" maxlength="11"/>
						</uni-forms-item>
						
						<uni-forms-item label-width="200" label="备注"  borderBottom >
							<uni-easyinput type="textarea" placeholder="可填写备注" v-model="yuyueInfo.remark" border="none" maxlength="255"/>
						</uni-forms-item>
						
					</uni-forms>
				</view>
				<view style="margin: 30rpx  0rpx  20rpx 0rpx;">
					<uni-button-submit text="提交预约"  @click="next"></uni-button-submit>
				</view>
				<view style="margin: 30rpx  0rpx  20rpx 0rpx;">
					<uni-button-submit text="返回"  @click="goback"></uni-button-submit>
				</view>
				
			</view>
			</template>
		</main-layout>
	</view>
</template>

<script>
	import {request} from '@/request/request.js';
	import {getFormat,addTime} from '@/utils/util.js';
	import {navToLogin} from '@/utils/util.js';
	import {config} from '@/request/config.js';	
	import loginUtil from '@/utils/loginUtil.js';

	export default {
		components: {},
		data() {
			return {
				yuyueInfo: {
					number: 1,
					time: "",
					timeSel: "",
					username: '',
					card: '',
					username2: '',
					card2: '',
					telephone: '',
					id: '',
					money: 0,
				},
				user: {},
				id: '',
				isDateShow: false,
				yuyueTypeRange:[],
				
				// minDate : Number(new  Date())
			};
		},
		onLoad(opt) {
			let detail = opt.detail
			if (detail) {
				this.yuyueInfo = JSON.parse(detail)
				this.yuyueInfo.timeSel = this.yuyueInfo.time
				if (this.yuyueInfo.username2) {
					this.yuyueInfo.number = 2 // 2人
				}
			}else {
				//只能预约2小时后的
				this.yuyueInfo.time = getFormat(addTime(2, new Date()),'YYYY-MM-DD hh:mm');
				this.yuyueInfo.timeSel = this.yuyueInfo.time;
			}
			
			// this.loginUrlParas = '?isTabBar=1&url=/pages/yuyue_reg/index' ;
			
			this.requestYuyueTypeList()
		},
		methods: {
			requestYuyueTypeList() {
				//获取预约类型列表
				request({
					url: '/yuyueTypeInfo'
				}).then((res) => {
					if (res.code === '0') {
						let typeList = res.data;
						
						let yuyueTypeRange = [];
						
						typeList.forEach((item, index) => {
							let yuyueType = {}
							yuyueType.value = item.id;
							yuyueType.text = item.name;
							yuyueType.money = item.money;
							
							yuyueTypeRange.push(yuyueType)
						});

													
						this.yuyueTypeRange = yuyueTypeRange;
					}
				});
			},
			yuyueTypeChange(e) {
				console.log("e:", e);
				if (e) {
					this.yuyueTypeRange.forEach((item, index) => {
						if (e==item.value) {
							this.yuyueInfo.money = item.money
							return;
						}
					});
				}else {
					this.yuyueInfo.money = 0
				}
				
			},						
			formatter(type, value) {
				if (type === 'year') {
					return `${value}年`
				}
				if (type === 'month') {
					return `${value*1}月`
				}
				if (type === 'day') {
					return `${value*1}日`
				}
				if (type === 'hour') {
					return `${value}点`
				}
				if (type === 'minute') {
					return `${value}分`
				}
				return value
			},
			confirm(e) {
				let time = getFormat(e.value, 'YYYY-MM-DD hh:mm')
				this.yuyueInfo.time = time;
				this.isDateShow = false;
			},
			selectTime() {
				this.isDateShow = true;
				// hideKeyboard();
			},
			numberClick(event) {
				var id = event.currentTarget.dataset.id;
				var number = event.currentTarget.dataset.number;
				let yuyueInfo = this.yuyueInfo;
				yuyueInfo.number = number;
				this.yuyueInfo = yuyueInfo

				// this.setData({
				//     yuyueInfo
				// });
			},

			//      onCreateTimeChange: function (e) {
			//          let yuyueInfo = this.yuyueInfo;
			//          yuyueInfo.time = e.detail.value;
			// this.yuyueInfo = yuyueInfo
			//          // this.setData({
			//          //     yuyueInfo
			//          // });
			//      },

			next() {
				let that = this
				
				let user = uni.getStorageSync('user');
				//let pageUrl = '/pages/login/index?isTabBar=0&url=/pages/yuyue_reg/index' ;
				
				if (!user) {
					// uni.navigateTo({
					// 	url: pageUrl
					// });
					// let detail = JSON.stringify(that.yuyueInfo)
					// let loginUrlParas = '?isTabBar=1&url=' + encodeURIComponent('/pages/yuyue_reg/index?detail=' + detail);
					// navToLogin(loginUrlParas);
					loginUtil.loginWithAnonymous();	
					return;
				} else {
					//this.user = user
				}
								
				
				var data = that.yuyueInfo;
				data.userId = user.id;
				data.token = user.token;
				data.createBy = config.ORG_ID;					//所属机构ID
				
				if (!data.time) {
					uni.showToast({
						title: '请选择预约时间',
						icon: 'error'
					});
					return;
				}
				if (!data.username) {
					uni.showToast({
						title: '请填写预约人姓名',
						icon: 'error'
					});
					return;
				}
				// if (!data.card) {
				// 	uni.showToast({
				// 		title: '请填写身份证',
				// 		icon: 'error'
				// 	});
				// 	return;
				// }
				// if (data.number == 2) {
				// 	if (!data.username2) {
				// 		uni.showToast({
				// 			title: '请填写预约人2姓名',
				// 			icon: 'error'
				// 		});
				// 		return;
				// 	}
				// 	if (!data.card2) {
				// 		uni.showToast({
				// 			title: '请填写身份证2',
				// 			icon: 'error'
				// 		});
				// 		return;
				// 	}
				// }
				if (!data.telephone) {
					uni.showToast({
						title: '请填写电话',
						icon: 'none'
					});
					return;
				}
				if (data.telephone) {
					let reg = /^[1][3,4,5,7,8][0-9]{9}$/;
					if (!reg.test(data.telephone)) {
						uni.showToast({
							title: '请填写正确的电话',
							icon: 'error'
						});
						return;
					}
				}
				
				if (data.money && data.money > 0) {
					
					
					request({
						url: '/yuyueInfo',
						method: 'POST',
						data: data
					}).then((res) => {
						if (res.code === '0') {
							let newOrder = res.data;
							console.log('提交预约订单成功.订单号=' + newOrder.orderNo);
							
							uni.showToast({
								title: '提交预约订单成功',
								icon: 'success',
								duration: 2000
							});
							
							//转到支付页面
							uni.navigateTo({
								url: "/pages/order_pay/index?no=" + newOrder.orderNo + "&type=40&price=" + newOrder.money 
							});

						}else if (res.code === '401') {
								console.log('提交预约订单失败！需要重新登录');
								// uni.showToast({
								// 	title: '登录已失效，请重新登录',
								// 	icon: 'error',
								// 	duration: 2000
								// });

								// let detail = JSON.stringify(that.yuyueInfo)
								// let loginUrlParas = '?isTabBar=1&url=' + encodeURIComponent('/pages/yuyue_reg/index?detail=' + detail);
								// navToLogin(loginUrlParas);
								
								loginUtil.loginWithAnonymous();	

						} else {
							uni.showToast({
								title: '提交预约订单失败!' + res.msg,
								icon: 'error'
							});
						}						
					});
				} else {
					uni.showToast({
						title: '无效费用',
						icon: 'error',
						duration: 2000
					});
					return;
				}					
			},

			goback() {
					if (getCurrentPages().length<=1) {
						uni.navigateTo({
							url: "/pages/index/index"
						});
					}else {
						uni.navigateBack(1);
					}
			},
			
			fail(res) {},
		}
	};
</script>

<style scoped lang="scss">
	@import './index.css';
	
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
		color: #ff5a5f;
	}		
	
</style>