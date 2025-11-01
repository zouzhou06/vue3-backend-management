<script setup>
import { ref,getCurrentInstance,onMounted, reactive } from 'vue'

const handleClick = () => {
  console.log('click')
}
const tableData = ref([])
const {proxy} = getCurrentInstance()
const getUserData = async()=>{
  const res = await proxy.$api.getUserData(config)
  console.log(config,'666');
  
  tableData.value = res.list.map(item=>({
    ...item,
    sexLabel:item.sex === 1 ? '男':'女'
    
  })
  
    
  )
  config.total = res.count


  console.log(res,'444');
  
}
const formInline = reactive({
  keyWord:''
})
const config = reactive({
  name:'',
  total:0,
  page:1
})

const handleSearch = ()=>{
  config.name = formInline.keyWord
  getUserData()
}
const handleChange = (page)=>{
  console.log('777',page);
  config.page = page
  
  
  getUserData()

}
const tableLabel = reactive([
  {
    prop:'name',
    label:'姓名',
  },
  {
    prop:'age',
    label:'年龄',
  },
  {
    prop:'sexLabel',
    label:'性别',
  },
  {
    prop:'birth',
    label:'出生日期',
    width:200
  },
  {
    prop:'addr',
    label:'地址',
    width:400
  },
])
onMounted(()=>{getUserData()})
</script>


<template>
  <div class="user-header">
    <el-button type="primary">+新增</el-button>
    <!-- 表单 -->
    <el-form :inline="true" :model="formInline">
      <el-form-item label="请输入">
        <el-input placeholder="请输入用户名" v-model="formInline.keyWord"></el-input>
      </el-form-item>

      <el-form-item>
        <el-button type="primary" @click="handleSearch">搜索</el-button>
      </el-form-item>
    </el-form>
   
  </div>

  <div class="table">
    <el-table :data="tableData" style="width: 100%">
      <el-table-column
      v-for="item in tableLabel"
      :key="item.prop"
      :prop="item.prop"
      :label="item.label"
      :width="item.width ?item.width : 125"
      
      
      />
      
      <el-table-column fixed="right" label="Operations" min-width="120">
        <template #default>
          <el-button type="primary" size="small" @click="handleClick">编辑</el-button>
          <el-button  type="danger" size="small">删除</el-button>
        </template>
      </el-table-column>
    </el-table>

    <!-- 分页 -->
    <el-pagination 
    background 
    layout="prev, pager, next" 
    :total="config.total" 
    @current-change="handleChange"
    />
    
  </div>

  
   
</template>



<style scoped lang="less">
.table {
   width: 100%;
  //  background-color: red;
   height: 520px;
   position: relative;
   .el-pagination {
     position: absolute;
     bottom: 70px;
     z-index: 100;
     right: 20px;
    
    
   }
   
  
}
</style>

