// Mock 登录接口 — 前端模拟，无需后端
const users = {
  admin: {
    password: 'admin123',
    token: 'mock-token-admin-2024',
    userInfo: {
      username: 'admin',
      role: '管理员',
      avatar: 'https://images.unsplash.com/photo-1633332755192-727a05c4013d?w=80&h=80&fit=crop&crop=face',
    },
  },
  operator: {
    password: 'operator123',
    token: 'mock-token-operator-2024',
    userInfo: {
      username: 'operator',
      role: '运营',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=80&h=80&fit=crop&crop=face',
    },
  },
}

export function login(form) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const user = users[form.username]
      if (user && user.password === form.password) {
        resolve({ token: user.token, userInfo: user.userInfo })
      } else {
        reject(new Error('用户名或密码错误'))
      }
    }, 600)
  })
}
