<template>
	<!-- iindex => pages/index/index.vue的根view所用id, 同等级view的id也都按此起名(或者不起id) -->
	<!-- pages的子文件夹首字母尽量别重复 -->
	<view class="page_root" id="iindex">
		<view class="page_piece" id="iindex_pc1">
			<view class="page_piece_content" style="background-color: rgba(0, 0, 0, 0.1);padding-top: 30vh;">
				<view style="font-size: 7em;font-weight: bolder;color: white;">
					欢迎来到 MCREATOPIA
				</view>
			</view>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				title: 'Hello'
			}
		},
		onLoad() {

		},
		methods: {

		}
	}
	hello()
</script>

<style>
	.page_piece {
		width: 100%;
		height: 100%;
	}
	
	.page_piece_content{
		width: 100%;
		height: 100%;
		display: flex;
		flex-direction: column;
		align-items: center;
		/* justify-content: center; */
	}

	#iindex_pc1 {
		background: url(/static/iindex_pc1_bg.jpg) no-repeat center/cover;
	}
</style>