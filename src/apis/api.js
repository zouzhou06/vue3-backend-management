import config from "../config";
import request from "./request";

export default {
    getTableData() {
        return request({
            url:'/home/getTableData',
            method:'get',
        })
    },
    getCountData() {
        return request({
            url:'/home/getCountData',
            method:'get',
        })
    },
    getChartData() {
        return request({
            url:'/api/home/getChartData',
            method:'get',
        })
    },
    getUserData(data) {
        return request({
            url:'/api/home/getUserData',
            method:'get',
            data,
            
            
        })
    },
    deleteUser(data) {
        return request({
            url:'/api/user/deleteUser',
            method:'get',
            data,
            
            
        })
    },
    addUser(params) {
    return request({
      url: '/api/user/addUser',
      method: 'post',
      data: params
    })
    },
    editUser(params) {
    return request({
      url: '/api/user/editUser',
      method: 'post',
      data: params
    })
  },
}