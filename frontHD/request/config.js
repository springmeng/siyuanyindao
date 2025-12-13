
//2021.05.21  Ver1.1.0
//1、支持匿名登录
let ver = 'Ver1.1.0'


//开发环境
let host = 'http://localhost:8082'

export const config = {
	APP_VER: ver,
	
	API_HOST:host,
	
	DOWNLOAD_FILE_URL: host +'/files/download/',
	
	UPLOAD_FILE_URL: host+'/files/upload/', 	//   DOWNLOAD_FILE_URL  上传文件路径
	
	IMG_BASE_URL: 'http://localhost:8082/upload/img/',		//通常为系统静态图片
	FILE_BASE_URL: 'http://localhost:8082/upload/file/',	//通常为用户上传的图片和视频
	QRCODE_BASE_URL: 'http://localhost:8082/upload/qrcode/',	//通常为支付二维码图片
	
	IS_DEV_ENT: true, //是否为开发环境
	
	ORG_ID: 50,				//所属机构id
	ORG_NAME: '永安寺',				//所属机构名称	
	ORG_CODE: 'yas',					//所属机构编码

	// ORG_ID: 46,				//所属机构id
	// ORG_NAME: '药王禅寺',				//所属机构名称	
	// ORG_CODE: 'ywcs',					//所属机构编码
	
}