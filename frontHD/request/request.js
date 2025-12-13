// 同时发送异步请求的次数

import {config} from './config.js'

let ajaxTimes = 0;
export const request = (params) => {
	ajaxTimes++;
	
	uni.showLoading({
		title: '加载中',
		mask: true
	});

  //加入机构过滤参数
	if (params.url.indexOf("?")==-1)  {
		params.url = params.url + '?createBy=' +  config.ORG_ID;	
	}else {
		params.url = params.url +'&createBy=' +  config.ORG_ID;	
	}
	
	const baseUrl = config.API_HOST;

	return new Promise((resolve, reject) => {
		uni.request({
			...params,
			url: baseUrl  + params.url,
			success: (result) => {
				resolve(result.data);
			},
			fail: (err) => {
				reject(err);
			},
			complete: () => {
				ajaxTimes--;
				if (ajaxTimes === 0) { // 所有请求都完成后再关闭提示
					uni.hideLoading();
				}
			},
		});
	});
}