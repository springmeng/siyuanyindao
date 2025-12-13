<template>
	<view >
		<view class="nx_line">
			<view class="nx_line_list">
				<view class="nx_line_item nx_line_item_border" v-for="(item, index) in gongList" :key="index">
					<view class="nx_line_item" hover-class="hover-class" :data-id="item.id" :data-name="item.name"
						:data-money="item.money" @tap="clickFo(item)">
						<view style="flex: 2;padding-left:25rpx">
							<image style="height: 170rpx; width: 170rpx; border-radius: 10px;" :src="item.imgSrc?item.imgSrc:''">
							</image>
						</view>
						<view style="flex: 6; position: relative">
							<view class="nx_item_name" style="padding-top:10rpx">名称：{{ item.name }}</view>
							<view class="nx_item_name" >单价：￥{{ item.money }}</view>
						</view>
						<view style="flex: 1;  ">
							<view class="nx_item_name" style="padding-top:70rpx"><uni-icons type="forward" size="20"></uni-icons></view>
						</view>
					</view>
				</view>
			</view>
		</view>
	</view>
</template>

<script>
	import {request} from '@/request/request.js';
	import {config} from '@/request/config.js';

	// import {imgConfig} from '@/request/imgConfig.js';
	// import {fileConfig} from '@/request/fileConfig.js';
	
		
	var app = getApp();
	export default {
		data() {
			return {
				gongList: [],
				time: '',
				hiddenmodalput: ''
			};
		},
		onLoad(options) {
			let type = options.type;
			var that = this;
			if (type == '供香') {
				var url = '/gongxiangInfo';
			} else if (type == '供果') {
				var url = '/gonghuaguo2Info';
			} else if (type == '供花') {
				var url = '/gonghuaguoInfo';
			} else if (type == '供水') {
				var url = '/gongshuiInfo';
			} else if (type == '供僧') {
				var url = '/gongsengInfo';
			} else if (type == '供斋') {
				var url = '/gongzhaiInfo';
			} else if (type == '供灯') {
				var url = '/gongdengInfo';
			}
			request({
				url: url
			}).then((res) => {
				if (res.code === '0') {
					let gongList = res.data;
					gongList.forEach((item, index) => {
						let imgSrc = this.defaultImageUrl;
						if (item.xiangInfo) {
							if (item.xiangInfo.fileIds) {
								let fileId = JSON.parse(item.xiangInfo.fileIds)[0];
								imgSrc = config.DOWNLOAD_FILE_URL + fileId;
							}
							item.imgSrc = imgSrc;
							//item.name = item.xiangInfo.name;
						}
						if (item.huaguoInfo) {
							if (item.huaguoInfo.fileIds) {
								let fileId = JSON.parse(item.huaguoInfo.fileIds)[0];
								imgSrc = config.DOWNLOAD_FILE_URL + fileId;
							}
							item.imgSrc = imgSrc;
							//item.name = item.huaguoInfo.name;
						}
						if (item.huaguoInfo2) {
							if (item.huaguoInfo2.fileIds) {
								let fileId = JSON.parse(item.huaguoInfo2.fileIds)[0];
								imgSrc = config.DOWNLOAD_FILE_URL + fileId;
							}
							item.imgSrc = imgSrc;
							//item.name = item.huaguoInfo2.name;
						}
						if (item.shuibeiInfo) {
							if (item.shuibeiInfo.fileIds) {
								let fileId = JSON.parse(item.shuibeiInfo.fileIds)[0];
								imgSrc = config.DOWNLOAD_FILE_URL + fileId;
							}
							item.imgSrc = imgSrc;
							//item.name = item.shuibeiInfo.name;
						}
						if (item.shifuInfo) {
							if (item.shifuInfo.fileIds) {
								let fileId = JSON.parse(item.shifuInfo.fileIds)[0];
								imgSrc = config.DOWNLOAD_FILE_URL + fileId;
							}
							item.imgSrc = imgSrc;
							//item.name = item.shifu.name;
						}
						if (item.zhuchiInfo) {
							// if (item.zhuchiInfo.fileIds) {
							// 	let fileId = JSON.parse(item.zhuchiInfo.fileIds)[0];
							// 	imgSrc = config.DOWNLOAD_FILE_URL + fileId;
							// }
							if (item.zhuchiInfo.filePath) {
								let filePaths = item.zhuchiInfo.filePath.split('\\').join('/');
								
								imgSrc = config.FILE_BASE_URL + filePaths;
							}							
							item.imgSrc = imgSrc;
							//item.name = item.shifu.name;
						}						
					});
					this.gongList = gongList

					console.log('gongList==', this.gongList)

					// this.setData({
					//     gongList
					// });
				} else {
					uni.showToast({
						title: res.msg,
						icon: 'none'
					});
				}
			});
		},
		methods: {
			clickFo(event) {
				console.log(',x选择供品：', event)
				var pages = getCurrentPages();
				// var id = event.currentTarget.dataset.id;
				// var name = event.currentTarget.dataset.name;
				// var money = event.currentTarget.dataset.money;
				// var currPage = pages[pages.length - 1]; // 当前页面
				// var prevPage = pages[pages.length - 2];
				// prevPage.setData({
				//     itemId: id,
				//     itemName: name,
				//     itemMoney: money,
				//     hiddenmodalput: !true
				// });
				const eventChannel = this.getOpenerEventChannel()
				eventChannel.emit('selectedDatasCallback', {
					itemId: event.id,
					itemName: event.name,
					itemMoney: event.money,
					hiddenmodalput: !true
				});
			// 	uni.navigateBack({
			// 		delta: 1
			// 	});
				uni.navigateBack();
			}
		}
	};
</script>
<style lang="scss" scoped>
	@import './index.css';
</style>