<template>
  <div class="container py-4">

    <div class="d-flex justify-content-between align-items-center mb-3">
      <h3 class="fw-bold">Quản lý nhân viên</h3>
      <button class="btn btn-success d-flex align-items-center" @click="chotThang">
        <i class="bi bi-calendar-check me-2"></i> Chốt tháng
      </button>
    </div>

    <!-- tháng hiện tại -->
    <div class="card p-3 mb-4">
      <h5 class="fw-bold mb-3">Danh sách nhân viên - Tháng {{ currentMonth }}/{{ currentYear }}</h5>

      <table class="table table-hover align-middle">
        <thead>
          <tr>
            <th>Email</th>
            <th>Tên</th>
            <th>Số điện thoại</th>
            <th>Tổng giờ làm</th>
            <th>Lương</th>
            <th>Tháng</th>
            <th>Hành động</th>
          </tr>
        </thead>

        <tbody>
          <tr v-for="(e, index) in employees" :key="index">
            <td>{{ e.email }}</td>
            <td>{{ e.name }}</td>
            <td>{{ e.phone }}</td>

            <td>
              <input type="number" class="form-control w-75" v-model="e.hours" />
            </td>

            <td class="fw-bold text-success">
              {{ formatCurrency(e.hours * payRate) }}
            </td>

            <td class="fw-bold">{{ currentMonth }}/{{ currentYear }}</td>

            <td>
              <button class="btn btn-sm btn-outline-warning me-2">
                <i class="bi bi-pencil"></i>
              </button>
              <button class="btn btn-sm btn-outline-danger">
                <i class="bi bi-trash"></i>
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>


    <div class="card p-3">
      <div class="d-flex justify-content-between mb-2">
        <h5 class="fw-bold">Lịch sử chốt tháng</h5>

        <input 
          type="text" 
          class="form-control w-25" 
          placeholder="Tìm theo tháng" 
          v-model="searchHistory"
        >
      </div>

      <div v-if="paginatedHistory.length === 0" class="text-muted">
        Chưa có tháng chốt
      </div>

      <div v-for="(month, index) in paginatedHistory" :key="index" class="mb-4 border rounded p-3 bg-light">
        <h6 class="fw-bold mb-3">Tháng {{ month.month }}</h6>

        <table class="table table-sm table-bordered">
          <thead>
            <tr>
              <th>Email</th>
              <th>Tên</th>
              <th>SĐT</th>
              <th>Tổng giờ</th>
              <th>Lương</th>
            </tr>
          </thead>

          <tbody>
            <tr v-for="(e, i) in month.data" :key="i">
              <td>{{ e.email }}</td>
              <td>{{ e.name }}</td>
              <td>{{ e.phone }}</td>
              <td>{{ e.hours }}</td>
              <td class="text-success fw-bold">{{ formatCurrency(e.hours * payRate) }}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="d-flex justify-content-between align-items-center mt-3" 
           v-if="filteredHistory.length > pageSize">
        <button class="btn btn-outline-secondary" @click="prevPage" :disabled="currentPage === 1">
          Trang trước
        </button>
        <span>Trang {{ currentPage }} / {{ totalPages }}</span>
        <button class="btn btn-outline-secondary" @click="nextPage" :disabled="currentPage === totalPages">
          Trang sau
        </button>
      </div>

    </div>
  </div>
</template>

<script setup>
import { ref, computed } from "vue";

const payRate = 30000; // 30k/giờ

// Tháng hiện tại
const today = new Date();
const currentMonth = ref(today.getMonth() + 1);
const currentYear = ref(today.getFullYear());

const employees = ref([
  { email: "anhtao@gmail.com", name: "Anh Tèo", phone: "0901234567", hours: 10 },
  { email: "anhba@gmail.com", name: "Anh Ba", phone: "0902345678", hours: 12 },
  { email: "chihoa@gmail.com", name: "Chị Hoa", phone: "0903456789", hours: 8 },
]);

// Lịch sử tháng
const history = ref([]);

// Tìm kiếm + phân trang
const searchHistory = ref("");
const currentPage = ref(1);
const pageSize = 1;

// Format tiền
const formatCurrency = num => num.toLocaleString("vi-VN") + " đ";

// --- tìm lịch sữ---
const filteredHistory = computed(() => {
  if (!searchHistory.value.trim()) return history.value;

  return history.value.filter(h =>
    h.month.toLowerCase().includes(searchHistory.value.toLowerCase())
  );
});

// số trang
const totalPages = computed(() =>
  Math.ceil(filteredHistory.value.length / pageSize)
);

// lấy dữ liệu theo tran
const paginatedHistory = computed(() => {
  const start = (currentPage.value - 1) * pageSize;
  return filteredHistory.value.slice(start, start + pageSize);
});

// chuyển trang
const prevPage = () => {
  if (currentPage.value > 1) currentPage.value--;
};
const nextPage = () => {
  if (currentPage.value < totalPages.value) currentPage.value++;
};

// chốt tháng
const chotThang = () => {
  if (!confirm("Bạn có chắc muốn chốt tháng?")) return;

  // thêm vào lịch sử
  history.value.push({
    month: `${currentMonth.value}/${currentYear.value}`,
    data: JSON.parse(JSON.stringify(employees.value)),
  });

  // reset giờ làm
  employees.value.forEach(e => (e.hours = 0));

  // tăng tháng
  if (currentMonth.value === 12) {
    currentMonth.value = 1;
    currentYear.value++;
  } else {
    currentMonth.value++;
  }

  //  về trang 1 khi chốt tháng
  currentPage.value = 1;
};
</script>

<style scoped>
th, td { vertical-align: middle; }
.table input { padding: 3px; }
</style>
