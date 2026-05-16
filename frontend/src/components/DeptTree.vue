<template>
  <div class="dept-tree-container">
    <!-- Using lay-tree with line="false" if supported, or custom CSS -->
    <lay-tree
      :data="data"
      :show-line="false"
      node-key="id"
      @node-click="handleClick"
      :load="loadNode"
      lazy
      v-model:expanded-keys="expandedKeys"
    >
     <template #title="{ data }">
        <span class="custom-tree-node">
            <!-- Folder/File icons logic could go here, but default is fine -->
            <span>{{ data.title }}</span>
        </span>
     </template>
    </lay-tree>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, nextTick } from 'vue';
import axios from 'axios';
import { layer } from '@layui/layui-vue';

const emits = defineEmits(['node-click']);
const data = ref<any[]>([]);
const expandedKeys = ref<any[]>([]);

// Initial load
onMounted(async () => {
    try {
        const res = await axios.get('/api/department/getChDeptfq?deptId=0');
        data.value = res.data;
        // Default expand the first node if exists
        // Use nextTick to allow tree to render data first
        nextTick(() => {
            if (data.value.length > 0) {
                expandedKeys.value = [data.value[0].id];
            }
        });
    } catch (err) {
        console.error(err);
        layer.msg('加载部门数据失败', { icon: 2 });
    }
});

const loadNode = async (node: any, resolve: any) => {
    // Layui tree lazy load:
    // Initial load: node is typically the root config or similar.
    // Subsequent loads: node is the data object of the item being expanded.
    
    // Safety check: if node is null/undefined, or doesn't have data property but is supposed to be a node interaction
    // The error "reading 'id'" suggests something is trying to access id on undefined.
    
    // If it's the very first call (root), sometimes libraries pass a specific root object or null.
    // If we rely on initial :data, loadNode might be called for children.
    
    if (!node || !node.id) {
         // Should not happen if lazy is triggered by expand, but return empty just in case
         resolve([]);
         return;
    }
    
    try {
        const res = await axios.get(`/api/department/getChDeptfq?deptId=0&id=${node.id}`);
        resolve(res.data);
    } catch (err) {
        console.error(err);
        resolve([]);
    }
};

const handleClick = (node: any) => {
  // Ensure node is valid before emitting
  if (node && node.id) {
      emits('node-click', node);
  }
};
</script>

<style scoped>
.dept-tree-container {
    height: 100%;
}
/* Force no lines if property doesn't work perfectly */
:deep(.layui-tree-line) .layui-tree-entry:after, 
:deep(.layui-tree-line) .layui-tree-entry:before,
:deep(.layui-tree-line) .layui-tree-set:before {
    display: none !important;
}
</style>
