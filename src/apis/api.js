import request from "./request";

export default {
    getTableData() {
        return request({
            url:'/home/getTableData',
            method:'get',
        })
    }
}