const formatTime = (date) => {
    const year = date.getFullYear();
    const month = date.getMonth() + 1;
    const day = date.getDate();
    const hour = date.getHours();
    const minute = date.getMinutes();
    const second = date.getSeconds();
    return [year, month, day].map(formatNumber).join('-') + ' ' + [hour, minute, second].map(formatNumber).join(':');
};
const formatDate = (date) => {
    const year = date.getFullYear();
    const month = date.getMonth() + 1;
    const day = date.getDate();
    const hour = date.getHours();
    const minute = date.getMinutes();
    const second = date.getSeconds();
    return [year, month, day].map(formatNumber).join('-');
};
const getFormat = (value, format) => {
	const date = new Date(value)
	console.log('date',date)
	let Y = date.getFullYear(),
		M = (date.getMonth() + 1 < 10 ? '0' + (date.getMonth() + 1) : date.getMonth() + 1),
		D = (date.getDate() < 10 ? '0' + (date.getDate()) : date.getDate()),
		h = (date.getHours() < 10 ? '0' + (date.getHours()) : date.getHours()),
		m = (date.getMinutes() < 10 ? '0' + (date.getMinutes()) : date.getMinutes()),
		s = (date.getSeconds() < 10 ? '0' + (date.getSeconds()) : date.getSeconds());
	if(format == 'YYYY-MM-DD hh:mm'){
		return Y + '-' + M + '-' + D + ' ' + h + ':' + m
	}
	return Y + '-' + M + '-' + D + ' ' + h + ':' + m + ':' + s
}
const formatNumber = (n) => {
    n = n.toString();
    return n[1] ? n : '0' + n;
};
const addTime = (data, time) => {
    //下面的不是时间戳，是时间戳*1000
    var timestamp = Date.parse(new Date(time));
    var newTimestamp = timestamp + data * 60 * 60 * 1000;
    var date = new Date(newTimestamp);
    return date;
};
const secondToTime = (value) => {
    var secondTime = parseInt(value); // 秒
    var minuteTime = 0; // 分
    var hourTime = 0; // 小时
    if (secondTime > 60) {
        //如果秒数大于60，将秒数转换成整数
        //获取分钟，除以60取整数，得到整数分钟
        minuteTime = parseInt(secondTime / 60);
        //获取秒数，秒数取佘，得到整数秒数
        secondTime = parseInt(secondTime % 60);
        //如果分钟大于60，将分钟转换成小时
        if (minuteTime > 60) {
            //获取小时，获取分钟除以60，得到整数小时
            hourTime = parseInt(minuteTime / 60);
            //获取小时后取佘的分，获取分钟除以60取佘的分
            minuteTime = parseInt(minuteTime % 60);
        }
    }
    var time = '' + (secondTime?parseInt(secondTime):'0') + '秒';
    if (minuteTime > 0) {
        time = '' + parseInt(minuteTime) + '分' + time;
    }
    if (hourTime > 0) {
        time = '' + parseInt(hourTime) + '小时' + time;
    }
    return time;
};
// 根据日期获取星期几
const getweekday = (date) => {
	let weekArray = new Array("日", "一", "二", "三", "四", "五", "六");
	let week = weekArray[new Date(date).getDay()]; 
	return '星期'+week;
};

function	showGmtDate(value) {
		if (typeof(value)=="undefined"
				|| value=='' 
				|| value==null){            
				return "";
		}
	
		var d = new Date(value);
		let ret = dateFormat(d, 'yyyy-MM-dd hh:mm:ss')
		return ret;
}

function dateFormat(date, fmt) {
	if (!date) {
		return ""
	}
	
	if (/(y+)/.test(fmt)) {
		fmt = fmt.replace(RegExp.$1, (date.getFullYear() + '').substr(4 - RegExp.$1.length))
	}
	
	let o = {	
		'M+': date.getMonth() + 1,
		'd+': date.getDate(),
		'h+': date.getHours(),
		'm+': date.getMinutes(),
		's+': date.getSeconds()
	}
	for (let k in o) {
		if (new RegExp(`(${k})`).test(fmt)) {
			let str = o[k] + ''
			fmt = fmt.replace(RegExp.$1, (RegExp.$1.length === 1) ? str : padLeftZero(str))
		}
	}
	return fmt;
};

function padLeftZero(str) {
	return ('00' + str).substr(str.length)
}


/**
* 修复富文本图片宽度
* @description 解决图片宽高超出显示不全问题(让其自适应)
* @param {String} html - 富文本
* @return String
*/
const repairRichText = (html) => {
   // 去掉<img>中style /width / height属性
   let newContent = html.replace(/<img[^>]*>/gi, (match) => {
	   match = match.replace(/style="[^"]+"/gi,                        '').replace(/style='[^']+'/gi, '')
	   match = match.replace(/width="[^"]+"/gi, '').replace(/width='[^']+'/gi, '')
	   match = match.replace(/height="[^"]+"/gi, '').replace(/height='[^']+'/gi, '')
	   match = match.replace(/style\s*=\s*(["'])(?:(?!\1).)*\1/gi, '') // 去除 style=""这样的属性
	   return match
   })
   // 修改所有style里的width属性为max-width:100%
   newContent = newContent.replace(/style="[^"]+"/gi, (match) => {
	   match = match.replace(/width:[^;]+;/gi, 'max-width:100%;').replace(/width:[^;]+;/gi, 'max-width:100%;')
	   return match
   })

   // 去掉所有<br/>标签
   newContent = newContent.replace(/<br[^>]*\/>/gi, '')
   // img标签添加style属性：max-width:100%;height:auto
   newContent = newContent.replace(/\<img/gi,
	   '<img style="max-width:100%;height:auto;display:block;margin-top:0;margin-bottom:0;"'
   )
   return newContent;
}

function navToLogin(urlParas) {
		 
		uni.setStorageSync('loginPageParas', urlParas);
		 
		let loginPageUrl = '/pages/login/index' + urlParas  ;
		uni.navigateTo({
			url: loginPageUrl
		});			 
}



//module.exports = {
export {
		formatNumber,
		formatTime,
		formatDate,
		addTime,
		secondToTime,
		getFormat,
		getweekday,
		repairRichText,
		navToLogin,
		showGmtDate,
		dateFormat,		
};
