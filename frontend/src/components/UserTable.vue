<template>
  <div class="user-table-container">
    <div class="toolbar">
        <lay-input v-model="searchQuery" placeholder="搜索人员..." style="width: 200px; display: inline-block; margin-right: 10px;" />
        <lay-button type="primary" @click="fetchUsers">搜索</lay-button>
        <lay-button type="normal" @click="resetSearch">重置</lay-button>
    </div>
    
    <lay-table 
      :columns="columns" 
      :data-source="dataSource" 
      v-model:selected-keys="selectedKeys"
      id="id"
      :default-toolbar="false"
      size="lg"
      style="height: 100%; border: none;"
    >
      <template #toolbar>
         <!-- Empty toolbar handled by prop -->
      </template>
    </lay-table>
  </div>
</template>

<script setup lang="ts">
import { ref, watch, onMounted, nextTick } from 'vue';
import axios from 'axios';
import { layer } from '@layui/layui-vue';

const props = defineProps<{
    deptId: number | string;
    selectedIds?: any[];
}>();

const emits = defineEmits(['selection-change']);

const searchQuery = ref('');
const dataSource = ref([]);
const selectedKeys = ref([]);

const columns = [
  { type: 'checkbox', width: '80px', fixed: 'left' },
  { title: 'ID', key: 'id', width: '120px', sort: true },
  { title: '姓名', key: 'name' },
  { title: '账号', key: 'username' },
  { title: '部门ID', key: 'deptId' }
];

const fetchUsers = async () => {
    const params = {
        flowId: 188,
        flowPrcs: 3,
        deptId: props.deptId,
        deptNo: props.deptId, // Added per request
        userPriv: '1',        // Added per request (hardcoded to 1/Admin for now)
        search: searchQuery.value,
        useFlag: false,
    };


    try {
        const res = await axios.get('/api/workflow/work/getWorkFlowUser', { params });
        dataSource.value = res.data;
    } catch (err) {
        console.error(err);
        layer.msg('加载人员失败', { icon: 2 });
    }
};

const resetSearch = () => {
    searchQuery.value = '';
    fetchUsers();
};


// Sync from parent (e.g. clear selection)
watch(() => props.selectedIds, (newIds) => {
    if (newIds) {
        // Prevent infinite loop: only update if actual values differ
        const currentKeys = selectedKeys.value;
        const isSame = newIds.length === currentKeys.length && 
                       newIds.slice().sort().every((val: any, index: number) => val === currentKeys.slice().sort()[index]);
        
        if (!isSame) {
            selectedKeys.value = [...newIds];
        }
    }
}, { immediate: true, deep: true });


// Revert to simple watcher on selectedKeys
// Layui-vue's v-model:selected-keys should contain the IDs (or row keys) of selected items
watch(selectedKeys, (newKeys) => {
    // console.log('Selected Keys:', newKeys);
    
    // Filter rows that match the selected keys
    // Ensure strict type-safe match in case keys are strings/numbers mixed
    const selectedRows = dataSource.value.filter((item: any) => 
        newKeys.some(key => String(key) === String(item.id))
    );
    
    emits('selection-change', selectedRows);
}, { deep: true });


// Watch for deptId changes to reload data
watch(() => props.deptId, () => {
    // Clear selection when changing dept if desired, or keep it.
    // selectedKeys.value = []; 
    fetchUsers();
});

onMounted(() => {
    fetchUsers();
});
</script>

<style scoped>
.user-table-container {
    height: 100%;
    display: flex;
    flex-direction: column;
}
.toolbar {
    padding: 16px 20px;
    background: #fff;
    border-bottom: 1px solid #f0f0f0;
    display: flex;
}
:deep(.layui-table-view) {
    border: none;
    margin: 0;
}
:deep(.layui-table-header) {
    background-color: #fafafa;
}
</style>


