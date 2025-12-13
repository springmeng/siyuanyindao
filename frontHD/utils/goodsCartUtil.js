var key_mallCartInfo = 'mallCartInfo';
var key_mallOrderGoods = 'mallOrderGoods';

function getGoodsCartInfo() {
    //获取购物车信息
    let mallCartInfo = uni.getStorageSync(key_mallCartInfo);
    if (!mallCartInfo) {
        return null;
    }
    if (!mallCartInfo['goodsSelected'] || Object.keys(mallCartInfo['goodsSelected']) == 0) {
        return null;
    }
    return mallCartInfo;
}

function clearGoodsCart() {
	//清空购物车
  uni.setStorageSync(key_mallCartInfo, null);
}


function updateGoodsCartInfoAll(dataAll) {
    uni.setStorageSync(key_mallCartInfo, dataAll);
}

function getGoodsNumFromCart() {
	//获取购物车的商品数量
	let goodsCartInfo = getGoodsCartInfo();
	if (!goodsCartInfo) {
			goodsCartInfo = {
					totalPrice: 0.00,
					goodsSelected: {},
					goodsIds:[]
			}
	}
	
	return goodsCartInfo.goodsIds.length;
}
	
function updateGoodsCartInfo(goodsCartObj) {
    let goodsCartInfo = getGoodsCartInfo();
    if (!goodsCartInfo) {
        goodsCartInfo = {
            totalPrice: 0.00,
            goodsSelected: {},
            goodsIds:[]
        }
    }
    let currentGoodId = goodsCartObj['id'];
    if (!goodsCartInfo['goodsSelected'][currentGoodId]) {
      goodsCartInfo.goodsIds.push(currentGoodId);
    }
    goodsCartInfo['goodsSelected'][currentGoodId] = goodsCartObj;
    uni.setStorageSync(key_mallCartInfo, goodsCartInfo);
}

function setOrderGoodsInfo(data) {
    uni.setStorageSync(key_mallOrderGoods, data);
}

function getOrderGoodsInfo() {
    return uni.getStorageSync(key_mallOrderGoods);
}

// module.exports  = {
export default {
    clearGoodsCart,
    getGoodsCartInfo,
    updateGoodsCartInfo,
    updateGoodsCartInfoAll,
    setOrderGoodsInfo,
    getOrderGoodsInfo,
		getGoodsNumFromCart,
}