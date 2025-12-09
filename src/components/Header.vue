<script setup>
import { RouterLink } from "vue-router";
import { router } from "../routes/router";
const cartCount = 79;

</script>

<template>
  <nav
    class="navbar navbar-expand-lg navbar-light bg-light fixed-top shadow-sm"
  >
    <div class="container-fluid">
      <!-- Logo -->
      <a class="navbar-brand text-dark fw-bold fs-3" href="#">Shiba Pet Shop</a>

      <!-- Menu điện thoại -->
      <button
        class="navbar-toggler"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#navbarSupportedContent"
        aria-controls="navbarSupportedContent"
        aria-expanded="false"
        aria-label="Toggle navigation"
      >
        <span class="navbar-toggler-icon"></span>
      </button>

      <!-- Navbar -->
      <div class="collapse navbar-collapse" id="navbarSupportedContent">
        <!-- Menu trái -->
        <ul class="navbar-nav fw-bold me-auto mb-2 mb-lg-0">
          <li class="nav-item ms-4">
            <router-link class="nav-link active" aria-current="page" to="/"
              >Home</router-link
            >
          </li>
          <li class="nav-item ms-4">
            <RouterLink class="nav-link" to="/product">Product</RouterLink>
          </li>
          <li class="nav-item ms-4">
            <RouterLink to="about" class="nav-link">About</RouterLink>
          </li>
        </ul>

        <form class="d-flex align-items-center me-3 position-relative">
          <router-link to="/cart" class="text-dark position-relative">
            <i class="fw-bold fs-4 bi bi-bag"></i>
            <span
              class="cart-badge position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger text-white fw-bold"
              style="font-size: 0.75rem"
            >
              {{ cartCount }}
            </span>
          </router-link>
        </form>

        <!-- Profile dropdown -->
        <div class="dropdown">
          <button
            class="btn dropdown-toggle p-0 border-0 bg-transparent"
            type="button"
            id="userDropdown"
            data-bs-toggle="dropdown"
            aria-expanded="false"
          >
            <img
              src="/src/assets/img/avatar3.webp"
              alt="User Avatar"
              class="rounded-circle"
              width="40"
              height="40"
            />
          </button>

          <ul
            class="dropdown-menu dropdown-menu-end shadow border-0 mt-2"
            aria-labelledby="userDropdown"
          >
            <li>
              <RouterLink
                class="dropdown-item d-flex align-items-center"
                to="/login"
              >
                <i class="bi bi-person me-2"></i> Login
              </RouterLink>
            </li>
            <li>
              <a class="dropdown-item d-flex align-items-center" href="#">
                <i class="bi bi-person me-2"></i> Profile
              </a>
            </li>
            <li>
              <a class="dropdown-item d-flex align-items-center" href="#">
                <i class="bi bi-gear me-2"></i> Setting
              </a>
            </li>
            <li><hr class="dropdown-divider" /></li>
            <li>
              <a class="dropdown-item text-danger" href="#"> Logout </a>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </nav>
</template>
<style scoped>
.cart-badge {
  border: 1px solid rgba(0,0,0,0.1);
  padding: 3px 7px;
}

</style>