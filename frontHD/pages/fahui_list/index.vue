<template>
	<view class="container">
		<top-layout></top-layout>

		<nav-layout activeId="fahuijieshao"></nav-layout>

		<main-layout>
			<template v-slot:contentPage>

				<view class="nx_line">
					<view >
						<uni-section title="法会日历" type="line"></uni-section>
					</view>
					
					<uni-calendar class="uni-calendar--hook"  :selected="info.selected" :showMonth="false" @change="changeDay" @monthSwitch="monthSwitch" />
					
					<view class="nx_line_list">
						<view v-if="fahuiList.length>0" @click="clickItem(item)" style="margin-bottom: 20rpx" v-for="(item, index) in fahuiList" :key="index">
							<view class="nx_line_item">
								<view>
									<image style="height: 400px;width:100%;border-top-left-radius:20rpx;border-top-right-radius:20rpx;"
										mode="aspectFill" :src="item.imgSrc"></image>
								</view>
								<view
									style="border-left: 1px solid #dbdbdb;border-right: 1px solid #dbdbdb;border-bottom: 1px solid #dbdbdb;margin-top: -20rpx">
									<view class="nx_item_name">{{ item.title }}</view>
									<view class="nx_item_description">{{ item.description }}</view>
								</view>
							</view>
						</view>
						<view v-else>
								<view style="text-align: center;padding-top: 20px;font-size: 20px;">
									<text class="nx_item_description">暂无法会安排</text>
								</view>
						</view>						
					</view>

					<uni-pagination v-if="false" style="margin-top: 40rpx; " :total="total" :pageSize="pageSize" @change="changePage" />
				</view>

			</template>
		</main-layout>
	</view>
</template>


<script>
	import {request} from '@/request/request.js';
	import {config} from '@/request/config.js';	
	import {navToLogin,dateFormat} from '@/utils/util.js';	

	/**
	 * 获取任意时间
	 */
	function getDate(date, AddDayCount = 0) {
		if (!date) {
			date = new Date()
		}
		if (typeof date !== 'object') {
			date = date.replace(/-/g, '/')
		}
		const dd = new Date(date)

		dd.setDate(dd.getDate() + AddDayCount) // 获取AddDayCount天后的日期

		const y = dd.getFullYear()
		const m = dd.getMonth() + 1 < 10 ? '0' + (dd.getMonth() + 1) : dd.getMonth() + 1 // 获取当前月份的日期，不足10补0
		const d = dd.getDate() < 10 ? '0' + dd.getDate() : dd.getDate() // 获取当前几号，不足10补0
		return {
			fullDate: y + '-' + m + '-' + d,
			year: y,
			month: m,
			date: d,
			day: dd.getDay()
		}
	}

	export default {
		data() {
			return {
				fahuiList: [],
				pageNum: 1,
				pageSize: 0,
				total: 0,
				hasPreviousPage: false,
				hasNextPage: false,
				startData: {
					clientX: 0,
					clientY: 0
				},
				
				info: {
					lunar: true,
					range: true,
					insert: false,
					startDate: "",		//日历范围：开始时间
					endDate:"",				//日历范围：结束时间
					selected: []
				},						
			};
		},
			
		onShow() {
			this.requestDataForMonth(new Date(), true)
			
			//this.requestDataForDay(new Date())
		},
		methods: {
			requestDataForMonth(selectDate, needRequestDay) {
				var that = this;
				
				that.fahuiList = [];
				
				//获取所选日期的 当月第1天，
				let currentMonth = new Date(selectDate)
				currentMonth.setMonth(currentMonth.getMonth() ); // 注意这里需要加上1，因为 getMonth() 返回值范围从0到11（表示12个月）
				currentMonth.setDate(1);
								
				
				//获取所选日期的 下月第1天，
				let nextMonth = new Date(selectDate)
				nextMonth.setMonth(nextMonth.getMonth() + 1); // 注意这里需要加上1，因为 getMonth() 返回值范围从0到11（表示12个月）
				nextMonth.setDate(1);
				
				let queryData= {}
				queryData.beginTime = dateFormat(currentMonth,"yyyy-MM-dd");
				queryData.endTime = dateFormat(nextMonth,"yyyy-MM-dd");
				
				var url = '/fahuiInfo/front/page?pageSize=50&pageNum=' + this.pageNum;
				request({
					url: url,
					method: 'POST',
					data:queryData
				}).then((res) => {
					if (res.code === '0') {

						that.info.selected = []
						
						let fahuiList = res.data.list;
						fahuiList.forEach((item, index) => {						
							if (item.projectDate) {
								let oneSelect = {};
								oneSelect.date = dateFormat(new Date(item.projectDate),"yyyy-MM-dd"); 
								oneSelect.info = item.calendarName
								that.info.selected.push(oneSelect)
							}
						});
						//this.fahuiList = fahuiList

						if (needRequestDay) {
							that.requestDataForDay(selectDate);
						}
					} else {
						uni.showToast({
							title: res.msg,
							icon: 'none'
						});
					}
				});
			},
			
			requestDataForDay(selectDate) {
				var that = this;
				
				//获取所选日期的，
				let currentDay = new Date(selectDate)
				let currentDayFormat = 	dateFormat(currentDay,"yyyy-MM-dd")
							
				//如果不在每月的法会列表中,在退出
				let hasData = false;
				that.info.selected.forEach((item, index) => {
					if (item.date == currentDayFormat ) {
						hasData = true;
					}
				});
				if (!hasData) {
					that.fahuiList = [];
					return;
				}
				

				
				//获取所选日期的 第2天，
				let nextDay  = new Date(selectDate)
				nextDay.setDate(currentDay.getDate() + 1);
				
				let queryData= {}
				queryData.beginTime = dateFormat(currentDay,"yyyy-MM-dd");
				queryData.endTime = dateFormat(nextDay,"yyyy-MM-dd");
				
				var url = '/fahuiInfo/front/page?pageSize=50&pageNum=' + this.pageNum;
				request({
					url: url,
					method: 'POST',
					data:queryData
				}).then((res) => {
					if (res.code === '0') {
						let {
							pageNum,
							total,
							pageSize,
							hasPreviousPage,
							hasNextPage
						} = res.data
						this.pageNum = pageNum
						this.total = total
						this.pageSize = pageSize
						this.hasPreviousPage = hasPreviousPage
						this.hasNextPage = hasNextPage
				
						
						let fahuiList = res.data.list;
						fahuiList.forEach((item, index) => {
							let imgSrc = this.defaultImageUrl;
							if (item.filePath) {
								let filePaths = item.filePath.split('\\').join('/');
								let arrayPath = filePaths.split(";");
								imgSrc = config.FILE_BASE_URL + arrayPath[0];									
							}							
							item.imgSrc = imgSrc;
							
						});
						this.fahuiList = fahuiList

					} else {
						uni.showToast({
							title: res.msg,
							icon: 'none'
						});
					}
				});
			},
						
			clickItem(item) {
				// let user = uni.getStorageSync('user');

				// let loginUrlParas = '?isTabBar=1&url=' + encodeURIComponent('/pages/fahui_list/index');			
				
				// if (!user) {
				// 	navToLogin(loginUrlParas);
				// 	return;
				// } else {
				// 	//this.user = user
				// }

				uni.navigateTo({
					url: '/pages/fahui_detail/index?id=' + item.id,
				})
			},

			changePage(e) {
				//翻页
				console.log(e);
				this.pageNum = e.current;				
				//this.requestDataForMonth()
			},
			
			changeDay(e) {
				console.log('changeDay 返回:', e)
				
				//获取选择天的 法会列表
				this.requestDataForDay(new Date(e.fulldate))
			},
						
			monthSwitch(e) {
				console.log('monthSwitchs 返回:', e)
				
				this.requestDataForMonth(new Date(e.year + "-" + e.month + "-01"))
			},				
		}
	};
</script>
<style lang="scss" scoped>
	page {
		background-color: #eaeaea
	}

	@import './index.css';
	
	.container {
		font-size: 14px;
		line-height: 24px;
		min-height: 1080px;
		background-image: url('~@/static/images/bj.png');
		background-size: cover;
		background-repeat: no-repeat;
		height: 100%;		
	}	
</style>