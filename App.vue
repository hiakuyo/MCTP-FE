<script>
	export default {
		// 总周期钩子, 如果你不懂钩子是干什么的切勿编辑此处内容
		onLaunch: function() {
			// console.log('App Launch')
		},
		onShow: function() {
			// console.log('App Show')
		},
		onHide: function() {
			// console.log('App Hide')
		}
	}
</script>

<style lang="scss">
	/* 公共样式, 移动样式请使用rpx, pch5请使用vw/vh */
	/* 本项目采用scss */
	
	/* 引入up的基础样式 */
	@import "@/uni_modules/uview-plus/index.scss";
	
	/* !!! 如果你只是在某些page或者component中应用特殊的样式, 请在该文件内用id或者其他class选择器进行覆盖 !!! */
	/* 如果你不知道某些样式属性是干什么用请去问h或者自行查阅相关文档, 切勿自己修改! */
	
	/* h5样式 */
	/* #ifdef H5 */
	/* view公共样式 */
	view{
		/* 主要防溢出, 注释此项=iindex内容高度将为130vh(面露难色) */
		box-sizing: border-box;
	}
	/* page的根view公共样式 每个page的根view应该有一个id用以覆盖样式 起名方式参照主页的根view的id */
	.page_root{
		width: 100vw;
		height: 100vh;
	}
	/* page滑盖view公共样式 */
	.page_piece{
		width: 100%;
		height: 100%;
	}
	/* #endif */
	
	/* 移动端样式 wip */
	/* #ifdef MP-WEIXIN || APP-PLUS */
	
	/* #endif */
	
</style>
