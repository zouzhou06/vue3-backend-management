import Mock from 'mockjs'
import homeAPI from '../apis/mockData/home'

Mock.mock('/home/getTableData','get',homeAPI.getTableData)
Mock.mock('/home/getCountData','get',homeAPI.getCountData)
Mock.mock('/home/getChartData','get',homeAPI.getChartData)