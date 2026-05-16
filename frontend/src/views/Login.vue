<template>
  <div class="login-container">
    <div class="login-card">
      <div class="login-header">
        <h2>欢迎回来</h2>
        <p>请输入您的账号和密码登录系统</p>
      </div>
      <lay-form class="login-form">
        <lay-form-item prop="username">
          <lay-input v-model="form.username" prefix-icon="layui-icon-username" placeholder="请输入账号"></lay-input>
        </lay-form-item>
        <lay-form-item prop="password">
          <lay-input v-model="form.password" type="password" prefix-icon="layui-icon-password" placeholder="请输入密码"></lay-input>
        </lay-form-item>
        <lay-form-item>
          <lay-button type="primary" fluid @click="login" :loading="loading">立即登录</lay-button>
        </lay-form-item>
      </lay-form>
      <div class="login-footer">
        <span>默认账号: admin / 123456</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue';
import { useRouter } from 'vue-router';
import { layer } from '@layui/layui-vue';
import axios from 'axios';

const router = useRouter();
const loading = ref(false);
const form = reactive({
  username: '',
  password: ''
});

const login = async () => {
  if (!form.username || !form.password) {
    layer.msg('请输入账号和密码', { icon: 2 });
    return;
  }
  
  loading.value = true;
  try {
    const res = await axios.post('/api/login', form);
    if (res.data.success) {
      localStorage.setItem('isAuthenticated', 'true');
      layer.msg('登录成功', { icon: 1, time: 1000 }, () => {
        router.push('/');
      });
    } else {
       layer.msg(res.data.message || '登录失败', { icon: 2 });
    }
  } catch (err: any) {
    console.error(err);
    layer.msg('登录服务连接失败', { icon: 2 });
  } finally {
    loading.value = false;
  }
};
</script>

<style scoped>
.login-container {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  overflow: hidden;
  position: relative;
}

.login-container::before {
  content: '';
  position: absolute;
  width: 150%;
  height: 150%;
  background-image: url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.05'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E");
  transform: rotate(-45deg);
}

.login-card {
  width: 380px;
  padding: 40px;
  background: rgba(255, 255, 255, 0.15);
  backdrop-filter: blur(10px);
  border-radius: 16px;
  border: 1px solid rgba(255, 255, 255, 0.2);
  box-shadow: 0 8px 32px 0 rgba(31, 38, 135, 0.37);
  animation: fadeInDown 0.6s ease-out;
}

.login-header {
  text-align: center;
  margin-bottom: 30px;
}

.login-header h2 {
  color: #fff;
  font-size: 28px;
  margin-bottom: 10px;
  font-weight: 600;
}

.login-header p {
  color: rgba(255, 255, 255, 0.8);
  font-size: 14px;
}

:deep(.layui-input) {
  background: rgba(255, 255, 255, 0.2);
  border: 1px solid rgba(255, 255, 255, 0.3);
  color: #fff;
  border-radius: 8px;
  height: 44px;
}

:deep(.layui-input:focus) {
  border-color: #fff;
  background: rgba(255, 255, 255, 0.3);
}

:deep(.layui-input::placeholder) {
  color: rgba(255, 255, 255, 0.6);
}

:deep(.layui-icon) {
  color: rgba(255, 255, 255, 0.8);
}

.login-footer {
  margin-top: 20px;
  text-align: center;
  color: rgba(255, 255, 255, 0.6);
  font-size: 12px;
}

:deep(.layui-btn-primary) {
  background: linear-gradient(90deg, #00c6ff 0%, #0072ff 100%);
  border: none;
  height: 44px;
  font-size: 16px;
  border-radius: 8px;
  margin-top: 10px;
  transition: transform 0.2s;
}

:deep(.layui-btn-primary:hover) {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 114, 255, 0.4);
}

@keyframes fadeInDown {
  from {
    opacity: 0;
    transform: translateY(-20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>
