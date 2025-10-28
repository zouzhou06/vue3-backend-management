<script setup>

const getImageUrl = (user)=>{
    return new URL(`../assets/images/${user}.png`,import.meta.url).href
}
import { ref,getCurrentInstance,onMounted } from 'vue'
const tableData = ref([
    {
      name: "Java",
      todayBuy: 100,
      monthBuy: 200,
      totalBuy: 300,
    },
    {
      name: "Python",
      todayBuy: 100,
      monthBuy: 200,
      totalBuy: 300,
    }
])
// 获取getCurrentInstance实例
const { proxy } = getCurrentInstance() 
const tableLabel = ref({
    name: "课程",
    todayBuy: "今日购买",
    monthBuy: "本月购买",
    totalBuy: "总购买",
})
// axios请求


const getTableData = async()=>{
   const data = await proxy.$api.getTableData()
   tableData.value = data.tableData
}
onMounted(()=>{getTableData()})
</script>

<template>
  <el-row class="home" gutter="20">
    <el-col :span="8" style="margin-top:20px;">
    <!-- 第一个卡片 -->
    <el-card shadow="hover">
        <template #header>
            <div class="user">
                <img :src="getImageUrl('user')" >
                <div class="user-info">
                    <p class="user-info-admin">Admin</p>
                    <p class="user-info-p">超级管理员</p>
                </div>
            </div>
        </template>
        <div class="login-info">
            <p>上次登录时间:<span>2025-10-28</span></p>
            <p>上次登录地点:<span>广东东莞</span></p>
        </div>
   
    </el-card>
    <!-- 第二个表格 -->
     <el-card class="table">
        <el-table :data="tableData" style="width: 100%">
            <el-table-column
            v-for="(val,key) in tableLabel"
            :key="key"
            :prop="key"
            :label="val"
            >

            </el-table-column>
        
  </el-table>
     </el-card>
    </el-col>
  </el-row>
</template>



<style lang="less" scoped>
.home {
    height: 100%;
    overflow: hidden;
    .user {
        display: flex;
        align-items: center;
        
        
        img {
            width: 150px;
            height: 150px;
            margin-right: 40px;
            border-radius: 50%;
            
        }
        .user-info {
            p {
                line-height: 40px;
            }
            .user-info-p {
                color: #999;
            }
            .user-info-admin {
                font-size: 35px;;
            }
        }
}
    .login-info {
        p {
            line-height: 30px;
            font-size: 14px;
            color:#999;

            span {
                color: #666;
                margin-left: 60px;

            }
        }
    }
    .table {
        margin-top: 20px;
    }
}

</style>