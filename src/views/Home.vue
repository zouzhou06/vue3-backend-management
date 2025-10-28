<script setup>
const getImageUrl = (user)=>{
    return new URL(`../assets/images/${user}.png`,import.meta.url).href
}
</script>

<template>
  <el-row class="home" gutter="20">
    <el-col :span="8" style="margin-top:20px;">
      <el-card style="max-width: 480px">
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
}

</style>