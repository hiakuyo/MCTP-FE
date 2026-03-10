import { defineStore } from 'pinia';

export const api_store = defineStore('api',{
	// 后端api
	state: ()=>{
		return {
			// 只读的 后端总地址
			url: 'test'
		}
	},
})