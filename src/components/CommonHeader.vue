<template>
 <div class="header">
    <div class="l-content">
        <!-- 按钮图标 -->
        <el-button size="small" @click="handle">
            <!-- <component :is="menu" ></component> -->
            <el-icon><Menu /></el-icon>
        </el-button>
        <!-- 面包屑 -->
        <el-breadcrumb separator="/" class="bread">
            <el-breadcrumb-item :to="{ path: '/' }">首页</el-breadcrumb-item>
        </el-breadcrumb>
        
    </div>
    <div class="r-content">
        <el-dropdown>
            <!-- 图片和下拉图标 -->
            <span class="el-dropdown-link">
                <img :src="getImageUrl('user')" class="user">
            <el-icon class="el-icon--right">
                <arrow-down />
            </el-icon>
            </span>
            <!-- 下拉菜单 -->
           
            <template #dropdown>
            <el-dropdown-menu>
                <el-dropdown-item>个人中心</el-dropdown-item>
                <el-dropdown-item>退出</el-dropdown-item>
            </el-dropdown-menu>
            </template>
           
        </el-dropdown>
    </div>
 </div>
</template>

<script setup>
import {useAllDataStore} from '../stores/index'
const store = useAllDataStore()
import { ref } from 'vue'
const getImageUrl = (user)=>{
    // 引用动态图片资源
    return new URL(`../assets/images/${user}.png`,import.meta.url).href
}
const list =ref([
      	{
          path: '/home',
          name: 'home',
          label: '首页',
          icon: 'house',
          url: 'Home'
      	},
        {
            path: '/mall',
            name: 'mall',
            label: '商品管理',
            icon: 'video-play',
            url: 'Mall'
        },
        {
            path: '/user',
            name: 'user',
            label: '用户管理',
            icon: 'user',
            url: 'User'
        },
        {
            path: 'other',
            label: '其他',
            icon: 'location',
            children: [
                {
                    path: '/page1',
                    name: 'page1',
                    label: '页面1',
                    icon: 'setting',
                    url: 'Page1'
                },
                {
                    path: '/page2',
                    name: 'page2',
                    label: '页面2',
                    icon: 'setting',
                    url: 'Page2'
                }
            ]
        }
])
const handle = ()=>{
    store.state.isCollapse = !store.state.isCollapse
}
</script>



<style lang="less" scoped>
.header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    width: 100%;
    height: 100%;
    background-color: #333;
}
.icons {
    width: 20px;
    height: 20px;
}
.l-content {
    display: flex;
    align-items: center;
    .el-button {
        margin-right: 20px;
    }
}
.r-content {
    .user {
        width: 40px;
        height: 40px;
        border-radius: 50%;
        
    }
}
::v-deep(.bread span) {
    color:#fff !important
}

</style>