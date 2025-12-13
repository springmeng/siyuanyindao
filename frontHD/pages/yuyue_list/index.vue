<template>
<view>
	<view style="width: 100%;
    height: 100%;
    position: relative;
    position: fixed;
    z-index: 0;
    overflow: hidden;">
	    <image :src="config.IMG_BASE_URL+'/bg-01.png'" id="index_bg" style=" width: 100%;
    height: 100%;
    position: fixed;
    z-index: 0;"></image>
	</view>
	
	<view style="margin: 24rpx;">
		<uni-button-submit text="新增预约" @click="clickAdd"></uni-button-submit>
	</view>
	
	<view style="margin: 24rpx;">		
	<uni-table ref="table" :loading="loading" border stripe emptyText="暂无更多数据" >
				<uni-tr>
					<uni-th width="150" align="center">预约时间</uni-th>
					<uni-th align="center">联系电话</uni-th>
					<uni-th width="150" align="center">预约人</uni-th>
					<uni-th align="center">状态</uni-th>
					<uni-th align="center">备注</uni-th>
					<uni-th width="204" align="center">操作</uni-th>
				</uni-tr>
				
				<uni-tr v-for="(item, index) in listData" :key="index">
					<uni-td>{{ item.time }}</uni-td>
					<uni-td>
						<view align="center">{{ item.telephone }}</view>
					</uni-td>
					<uni-td class="name">{{ item.username }}</uni-td>
					<uni-td>
						<view align="center">{{ item.status }}</view>
					</uni-td>
					<uni-td>
						<view align="center">{{ item.remark }}</view>
					</uni-td>					
					<uni-td>
						<view class="uni-group">
							<!-- <button class="uni-button" size="mini" type="primary" @click="clickEdit(item)" >修改</button> -->
							<button class="uni-button" size="mini" type="warn" @click="clickRemove(item)" >删除</button>
<!-- 							<button @click="clickPay(item)" text="立即付款" type="primary" color="#457D6F" :plain="true" customStyle="margin-right: 20rpx;border-radius: 55rpx;height: 57rpx"></button> -->
						</view>
					</uni-td>
				</uni-tr>
	</uni-table>
	</view>
	
	<view style="margin: 24rpx;">
		<uni-button-submit text="返回" @click="goback"></uni-button-submit>
	</view>
		
	<!-- <view class="uni-pagination-box"><uni-pagination show-icon :page-size="pageSize" :current="pageCurrent" :total="total" @change="change" /></view>	 -->
</view>
</template>

<script>

	import {request} from '@/request/request.js';
	import {config} from '@/request/config';
	
export default {
	components: {
	},
	data() {
		return {
			listData: [],
			config,
			// rowData: [
			// 	{lable: '预约时间：', value: 'time'},
			// 	{lable: '预 约 人：', value: 'username'},
			// 	{lable: '身 份 证：', value: 'card'},
			// 	{lable: '联系电话：', value: 'telephone'},
			// 	{lable: '预 约人2：', value: 'username2'},
			// 	{lable: '身 份证2：', value: 'card2'},
			// ],
			
			loading: false,
		}
	},
	mounted() {
	},
	onLoad: function (option) {
	},
	onTabItemTap(e) {
	},
	onShow(){
		
		// let user = uni.getStorageSync('user');
		// let pageUrl = '/pages/login/index?isTabBar=1&url=/pages/yuyue_list/index';
		// if (!user) {
		// 	uni.navigateTo({
		// 		url: pageUrl
		// 	});
		// 	return;
		// }
		// if(user.isNew == '是'){
		// 	uni.navigateTo({
		// 	    url: "/page_info/vues/index"
		// 	});
		// 	return;
		// }
		this.getInit()
	},
	onReady() {
		
	},
	methods: {
		getInit(){
			this.loading = true;
			request({ url: `/yuyueInfo/getByUserId/${uni.getStorageSync('user').id}` }).then((res) => {
				this.loading = false;
				if (res.code === '0') {
					this.listData = res.data
				} else {
					uni.showToast({
						title: res.msg,
						icon: 'warn'
					});
				}
			});
		},
		
		//删除
		clickRemove(item){
			// console.log('内容', item)
			let that = this
			uni.showModal({
				title: '提示',
				content: '确定要删除该预约吗？',
				success: function (res) {
					if (res.confirm) {
						request({
							url: `/yuyueInfo/` + item.id,
							method: 'delete'
						}).then((res) => {
							if (res.code === '0') {
								that.getInit()
							} else {
								uni.showToast({
									title: res.msg,
									icon: 'none'
								});
							}
						});
					} else {
						console.log('用户点击取消');
					}
				}
			});
		},
		//编辑
		clickEdit(item){
			uni.navigateTo({
			    url: `/pages/yuyue_reg/index?detail=${JSON.stringify(item)}`
			});
		},
		//立即付款 
		clickPay(item){
			// console.log('立即付款')
			// uni.navigateTo({
			//     url: `../vues/pay?detail=${JSON.stringify(item)}`
			// });
		},
		//新增
		clickAdd(){
			uni.navigateTo({
			    url: `/pages/yuyue_reg/index`
			});
		},
		
		goback() {
			//返回
			if (getCurrentPages().length<=1) {
				uni.navigateTo({
					url: "/pages/index/index"
				});
			}else {
				uni.navigateBack(1);
			}
		},		
	}
}
</script>

<style lang="scss" scoped>
/* #ifndef H5 */
/* page {
	padding-top: 85px;
} */
/* #endif */
.uni-group {
	display: flex;
	align-items: center;
}
	
.content{
	 padding-bottom: 20rpx;
}
.bottom-tip{
	text-align:center;
	border-radius: 15rpx;
	background-color:#ffffff;
	padding: 20rpx;
	color:#5f5f5f;
	position: fixed; 
	z-index: 1;
	bottom: 0; 
	right: 0; 
	left: 0;
}
.itemStyle{
	margin: 20rpx;
	// border: 1rpx solid #9f9f9f;
	border-radius: 15rpx;
	// box-shadow: 0 0 1rpx #c3c3c3;
	border: #f3f3f3 solid 1rpx;
    background-color: #ffffff;
}
.item-label{
	color: #757575;
}
.item-btn{
	display: flex;
	justify-content: space-between;
}
.item-row{ 
	margin-top:8rpx
}
</style>