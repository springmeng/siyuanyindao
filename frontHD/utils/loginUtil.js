
import {request} from "@/request/request.js";


const ANONYMOUS_USER_PHONE = 'anonymous';	//匿名用户手机
const ANONYMOUS_USER_PWD = '123456';	//匿名用户密码
const LOGIN_MODE_PHONE_PWD = 10;	//10-手机号密码登录

/**
 * 匿名登录
 */
function loginWithAnonymous() {
		 
		
	let data = {
		phone: ANONYMOUS_USER_PHONE,
		password: ANONYMOUS_USER_PWD,
		loginMode: LOGIN_MODE_PHONE_PWD,
	};

	request({
		url: '/login/front',
		data: data,
		method: 'POST'
	}).then((res) => {
		if (res.code === '0') {
			// uni.showToast({
			// 	title: '登陆成功',
			// 	mask: true
			// });
			console.info("匿名登陆成功")

			//获取后存储本地数据
			uni.setStorageSync('user', res.data);
		} else {
			// uni.showToast({
			// 	title: '登陆失败!' + res.msg,
			// 	mask: true,
			// 	icon: 'error'
			// });
			console.error("匿名登陆失败!"+ res.msg);
		}
	});		
}


export default {
	loginWithAnonymous,
};