// 配置文件

const env = import.meta.env.MODE || 'prod'
const EnvConfig = {
    // 开发环境
    development:{
        baseApi:'/api',
        // mock:'https://apifoxmock.com/m1/4068509-0-default/api/',
        mockApi:'/'
    },
    // 测试环境
    test:{
        baseApi:'//test.future.com/api',
        mockApi:'https://apifoxmock.com/m1/4068509-0-default/api/'
    },
    // 线上环境
    prod:{
        baseApi:'//future.com/api',
        mockApi:'https://apifoxmock.com/m1/4068509-0-default/api/'
    },
}
export default {
    env,
    ...EnvConfig[env],
    mock:true
}