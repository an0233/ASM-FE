<template>
  <div class="container py-4">
    <div class="d-flex justify-content-between align-items-center mb-3">
      <h3 class="fw-bold">Quản lý sản phẩm</h3>
      <button class="btn btn-success d-flex align-items-center">
        <i class="bi bi-plus-lg me-2"></i> Thêm sản phẩm
      </button>
    </div>

    <!-- Bộ lọc -->
    <div class="card p-3 mb-3">
      <div class="row g-3">
        <div class="col-md-4">
          <div class="input-group">
            <span class="input-group-text bg-white"><i class="bi bi-search"></i></span>
            <input type="text" class="form-control" placeholder="Tìm kiếm theo tên, mã sản phẩm..." />
          </div>
        </div>

        <div class="col-md-2">
          <select class="form-select">
            <option>Tất cả loại</option>
            <option>Phụ kiện</option>
            <option>Thức ăn</option>
            <option>Súp thưởng</option>
            <option>Sữa tắm</option>
          </select>
        </div>

        <div class="col-md-2">
          <select class="form-select">
            <option>Tất cả trạng thái</option>
            <option>Dưới 10</option>
            <option>Từ 10 đến 50</option>
            <option>Trên 50</option>
            <option>Hết hàng</option>
          </select>
        </div>

        <div class="col-md-2">
          <select class="form-select">
            <option>Tất cả giá</option>
            <option>Dưới 50k</option>
            <option>50k - 200k</option>
            <option>Trên 200k</option>
          </select>
        </div>

        <div class="col-md-2">
          <button class="btn btn-outline-secondary w-100">
            <i class="bi bi-arrow-clockwise"></i> Làm mới
          </button>
        </div>
      </div>
    </div>

    <!-- Danh sách sản phẩm -->
    <div class="card p-3">
      <h5 class="fw-bold mb-3">Danh sách sản phẩm ({{ products.length }})</h5>

      <table class="table table-hover align-middle">
        <thead>
          <tr>
            <th>
              <input
                type="checkbox"
                class="form-check-input"
                v-model="selectAll"
                @change="toggleSelectAll"
              />
            </th>
            <th>Sản phẩm</th>
            <th>Mã sản phẩm</th>
            <th>Loại</th>
            <th>Giá</th>
            <th>Kho</th>
            <th>Đã bán</th>
            <th>Tạo</th>
            <th>Hành động</th>
          </tr>
        </thead>

        <tbody>
          <tr v-for="p in products" :key="p.id">
            <td class="truncate">
              <input
                type="checkbox"
                class="form-check-input"
                v-model="selectedItems"
                :value="p.id"
              />
            </td>

            <td class="truncate">
              <div class="d-flex align-items-center gap-2">
                <img :src="p.img" width="55" height="55" class="rounded" />
                <div>
                  <div class="fw-bold">{{ p.name }}</div>
                  <div class="text-muted small">{{ p.desc }}</div>
                </div>
              </div>
            </td>

            <td class="text-danger truncate fw-bold">{{ p.code }}</td>
            <td><span :class="'badge truncate ' + p.categoryColor">{{ p.category }}</span></td>
            <td class="fw-bold truncate text-success">{{ p.price }}</td>
            <td class="truncate">{{ p.warehouse }}</td>
            <td class="truncate">{{ p.sold }}</td>
            <td class="truncate">{{ p.date }}</td>

            <td class="truncate">
              <button class="btn btn-sm btn-outline-primary me-1"><i class="bi bi-eye"></i></button>
            <button class="btn btn-sm btn-outline-warning me-1"><i class="bi bi-pencil"></i></button>
            <button class="btn btn-sm btn-outline-danger"> <i class="bi bi-trash"></i></button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue'
const products = ref([
  {
    id: 1,
    name: "Súp thưởng cho mèo 6 thanh/gói",
    desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Ipsum error ex vitae nulla quos,...",
    img: "https://sf-static.upanhlaylink.com/img/image_202511073cbcd9f9a9cfdd0e2e16b6a91edf72da.jpg",
    code: "FSP001",
    category: "Thức ăn",
    categoryColor: "bg-warning",
    price: "28.000",
    warehouse: "150",
    sold: "24",
    date: "10/11/2024",
  },
  {
    id: 2,
    name: "Snack thịt sấy khô cho mèo",
    desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Ipsum error ex vitae nulla quos,...",
    img: "https://sf-static.upanhlaylink.com/img/image_20251107feeecdc7dcd6c45764dc3d60bd34caf1.jpg",
    code: "FPS002",
    category: "Thức ăn",
    categoryColor: "bg-warning",
    price: "88000",
    warehouse: "75",
    sold: "43",
    date: "21/10/2024",
  },
  {
    id: 3,
    name: "Đồ chơi rèn luyện cho chó mèo",
    desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Ipsum error ex vitae nulla quos,...",
    img: "https://sf-static.upanhlaylink.com/img/image_20251107ec0cfb627fbb43e64e1425bc30d2e551.jpg",
    code: "TPS003",
    category: "Phụ kiện",
    categoryColor: "bg-primary",
    price: "45000",
    warehouse: "20",
    sold: "12",
    date: "01/11/2024",
  },
  {
    id: 4,
    name: "Súp thưởng cho mèo trưởng thành ME-O",
    desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Ipsum error ex vitae nulla quos,...",
    img: "https://sf-static.upanhlaylink.com/img/image_20251107e26e8d56548c448bc15d33c415169b07.jpg",
    code: "FPS004",
    category: "Súp thưởng",
    categoryColor: "bg-success",
    price: "68000",
    warehouse: "5",
    sold: "29",
    date: "04/11/2024",
  },
  {
    id: 5,
    name: "Thịt sấy khô cho cún lớn nhỏ",
    desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Ipsum error ex vitae nulla quos,...",
    img: "https://sf-static.upanhlaylink.com/img/image_20251107aa46e3c9014ba319961be63f9ca7d83e.jpg",
    code: "FPS005",
    category: "Thức ăn",
    categoryColor: "bg-warning",
    price: "80000",
    warehouse: "0",
    sold: "300",
    date: "05/12/2024",
  }
])

//select all
const selectAll = ref(false)
const selectedItems = ref([])

const toggleSelectAll = () => {
  if (selectAll.value) {
    selectedItems.value = products.value.map(p => p.id)
  } else {
    selectedItems.value = []
  }
}

watch(selectedItems, (val) => {
  selectAll.value = (val.length === products.value.length)
})
</script>

<style scoped>
.form-check-input {
  width: 20px;
  height: 20px;
  cursor: pointer;
}
.truncate {
  max-width: 350px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

</style>
