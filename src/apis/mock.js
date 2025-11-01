import Mock from 'mockjs'
import homeAPI from '../apis/mockData/home'
import userAPI from '../apis/mockData/user'
// import config from '../config'

Mock.mock('/home/getTableData','get',homeAPI.getTableData)
Mock.mock('/home/getCountData','get',homeAPI.getCountData)
Mock.mock('/home/getChartData','get',homeAPI.getChartData)
// Mock.mock('/home/getUserData','get',userAPI.getUserList)
Mock.mock(/^\/api\/home\/getUserData(\?.*)?$/,'get',userAPI.getUserList)
// Mock.mock('/home/getUserData','get',(config) => userAPI.getUserList(config))