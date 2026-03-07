<template>
	<view :style="component_style" id="cmpnt_pcnav">
		<view >
			<slot name="left"></slot>
		</view>
		<view >
			<slot name="right">
				<view>
			
				</view>
			</slot>
		</view>
	</view>
</template>

<script>
	export default {
		name: "mctp-pc-nav",
		data() {
			return {

			};
		},
		props: {
			// 导航栏样式, 默认是日间样式
			component_style:{
				type: Object,
				default:{
					'height':'6vh',
					'backgroundColor': 'white',
					'color': 'black'
				},
				required:false
			},
		}
	}
</script>

<style lang="scss" scoped>
	// 锁定的样式, 想改对应属性请通过传递props自己覆盖
	#cmpnt_pcnav {
		width: 100vw;
		position: fixed;
		top: 0;
		left: 0;
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding: 0 4vw;
		box-shadow: 0 1px 20px -15px black;
	}
</style>