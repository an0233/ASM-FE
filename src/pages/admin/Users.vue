<template>
  <div class="container py-4">
    <div class="d-flex justify-content-between align-items-center mb-3">
      <h3 class="fw-bold">Quản lý người dùng</h3>
      <button class="btn btn-outline-success d-flex align-items-center" @click="showAdd = true">
        <i class="bi bi-person-plus me-1"></i> Thêm người dùng
      </button>
    </div>

    <!-- Bộ lọc -->
    <div class="card p-3 mb-3">
      <div class="d-flex gap-3 flex-wrap align-items-center">

        <input type="text" v-model="search" class="form-control w-auto flex-grow-1" style="min-width: 250px;" placeholder="Tìm kiếm theo tên, email..." />

        <select v-model="roleFilter" class="form-select w-auto" style="min-width: 180px;">
          <option>Tất cả vai trò</option>
          <option>Quản trị viên</option>
          <option>Nhân viên</option>
          <option>Khách hàng</option>
        </select>

        <select v-model="statusFilter" class="form-select w-auto" style="min-width: 180px;">
          <option>Tất cả trạng thái</option>
          <option>Hoạt động</option>
          <option>Bị cấm</option>
          <option>Không hoạt động</option>
        </select>

        <button class="btn btn-outline-secondary ms-auto" @click="resetFilter">Làm mới</button>
      </div>
    </div>

    <!-- Danh sách người dùng -->
    <table class="table table-hover align-middle">
      <thead>
        <tr>
          <th></th>
          <th>Người dùng</th>
          <th>E-mail</th>
          <th>Vai trò</th>
          <th>Trạng thái</th>
          <th>Ngày tham gia</th>
          <th>Hoạt động cuối</th>
          <th>Hành động</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="u in filteredUsers" :key="u.id">
          <td><input type="checkbox" /></td>
          <td class="d-flex align-items-center gap-2">
            <img :src="u.avatar" class="rounded-circle" width="40" height="40" />
            <div>
              <div class="fw-bold">{{ u.name }}</div>
              <div class="text-muted small">Mã số: {{ u.id }}</div>
            </div>
          </td>
          <td>{{ u.email }}</td>
          <td>
            <span :class="'badge ' + u.roleColor">{{ u.role }}</span>
          </td>
          <td>
            <span :class="'badge ' + u.statusColor">{{ u.status }}</span>
          </td>
          <td>{{ u.join }}</td>
          <td>{{ u.lastActive }}</td>
          <td>
            <button class="btn btn-sm btn-outline-primary me-1"><i class="bi bi-eye"></i></button>
            <button class="btn btn-sm btn-outline-warning me-1"><i class="bi bi-pencil"></i></button>
            <button class="btn btn-sm btn-outline-danger"> <i class="bi bi-trash"></i></button>
          </td>
        </tr>
      </tbody>
    </table>

    <!-- Thêm người dùng -->
    <div v-if="showAdd" class="modal fade show d-block" style="background: rgba(0,0,0,0.4);">
      <div class="modal-dialog">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title">Thêm người dùng mới</h5>
            <button class="btn-close" @click="showAdd = false"></button>
          </div>

          <div class="modal-body">
            <div class="mb-3">
              <label class="form-label">Họ và tên đầy đủ</label>
              <input type="text" class="form-control" />
            </div>

            <div class="mb-3">
              <label class="form-label">E-mail</label>
              <input type="email" class="form-control" />
            </div>

            <div class="mb-3">
              <label class="form-label">Mật khẩu</label>
              <input type="password" class="form-control" />
            </div>

            <div class="mb-3">
              <label class="form-label">Vai trò</label>
              <select class="form-select">
                <option>Nhân viên</option>
                <option>Khách hàng</option>
              </select>
            </div>
          </div>

          <div class="modal-footer">
            <button class="btn btn-outline-secondary" @click="showAdd = false">Hủy bỏ</button>
            <button class="btn btn-outline-success">Thêm người dùng</button>
          </div>
        </div>
      </div>
    </div>

  </div>
</template>

<script setup>
import { ref, computed } from "vue";

const showAdd = ref(false);

// Bộ lọc
const search = ref("");
const roleFilter = ref("Tất cả vai trò");
const statusFilter = ref("Tất cả trạng thái");

const resetFilter = () => {
  search.value = "";
  roleFilter.value = "Tất cả vai trò";
  statusFilter.value = "Tất cả trạng thái";
};

const users = ref([
  {
    id: 1,
    name: "Admin An",
    email: "admin1@gmail.com",
    avatar: "/src/assets/img/avatar3.webp",
    role: "Quản trị viên",
    roleColor: "bg-danger",
    status: "Hoạt động",
    statusColor: "bg-success",
    join: "25/11/2023",
    lastActive: "13/11/2024",
  },
  {
    id: 2,
    name: "Bé Bi",
    email: "bi@gmail.com.com",
    avatar: "https://sf-static.upanhlaylink.com/img/image_20251115e705b89e8d6d345d776839daccbb790c.jpg",
    role: "Nhân viên",
    roleColor: "bg-warning",
    status: "Hoạt động",
    statusColor: "bg-success",
    join: "01/1/2024",
    lastActive: "21/6/2024",
  },
  {
    id: 3,
    name: "Anh Tèo",
    email: "anhteo@gmail.com",
    avatar: "https://sf-static.upanhlaylink.com/img/image_20251115b822b3c3fc8a7d423d77fefc6d414e95.jpg",
    role: "Khách hàng",
    roleColor: "bg-primary",
    status: "Không hoạt động",
    statusColor: "bg-danger",
    join: "22/3/2024",
    lastActive: "22/10/2024",
  },
  {
    id: 4,
    name: "Chị Hoa",
    email: "chihoa@gmail.com",
    avatar: "https://sf-static.upanhlaylink.com/img/image_20251115d82a67d8f5ad60c1d39ccf726ee37dec.jpg",
    role: "Khách hàng",
    roleColor: "bg-primary",
    status: "Hoạt động",
    statusColor: "bg-success",
    join: "21/3/2024",
    lastActive: "26/10/2024",
  },
  {
    id: 5,
    name: "Anh Ba",
    email: "anhba@gmail.com",
    avatar: "https://sf-static.upanhlaylink.com/img/image_20251115d13e2654cc8fce11e48108e41600657b.jpg",
    role: "Khách hàng",
    roleColor: "bg-primary",
    status: "Hoạt động",
    statusColor: "bg-success",
    join: "21/4/2024",
    lastActive: "30/09/2024",
  },
]);

const filteredUsers = computed(() => {
  return users.value.filter(u => {
    const matchSearch =
      u.name.toLowerCase().includes(search.value.toLowerCase()) ||
      u.email.toLowerCase().includes(search.value.toLowerCase());

    const matchRole =
      roleFilter.value === "Tất cả vai trò" || u.role === roleFilter.value;

    const matchStatus =
      statusFilter.value === "Tất cả trạng thái" || u.status === statusFilter.value;

    return matchSearch && matchRole && matchStatus;
  });
});
</script>