<script setup>
import {useAllDataStore} from '../stores/index'
const store = useAllDataStore()
import { computed, ref } from 'vue';
import { useRoute } from 'vue-router';
import { useRouter } from 'vue-router';
const router = useRouter()
const route = useRoute()
const tags = computed(()=>store.state.tags)
const handleMenu = (tag)=>{
   router.push(tag.path)

  //  store.selectMenu(tag)
   
}
const handleClose = (tag,index)=>{
  store.updateTags(tag)
  // 如果点击的关闭的tag,不是对应的当前页面
  if(tag.path !== route.path) return

  if(index === store.state.tags.length) {
    // store.selectMenu(tags.value[index-1])
    router.push(tags.value[index-1].path)
  }
  else {
    // store.selectMenu(tags.value[index])
    router.push(tags.value[index].path)
  }
}


</script>


<template>
  <div class="tabs">
    <el-tag
      v-for="(tag,index) in tags"
      :key="tag.label"
      :closable="tag.name !== 'home'"
      :effect="route.name === tag.name ? 'dark' : 'plain'"
      @click="handleMenu(tag)"
      @close="handleClose(tag,index)"
    >
      {{ tag.label }}
    </el-tag>
  </div>
</template>



<style lang="less" scoped>
.tabs {
    margin: 20px 0 0 20px;
}
.el-tag {
    margin-right: 10px;
}
</style>