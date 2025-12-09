<template>
  <div class="d-flex">
    <!-- Sidebar -->
    <div class="sidebar">
      <div class="brand">
        <span>SHIBA PET SHOP</span>
      </div>

      <nav class="nav flex-column">
        <router-link to="/admin" class="nav-link">
          <i class="bi bi-speedometer2"></i> Thống kê
        </router-link>

        <router-link to="/admin/users" class="nav-link">
          <i class="bi bi-person"></i> Quản lý người dùng
        </router-link>

        <router-link to="/admin/products" class="nav-link">
          <i class="bi bi-boxes"></i> Quản lí sản phẩm
        </router-link>

        <router-link to="/admin/orders" class="nav-link">
          <i class="bi bi-bag"></i> Quản lí đơn hàng
        </router-link>

        <router-link to="/admin/personnel" class="nav-link">
          <i class="bi bi-calendar3"></i> Quản lý nhân viên/lương
        </router-link>
        <hr>
        <router-link to="/admin/sell" class="nav-link">
          <i class="bi bi-house"></i> Bán tại cửa hàng
        </router-link>
        <hr>
        <router-link to="/" class="nav-link">
          <i class="bi bi-back"></i> Xem trang
        </router-link>
      </nav>
    </div>

    <div class="content">
      <div class="topbar d-flex justify-content-between align-items-center px-4">
        <div class="search-box">
          
        </div>

        <div class="d-flex align-items-center gap-4">
          <div class="d-flex align-items-center gap-2">
            <img
              src="/src/assets/img/avatar3.webp"
              class="rounded-circle"
              width="35"
              height="35"
            />
            <strong>Admin An</strong>
          </div>
        </div>
      </div>

      <!-- Page content -->
      <div class="p-4">
        <RouterView />
      </div>
    </div>
  </div>
</template>

<script setup>
</script>

<style scoped>
/* Sidebar */
.sidebar {
  width: 240px;
  height: 100vh;
  background: #1f2937;
  color: #fff;
  position: fixed;
  left: 0;
  top: 0;
  padding-top: 20px;
}
.brand {
  font-size: 20px;
  font-weight: bold;
  padding-left: 20px;
  margin-bottom: 25px;
  display: flex;
  align-items: center;
  gap: 10px;
}
.nav-link {
  color: #cbd5e1;
  padding: 12px 20px;
  display: flex;
  gap: 12px;
  align-items: center;
}
.nav-link:hover,
.active {
  background: #111827;
  color: #fff !important;
}

/* Content (right side) */
.content {
  margin-left: 240px;
  width: calc(100% - 240px);
  background: #f5f7fb;
  min-height: 100vh;
  padding: 20px;
}


/* Top bar */
.topbar {
  height: 58px;
  background: transparent;
  display: flex;
  align-items: center;
}

</style>
