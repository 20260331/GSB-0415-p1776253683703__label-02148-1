<template>
  <div class="login-container">
    <div class="login-bg">
      <div class="login-card">
        <div class="login-header">
          <h2 class="login-title">汽车大师管理后台</h2>
          <p class="login-subtitle">Master Car Admin System</p>
        </div>

        <el-form
          ref="formRef"
          :model="loginForm"
          :rules="rules"
          class="login-form"
          @keyup.enter="handleLogin"
        >
          <el-form-item prop="username">
            <el-input
              v-model="loginForm.username"
              placeholder="请输入用户名"
              size="large"
              :prefix-icon="User"
            />
          </el-form-item>

          <el-form-item prop="password">
            <el-input
              v-model="loginForm.password"
              type="password"
              placeholder="请输入密码"
              size="large"
              :prefix-icon="Lock"
              show-password
            />
          </el-form-item>

          <el-form-item>
            <div class="login-options">
              <el-checkbox v-model="rememberMe">记住密码</el-checkbox>
            </div>
          </el-form-item>

          <el-form-item>
            <el-button
              type="primary"
              size="large"
              class="login-btn"
              :loading="loading"
              @click="handleLogin"
            >
              {{ loading ? '登录中...' : '登 录' }}
            </el-button>
          </el-form-item>
        </el-form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '@/store/user'
import { ElMessage } from 'element-plus'
import { User, Lock } from '@element-plus/icons-vue'

const REMEMBER_KEY = 'login_remember'
const SAVED_USERNAME_KEY = 'login_saved_username'
const SAVED_PASSWORD_KEY = 'login_saved_password'

const router = useRouter()
const userStore = useUserStore()

const formRef = ref(null)
const loading = ref(false)
const rememberMe = ref(false)

const loginForm = reactive({
  username: '',
  password: '',
})

const rules = {
  username: [{ required: true, message: '请输入用户名', trigger: 'blur' }],
  password: [
    { required: true, message: '请输入密码', trigger: 'blur' },
    { min: 6, message: '密码长度不少于6位', trigger: 'blur' },
  ],
}

function loadRemembered() {
  try {
    if (localStorage.getItem(REMEMBER_KEY) === 'true') {
      const savedUser = localStorage.getItem(SAVED_USERNAME_KEY)
      const savedPwd = localStorage.getItem(SAVED_PASSWORD_KEY)
      if (savedUser) loginForm.username = savedUser
      if (savedPwd) loginForm.password = savedPwd
      rememberMe.value = true
    }
  } catch (_) {}
}

function saveRemembered() {
  if (rememberMe.value) {
    localStorage.setItem(REMEMBER_KEY, 'true')
    localStorage.setItem(SAVED_USERNAME_KEY, loginForm.username)
    localStorage.setItem(SAVED_PASSWORD_KEY, loginForm.password)
  } else {
    localStorage.removeItem(REMEMBER_KEY)
    localStorage.removeItem(SAVED_USERNAME_KEY)
    localStorage.removeItem(SAVED_PASSWORD_KEY)
  }
}

onMounted(loadRemembered)

async function handleLogin() {
  const valid = await formRef.value.validate().catch(() => false)
  if (!valid) return

  loading.value = true
  try {
    await userStore.login(loginForm)
    saveRemembered()
    ElMessage.success('登录成功！')
    router.push('/')
  } catch (err) {
    ElMessage.error(err.message || '登录失败')
  } finally {
    loading.value = false
  }
}
</script>

<style lang="scss" scoped>
@import '@/styles/variables.scss';

.login-container {
  height: 100vh;
  width: 100%;
}

.login-bg {
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%);
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    width: 600px;
    height: 600px;
    background: radial-gradient(circle, rgba(64, 158, 255, 0.15) 0%, transparent 70%);
    top: -200px;
    right: -100px;
    border-radius: 50%;
  }

  &::after {
    content: '';
    position: absolute;
    width: 400px;
    height: 400px;
    background: radial-gradient(circle, rgba(103, 194, 58, 0.1) 0%, transparent 70%);
    bottom: -100px;
    left: -50px;
    border-radius: 50%;
  }
}

.login-card {
  width: 420px;
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(20px);
  border-radius: $radius-lg;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
  padding: 48px 40px;
  position: relative;
  z-index: 1;
}

.login-header {
  text-align: center;
  margin-bottom: 36px;

  .login-logo {
    width: 48px;
    height: 48px;
    border-radius: $radius-md;
    margin-bottom: $spacing-sm;
  }

  .login-title {
    font-size: 24px;
    font-weight: 600;
    color: $text-primary;
    margin-bottom: 4px;
  }

  .login-subtitle {
    font-size: 13px;
    color: $text-secondary;
    letter-spacing: 1px;
  }
}

.login-form {
  .el-input {
    --el-input-border-radius: 8px;
  }
}

.login-options {
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
}

.login-btn {
  width: 100%;
  height: 44px;
  font-size: 16px;
  border-radius: $radius-md;
  letter-spacing: 2px;
}

.login-tips {
  text-align: center;
  margin-top: $spacing-sm;

  p {
    font-size: 12px;
    color: $text-secondary;
  }
}
</style>
