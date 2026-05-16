<template>
  <lay-layout class="layout-container">
    <lay-header class="header">
      <div class="header-left">
        <div class="logo">
            <i class="layui-icon layui-icon-username" style="margin-right: 8px; font-size: 24px;"></i>
            人员管理系统
        </div>
      </div>
      <div class="header-right">
        <div class="user-profile">
            <lay-avatar src="" radius>A</lay-avatar>
            <span class="username">Admin</span>
        </div>
        <lay-line direction="vertical" style="margin: 0 15px; height: 20px;"></lay-line>
        <lay-button size="sm" type="primary" plain @click="logout">
           <i class="layui-icon layui-icon-logout"></i> 退出
        </lay-button>
      </div>
    </lay-header>
    <lay-layout class="body-layout">
      <lay-side class="side-panel">
        <div class="side-title">组织架构</div>
        <div class="tree-wrapper">
             <DeptTree @node-click="handleNodeClick" />
        </div>
      </lay-side>
      <lay-body class="main-content">
        <lay-container fluid class="content-container">
            <lay-row :space="20" style="height: 100%">
                <lay-col :md="18" style="height: 100%">
                     <div class="card user-card">
                         <UserTable :deptId="currentDeptId" :selected-ids="selectedUserIds" @selection-change="handleSelectionChange" />
                     </div>
                </lay-col>
                <lay-col :md="6" style="height: 100%">
                   <div class="card selection-card">
                       <div class="card-header">
                           <h3>已选人员 <span>({{ selectedUsers.length }})</span></h3>
                           <lay-button size="xs" type="normal" v-if="selectedUsers.length > 0" @click="clearSelection">清空</lay-button>
                       </div>
                       <div class="card-body">
                           <lay-empty v-if="selectedUsers.length === 0" description="暂无选择"></lay-empty>
                           <lay-scroll v-else style="height: 100%">
                               <div v-for="user in selectedUsers" :key="user.id" class="selected-item">
                                   <lay-avatar size="xs" radius>{{ user.name.charAt(0) }}</lay-avatar>
                                   <div class="item-info">
                                       <span class="item-name">{{ user.name }}</span>
                                       <span class="item-sub">{{ user.username }}</span>
                                   </div>
                                   <i class="layui-icon layui-icon-close delete-icon" @click="removeUser(user.id)"></i>
                               </div>
                           </lay-scroll>
                       </div>
                   </div>
                </lay-col>
            </lay-row>
        </lay-container>
      </lay-body>
    </lay-layout>
  </lay-layout>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import { useRouter } from 'vue-router';
import DeptTree from '../components/DeptTree.vue';
import UserTable from '../components/UserTable.vue';

const router = useRouter();
const currentDeptId = ref<number | string>(0);
const selectedUsers = ref<any[]>([]);

const selectedUserIds = computed(() => {
    return selectedUsers.value.map(u => u.id);
});

const logout = () => {
  localStorage.removeItem('isAuthenticated');
  router.push('/login');
};

const handleNodeClick = (node: any) => {
  currentDeptId.value = node.id;
};

const handleSelectionChange = (users: any[]) => {
    selectedUsers.value = users;
};

const clearSelection = () => {
    selectedUsers.value = [];
};

const removeUser = (id: number) => {
    selectedUsers.value = selectedUsers.value.filter(u => u.id !== id);
};
</script>

<style scoped>
.layout-container {
  height: 100vh;
  background-color: #f8f9fa;
}

.header {
  background-color: #ffffff;
  color: #333;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 24px;
  box-shadow: 0 1px 4px rgba(0,21,41,0.08);
  border-bottom: 1px solid #f0f0f0;
  z-index: 10;
  height: 60px;
}

.header-left, .header-right {
    display: flex;
    align-items: center;
}

.logo {
  font-size: 20px;
  font-weight: 600;
  color: #1677ff;
  display: flex;
  align-items: center;
}

.user-profile {
    display: flex;
    align-items: center;
    cursor: pointer;
}

.username {
    margin-left: 8px;
    font-weight: 500;
}

.body-layout {
    height: calc(100vh - 60px);
}

.side-panel {
  background-color: #fff;
  border-right: 1px solid #f0f0f0;
  width: 260px;
  display: flex;
  flex-direction: column;
}

.side-title {
    padding: 16px 20px;
    font-size: 16px;
    font-weight: 600;
    border-bottom: 1px solid #f0f0f0;
    color: #333;
}

.tree-wrapper {
    flex: 1;
    overflow-y: auto;
    padding: 10px 0;
}

.main-content {
  padding: 0;
  background-color: #f5f7fa;
}

.content-container {
    height: 100%;
    padding: 20px;
    box-sizing: border-box;
}

.card {
    background: #fff;
    border-radius: 8px;
    box-shadow: 0 1px 2px rgba(0,0,0,0.05);
    height: 100%;
    display: flex;
    flex-direction: column;
    overflow: hidden;
    border: 1px solid #eef0f3;
}

.user-card {
    padding: 0; 
}

.selection-card {
    border-left: 1px solid #eef0f3;
}

.card-header {
    padding: 16px 20px;
    border-bottom: 1px solid #f0f0f0;
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.card-header h3 {
    margin: 0;
    font-size: 16px;
    font-weight: 600;
    color: #333;
}

.card-header h3 span {
    color: #999;
    font-size: 14px;
    margin-left: 4px;
}

.card-body {
    flex: 1;
    overflow-y: auto;
    padding: 10px 0;
}

.selected-item {
    display: flex;
    align-items: center;
    padding: 12px 20px;
    transition: background-color 0.2s;
    border-bottom: 1px solid #fcfcfc;
}

.selected-item:hover {
    background-color: #f9f9f9;
}

.item-info {
    flex: 1;
    margin-left: 12px;
    display: flex;
    flex-direction: column;
}

.item-name {
    font-weight: 500;
    color: #333;
}

.item-sub {
    font-size: 12px;
    color: #999;
    margin-top: 2px;
}

.delete-icon {
    color: #999;
    cursor: pointer;
    font-size: 16px;
    padding: 4px;
}

.delete-icon:hover {
    color: #ff4d4f;
    background-color: #fff1f0;
    border-radius: 4px;
}

/* Custom Tree Styling Override */
:deep(.layui-tree-entry) {
    height: 36px;
    line-height: 36px;
}
:deep(.layui-tree-entry:hover) {
    background-color: #e6f7ff;
}
:deep(.layui-tree-checked) {
    background-color: #e6f7ff;
    color: #1677ff;
    border-right: 3px solid #1677ff;
}
</style>
