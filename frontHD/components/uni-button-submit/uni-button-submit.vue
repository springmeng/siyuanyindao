<template>
	<view>   
		 <button size="default" type="default" shape="circle" :loading="loading" :disabled="disabled"
		  :hairline="false" @click="onClick" :style="customStyle"  >{{text}}</button>
<!-- 		 <button type="default" shape="circle" :loading="loading" :disabled="disabled"
		  :hairline="false" @click="onClick" :style="customStyle + ';height:'+height"  >{{text}}</button> -->
			
	</view>
</template>

<script>
	export default {
		name: 'uni-button-submit',
		props: {
			text: {
				type: String,
				default: ' 确定 '
			},
			color: {
				type: String,
				default: '#fff'
			},
			customStyle:{
				type: String, // linear-gradient(to right, rgb(218, 195, 161), rgb(115, 70, 29))
				//default: 'color:#ffcf54;-webkit-box-shadow: 1px 2px 5px 2px #8b8b8b;background:#457D6F;',
				default: 'margin: 0 10px; color:#fff;-webkit-box-shadow: 1px 2px 5px 2px #8b8b8b;background:#765720;'
			},
			height: {
				type: String,
				default: '100rpx'
			},
			loading: {
				type: Boolean,
				default: false
			},
			disabled: {
				type: Boolean,
				default: false
			},
		},
		data() {
			return {}
		},
		methods: {
			onClick() {
				//this.$emit('click')
			}
		}
	}
</script>
<style lang="scss" >
	 
</style>
