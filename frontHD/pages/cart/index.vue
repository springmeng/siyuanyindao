<template>
	<view class="container">
		<top-layout topTitle="购物车"></top-layout>


		<main-layout :alignLeft="false">
			<template v-slot:contentPage>

				<total-layout btnText='去结算' :btnWantToFunc="goSettle" :price="totalPrice" :num="totalNum">
					<template v-slot:page>
						
						<view class="list" :style="{height: windowHeight + 'px'}"> 
						<!-- 基于 uni-list 的页面布局 -->
						<uni-list :class="{ 'uni-list--waterfall': formData.waterfall }">
							<checkbox-group @change="checkboxChange">
								
								
								<uni-list-item :border="!formData.waterfall" class="uni-list-item--waterfall" title="商品列表" v-for="item in goods"
								 :key="item.id" >
								 

																 
									<!-- 通过header插槽定义列表左侧图片 -->
									<template v-slot:header>
										<view style="align-self: center">
											<checkbox :value="item.id+''" :checked="item.checked" />
										</view>										
										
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

											</view>
										</view>
										
										<view style="align-self: center">
											<uni-number-box   :min="1" :max="99" :value="1" @change="(value)=>{bindNumChange(item,value)}" />
										</view>
									</template>
									<!-- 通过body插槽定义商品布局 -->
									
								</uni-list-item>
							
							
							</checkbox-group>
						</uni-list>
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

	export default {
		data() {
			return {
				windowHeight:0,
				
				totalPrice :0,		//商品合计
				totalNum :0,			//商品总数量
				
				// checkedGoods:[],
				goods: [],    
				
				formData: {
					waterfall: false, // 布局方向切换
					status: 'loading', // 加载状态
				},				
				

				
			};
		},

		onLoad(options) {
			const sys = uni.getSystemInfoSync()
			this.windowHeight = sys.windowHeight	
						
			//获取购物车信息    
			var  goodsCartInfo = goodsCartUtil.getGoodsCartInfo();
			if (!goodsCartInfo) {
				return ;
			}
			if (!goodsCartInfo['goodsSelected'] || Object.keys(goodsCartInfo['goodsSelected']) == 0) {
				return ;
			}

			var tmpGoods = [];
			//var tmpCheckedGoods = [];    
		
			var goodsIds = goodsCartInfo['goodsIds'];

			goodsIds.forEach(item => {
				tmpGoods.push(goodsCartInfo['goodsSelected'][item]);
				//tmpCheckedGoods.push(item+'');
			});			
	
			// const tmpTotalPrice = tmpGoods.reduce(
			// 	(total, item) =>
			// 		total + (tmpCheckedGoods.indexOf(item.id+'') !== -1 ? (item.price) : 0),
			// 	0,
			// );
			
			let tmpTotalPrice = 0;
			
			tmpGoods.forEach(item => {
				//item.formatPrice = (item.price / 1).toFixed(2);
				
				var decimalLength = 2;
				var priceStrArr = typeof item.price === 'number' &&
						(item.price / 1).toFixed(decimalLength).split('.');
				item.integerPriceStr = priceStrArr && priceStrArr[0];
				item.decimalPriceStr = decimalLength && priceStrArr ? ".".concat(priceStrArr[1]) : '';

								
				if (item.checked) {
					tmpTotalPrice+=item.price;
				}
				
				if (item.mainImage) {
					let filePaths = item.mainImage.split('\\').join('/');
					let arrayPath = filePaths.split(";");
					item.mainImgSrc = config.FILE_BASE_URL + arrayPath[0];
				}				
			});
						
			this.totalPrice = tmpTotalPrice;
			this.goods = tmpGoods;
			// this.checkedGoods = tmpCheckedGoods;
			
		},
		methods: {
			goSettle(e) {
				console.info("点击去结算", e);
				if (this.totalNum<=0) {
					uni.showToast({
						title: "请先选择商品",
						icon: 'error'
					});
					return;
				}
				
				var tmpGoods = this.goods;
				
				var orderGoodsInfo = {
						totalPrice: this.totalPrice,
						totalNum: this.totalNum,
						goods: [],
				}
				
				tmpGoods.forEach(item => {
					if (item.checked) {
						orderGoodsInfo.goods.push(item);
					}						
				});	
				//存入
				goodsCartUtil.setOrderGoodsInfo(orderGoodsInfo);	
				
				
				uni.navigateTo({
					url: '/pages/order_confirm/index',
				})
				
			},
			checkboxChange: function (e) {
				var items = this.goods,
					values = e.detail.value;
					
				let tmpTotalPrice = 0;	
				let tmpTotalNum = 0;
				for (var i = 0, lenI = items.length; i < lenI; ++i) {
					let oneItem = items[i]
					if(values.includes(oneItem.id+"")){
						tmpTotalPrice+=(oneItem.price * oneItem.num)
						tmpTotalNum+=oneItem.num
						oneItem.checked = true;
						this.$set(oneItem,'checked',true)
					}else{
						oneItem.checked = false;
						this.$set(oneItem,'checked',false)
					}
				}
				this.totalPrice = tmpTotalPrice;
				this.totalNum = tmpTotalNum;
				
				console.info("子计:" + tmpTotalPrice)
			},
			bindNumChange(item, value) {
				//数量改变
				console.log(item)	
				console.log(value)
				
				var items = this.goods
				let tmpTotalPrice = 0;
				let tmpTotalNum = 0;
				for (var i = 0, lenI = items.length; i < lenI; ++i) {
					let oneItem = items[i]
					if(item.id === (oneItem.id)){
						oneItem.num = value
					}
					if (oneItem.checked) {
						tmpTotalPrice+=(oneItem.price * oneItem.num)
						tmpTotalNum+=oneItem.num
					}
				}
				this.totalPrice = tmpTotalPrice;
				this.totalNum = tmpTotalNum;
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


</style>