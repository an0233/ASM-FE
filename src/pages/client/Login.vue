<template>
  <div class="login-bg d-flex justify-content-center align-items-center">

    <div class="card shadow-lg p-4 rounded-4" style="width: 380px; background: rgba(255,255,255,0.9);">

      <div class="overflow-hidden">
        <div class="d-flex"
             :style="{
               width: '200%',
               transform: mode==='login' ? 'translateX(0)' : 'translateX(-50%)',
               transition: '0.4s ease'
             }">

          <form class="pe-3" style="width: 50%;" @submit.prevent="handleLogin">
            <h4 class="text-center mb-1 fw-bold fs-3">Shiba xin chào!</h4>
            <p class="text-center text-muted small mb-4">Nhập tài khoản vào nha</p>

            <div class="mb-3">
              <input v-model="email" type="email" class="form-control" placeholder="Email admin@gmail.com">
            </div>

            <div class="mb-1">
              <input v-model="password" type="password" class="form-control" placeholder="Password 123456">
            </div>

            <div class="d-flex justify-content-between small mt-2 mb-3">
              <div class="form-check">
                <input class="form-check-input" type="checkbox" id="remember">
                <label class="form-check-label" for="remember">Ghi nhớ</label>
              </div>
              <span class="text-primary" style="cursor:pointer">Quên mật khẩu?</span>
            </div>

            <button class="btn btn-primary w-100 mb-3">Đăng nhập</button>

            <p class="text-center small">
              Bạn chưa có tài khoản?
              <span class="text-primary" style="cursor:pointer" @click="mode='register'">
                Tạo ngay
              </span>
            </p>
          </form>

          <form class="ps-3" style="width: 50%;">
            <h4 class="text-center mb-1 fw-bold fs-3">Tạo tài khoản</h4>
            <p class="text-center text-muted small mb-4">Điền thông tin vào nha</p>

            <div class="mb-3">
              <input type="text" class="form-control" placeholder="Họ và Tên">
            </div>

            <div class="mb-3">
              <input type="email" class="form-control" placeholder="Email">
            </div>

            <div class="mb-3">
              <input type="password" class="form-control" placeholder="Mật khẩu">
            </div>

            <button class="btn btn-success w-100 mb-3">Đăng ký</button>

            <p class="text-center small">
              Bạn đã có tài khoản?
              <span class="text-primary" style="cursor:pointer" @click="mode='login'">
                Đăng nhập
              </span>
            </p>
          </form>

        </div>
      </div>

    </div>

  </div>
</template>

<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";

const mode = ref("login");
const email = ref("");
const password = ref("");

const router = useRouter();

const handleLogin = () => {
  if (email.value === "admin@gmail.com" && password.value === "123456") {
    router.push("/admin");
    return;
  }
  if (email.value === "user1@gmail.com" && password.value === "123456") {
    router.push("/");
    return;
  }
  alert("Sai tài khoản hoặc mật khẩu!");
};
</script>

<style scoped>
.login-bg {
  height: 100vh;
  background: linear-gradient(135deg, #f9a45a, #4cc3ff);
}
</style>
