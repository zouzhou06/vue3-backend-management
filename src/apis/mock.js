import Mock from 'mockjs'
import homeAPI from '../apis/mockData/home'

Mock.mock('/home/getTableData','get',homeAPI.getTableData)