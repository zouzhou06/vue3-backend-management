<script setup>
import { ref,getCurrentInstance,onMounted, reactive } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import dayjs from 'dayjs'
import { nextTick } from 'vue'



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
// 删除
const handleDelete = (row)=>{
  console.log(proxy.$api.deleteUser);
  
  ElMessageBox.confirm(
    '确认删除吗？',
    '警告！',
    {
      // confirmButtonText: '确认',
      // cancelButtonText: '取消',
      type: 'warning',
    }
  ).then(async()=>{
    await proxy.$api.deleteUser({id:row.id})
     ElMessage({
        // showClose:true,
        type: 'success',
        message: '删除成功！',
      })
      getUserData()
  })
  
    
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
const dialogVisible = ref(false)
const action = ref("add")
const formUser = reactive({
  sex:'1'
})

const rules = reactive({
  name: [
    { required: true, message: '姓名是必填项', trigger: 'blur' },
    { min: 1, max: 5, message: '请输入3-5个字符', trigger: 'blur' },
  ],
  sex: [
    {
      required: true,
      message: '性别是必选项',
      trigger: 'change',
    },
  ],
  
  birth: [
    {
      type: 'date',
      required: true,
      message: '出生日期是必填项',
      trigger: 'change',
    },
  ],
 
  addr: [
    {
      required: true,
      message: '地址是必填项',
      trigger: 'blur',
    },
  ],
  age: [
    {
      required: true,
      message: '年龄是必填项',
      trigger: 'blur',
    },
  ],
  
})
const handleClose = ()=>{
  dialogVisible.value = false
  userForm.value.resetFields()
}
const handleCancel = ()=>{
  dialogVisible.value = false
  userForm.value.resetFields()
}
// 新增
const handleAdd = ()=>{
  dialogVisible.value = true
  action.value = 'add'
  userForm.value.resetFields()

}
const userForm = ref(null)
const onSubmit = ()=>{
  userForm.value.validate(async(valid)=>{
    if(!valid) return
    if(formUser.birth instanceof Date) {
      
      
      formUser.birth = dayjs(formUser.birth).format('YYYY-MM-DD')
      try {
        if(action.value === 'add') {
          await proxy.$api.addUser(formUser)
          ElMessage({
            type:'success',
            message:'新增成功！'
          })
          dialogVisible.value = false
          userForm.value.resetFields()
          getUserData()
          }
        else if(action.value === 'edit') {
          await proxy.$api.editUser(formUser)
          ElMessage({
            type:'success',
            message:'编辑成功！'
          })
          dialogVisible.value = false
          userForm.value.resetFields()
          getUserData()
        }
        
      }
      catch(err) {
        ElMessage({
          type:'error',
          message:'新增失败！'
        })
      }
    }
    
  })
}
// 编辑
const handleEdit = (val)=>{
  action.value = 'edit'
  dialogVisible.value = true
  nextTick(()=>{
    Object.assign(formUser,val)
    if(typeof val.birth === 'string') {
    formUser.birth = new Date(val.birth)
  }
  })
 
}
onMounted(()=>{getUserData()})
</script>


<template>
  <div class="user-header">
    <el-button type="primary" @click="handleAdd">+新增</el-button>
    <!-- 表单 -->
    <el-form :inline="true" :model="formInline" ref="searchForm">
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
        <template #default="scope">
          <el-button type="primary" size="small" @click="handleEdit(scope.row)">编辑</el-button>
          <el-button  type="danger" size="small" @click="handleDelete(scope.row)">删除</el-button>
        </template>
      </el-table-column>
    </el-table>

    <!-- 弹窗新增 -->
    <el-dialog
    v-model="dialogVisible"
    :title="action === 'add' ? '新增用户' : '编辑用户'"
    width="35%"
    :before-close="handleClose"
    >

    <el-form :model="formUser" :rules="rules" ref="userForm">
      <el-row>
        <el-col :span="12">
          <el-form-item label="姓名" prop="name">
            <!-- 坑1 -->
            <el-input placeholder="请输入姓名" v-model="formUser.name"></el-input>
          </el-form-item>
        </el-col>

        <el-col :span="12">
          <el-form-item label="年龄" prop="age">
            <!-- 坑2 -->
            <el-input placeholder="请输入年龄" v-model="formUser.age"></el-input>
          </el-form-item>
        </el-col>
      </el-row>
        <!-- 性别 -->
        <el-row>
          <el-col :span="12">
            <el-form-item label="性别" prop="sex">
              <!-- 坑3 -->
              <el-select v-model="formUser.sex" placeholder="请选择">
                <el-option label="男" value="1" />
                <el-option label="女" value="0" />
              </el-select>
            </el-form-item>
          </el-col>

          <el-col :span="12">
            <el-form-item label="出生日期" prop="birth">
              <!-- 坑4 -->
              <el-date-picker
                v-model="formUser.birth"
                type="date"
                placeholder="请输入"
                style="width: 100%"
            />
            </el-form-item>
          </el-col>
        </el-row>

        <el-row>
          <el-form-item label="地址" prop="addr">
            <el-input placeholder="请输入地址"  v-model="formUser.addr"></el-input>
          </el-form-item>
        </el-row>

        <el-row style="justify-content:flex-end;">
          <el-button type="primary" @click="handleCancel">取消</el-button>
          <el-button type="primary" @click="onSubmit">确定</el-button>
        </el-row>
    </el-form>
   
    
      

      
    
   </el-dialog>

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
.user-header {
  .el-button {
    margin-bottom: 20px;
  }
}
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

