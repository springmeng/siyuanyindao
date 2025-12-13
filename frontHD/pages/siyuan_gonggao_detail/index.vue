<!-- 公告信息 -->
<template>
	<view class="container">
		<top-layout topTitle="寺院公告"></top-layout>

		<main-layout :alignLeft="false">
			<template v-slot:contentPage>

				<view class="gongGaoContainer">
					<view class="gongGaoContentBg"></view>

					<view class="nx_line">
						<view class="nx_line_title">{{ zixun.title }}</view>
						<view class="nx_line_description">{{ zixun.time }}</view>
					</view>

					<view v-if="zixun.content" class="ql-editor" style="padding: 30rpx;font-size: 32rpx;line-height: 69rpx">
						<rich-text :nodes="zixun.content"></rich-text>
					</view>

				</view>
			
			</template>
		</main-layout>

		<bottom-layout></bottom-layout>
	</view>
</template>

<script>
	import {
		request
	} from '@/request/request.js';
	import {
		config
	} from '@/request/config.js';

	export default {
		data() {
			return {
				zixun: {
					name: '',
					description: '',
					time: '',
					content: ''
				},
				gonggaoId: '',

				blackgroundImgUrl: config.IMG_BASE_URL + '/bg-01.png',
			};
		},
		onShow() {},
		onLoad(options) {
			const id = options.gonggaoId;
			this.gonggaoId = id

			this.getDetail(id);
		},
		methods: {
			getDetail(id) {
				// 获取数据
				request({
					url: '/siyuanAdvertiserInfo/' + id
				}).then((res) => {
					if (res.code === '0') {
						let obj = res.data;
						if (obj.content) {
							obj.content = obj.content.replace(/\<img/gi, '<img style="max-width:100%;height:auto" '); //正则替换
						}

						this.zixun = obj
					} else {
						uni.showToast({
							title: res.msg,
							icon: 'none'
						});
					}
				});
			}
		}
	};
</script>
<style>
	@import './index.css';

	.container {
		font-size: 14px;
		line-height: 24px;
		background-image: url('~@/static/images/bj.png');
		background-size: cover;
		background-repeat: no-repeat;
		height: 100%;
	}

	.gongGaoContainer {
		background-color: white;
		min-height: 789px;
	}

	.gongGaoContentBg {
		background-image: url('~@/static/images/bg-01.png');
		background-size: 100% 100%;
    background-repeat: no-repeat;
    height: 100%;
    opacity: 0.4;
    position: absolute;
    z-index: 0;
    width: 70%;
	}

	.nx_line {
		margin: 20rpx 0;
	}
</style>