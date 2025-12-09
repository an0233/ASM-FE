<template>
  <div class="container py-4">

    <h2 class="fw-bold text-success mb-4">Pet Store Collection</h2>

    <div class="row g-4">

      <!-- lọc -->
      <div class="col-lg-3">

        <!-- Tìm -->
        <div class="p-3 bg-white shadow-sm rounded mb-3">
          <h6 class="fw-bold mb-3"><i class="bi bi-search"></i> Tìm kiếm</h6>
          <input v-model="searchText" type="text" class="form-control" placeholder="Tìm sản phẩm...">
        </div>

        <!-- Loại -->
        <div class="p-3 bg-white shadow-sm rounded mb-3">
          <h6 class="fw-bold mb-3">Loại</h6>

          <div class="form-check mb-2" v-for="c in categories" :key="c">
            <input class="form-check-input" type="checkbox" :value="c" v-model="selectedCategories">
            <label class="form-check-label">{{ c }}</label>
          </div>
        </div>

        <!-- giá -->
        <div class="p-3 bg-white shadow-sm rounded mb-3">
          <h6 class="fw-bold mb-3"> Giá từ</h6>

          <div class="d-flex gap-2">
            <input v-model.number="minPrice" type="number" class="form-control" placeholder="Thấp nhất">
            <input v-model.number="maxPrice" type="number" class="form-control" placeholder="Lớn nhất">
          </div>
        </div>

        <button class="btn btn-outline-secondary w-100" @click="clearFilters">Làm mới</button>

      </div>

      <!--Product-->
      <div class="col-lg-9">
        <div class="d-flex justify-content-end mb-3">
          <select v-model="sortBy" class="form-select w-auto">
            <option value="name">Xếp theo (A → Z)</option>
            <option value="price">Xếp giá theo (Thấp → Cao)</option>
          </select>
        </div>

        <div class="row g-4">
          <div
            class="col-md-6 col-lg-4"
            v-for="p in filteredProducts"
            :key="p.id"
          >
            <div class="card h-100 shadow-sm product-card">
              <div class="position-relative">
                <img :src="p.img" class="card-img-top" style="height: 290px; object-fit: cover">
                <span v-if="p.badge" class="badge position-absolute top-0 end-0 m-2 bg-danger">
                  {{ p.badge }}
                </span>
              </div>

              <div class="card-body d-flex flex-column">
                <small class="text-muted">{{ p.tag }}</small>

                <h5 class="fw-bold">{{ p.name }}</h5>

                <p class="text-muted small">{{ p.desc }}</p>

                <div class="text-warning mb-2">
                  ★★★★☆
                  <small class="text-muted">({{ p.reviews }})</small>
                </div>

                <h5 class="text-info mb-3">{{ p.price.toLocaleString() }} VND</h5>

                <button class="btn btn-outline-danger mt-auto">
                 Thêm vào giỏ hàng
                </button>

              </div>
            </div>
          </div>
        </div>

      </div>

    </div>

  </div>
</template>

<script setup>
import { ref, computed } from "vue";

const categories = [
  "Phụ kiện",
  "Thức ăn",
  "Súp thưởng",
  "Sữa tắm"
];

const searchText = ref("");
const selectedCategories = ref([]);
const minPrice = ref(null);
const maxPrice = ref(null);
const sortBy = ref("name");

const products = ref([
  {
    id: 1,
    name: "Giấy lót vệ sinh loại lớn",
    tag: "Phụ kiện",
    desc: "Giấy vệ sinh siêu thấm hút không hóa chất, ngăn ngừa vi khuẩn và bảo vệ sức khỏe thú cưng.",
    img: "https://sf-static.upanhlaylink.com/img/image_202511073cbcd9f9a9cfdd0e2e16b6a91edf72da.jpg",
    reviews: 232,
    price: 24000,
    badge: null
  },
  {
    id: 2,
    name: "Súp thưởng cho mèo 6 thanh/gói",
    tag: "Súp thưởng",
    desc: "Gói súp thưởng Churu nhiều vị – dành cho mèo mọi lứa tuổi.",
    img: "https://sf-static.upanhlaylink.com/img/image_20251107feeecdc7dcd6c45764dc3d60bd34caf1.jpg",
    reviews: 54,
    price: 48000,
    badge: null
  },
  {
    id: 3,
    name: "Sữa tắm cho cún DOG'",
    tag: "Sữa tắm",
    desc: "Sữa tắm cho cún lưu hương, vệ sinh toàn diện.",
    img: "https://sf-static.upanhlaylink.com/img/image_20251107ec0cfb627fbb43e64e1425bc30d2e551.jpg",
    reviews: 98,
    price: 134000,
    badge: null
  },
  {
    id: 4,
    name: "Snack thịt sấy khô cho mèo",
    tag: "Thức ăn",
    desc: "Snack thịt sấy khô giàu dinh dưỡng dành cho mèo.",
    img: "https://sf-static.upanhlaylink.com/img/image_20251107e26e8d56548c448bc15d33c415169b07.jpg",
    reviews: 24,
    price: 32000,
    badge: "New"
  },
  {
    id: 5,
    name: "Súp thưởng Churu nhiều vị cho mèo",
    tag: "Súp thưởng",
    desc: "Súp thưởng Churu nhiều hương vị – thơm ngon và bổ dưỡng.",
    img: "https://sf-static.upanhlaylink.com/img/image_20251107aa46e3c9014ba319961be63f9ca7d83e.jpg",
    reviews: 47,
    price: 28000,
    badge: null
  },
  {
    id: 6,
    name: "Đồ chơi rèn luyện cho chó mèo",
    tag: "Phụ kiện",
    desc: "Đồ chơi giải trí giúp thú cưng vận động và phát triển trí thông minh.",
    img: "https://sf-static.upanhlaylink.com/img/image_20251107bbc6e3b8c5276f6fdb42c1d9a417c9fb.jpg",
    reviews: 30,
    price: 45000,
    badge: "-17%"
  },
  {
    id: 7,
    name: "Súp thưởng cho mèo trưởng thành ME-O",
    tag: "Súp thưởng",
    desc: "Súp thưởng bổ sung dưỡng chất cho mèo trưởng thành.",
    img: "https://sf-static.upanhlaylink.com/img/image_202511075111aa33b73ad5137e61150d67d784c5.jpg",
    reviews: 167,
    price: 19000,
    badge: null
  },
  {
    id: 8,
    name: "Súp thưởng cho cún CREAMY",
    tag: "Súp thưởng",
    desc: "Súp thưởng dạng lỏng dành cho chó, mát lạnh và bổ dưỡng.",
    img: "https://sf-static.upanhlaylink.com/img/image_2025110773978ef842664069ed26a363a6a045d5.jpg",
    reviews: 27,
    price: 20000,
    badge: null
  },
  {
    id: 9,
    name: "Thịt sấy khô cho cún lớn nhỏ",
    tag: "Thức ăn",
    desc: "Thịt sấy khô giàu protein, phù hợp với mọi giống chó.",
    img: "https://sf-static.upanhlaylink.com/img/image_20251116ada7ba5317fedb19020f3bcda4636a6d.jpg",
    reviews: 167,
    price: 87000,
    badge: null
  }
]);

const filteredProducts = computed(() => {
  let list = [...products.value];

  if (searchText.value) {
    list = list.filter(p =>
      p.name.toLowerCase().includes(searchText.value.toLowerCase())
    );
  }

  if (selectedCategories.value.length > 0) {
    list = list.filter(p => selectedCategories.value.includes(p.tag));
  }

  if (minPrice.value !== null) list = list.filter(p => p.price >= minPrice.value);
  if (maxPrice.value !== null) list = list.filter(p => p.price <= maxPrice.value);

  if (sortBy.value === "name") {
    list.sort((a, b) => a.name.localeCompare(b.name));
  } else if (sortBy.value === "price") {
    list.sort((a, b) => a.price - b.price);
  }

  return list;
});

const clearFilters = () => {
  searchText.value = "";
  selectedCategories.value = [];
  minPrice.value = null;
  maxPrice.value = null;
  sortBy.value = "name";
};
</script>

<style>
.product-card:hover {
  transform: translateY(-4px);
  transition: 0.2s ease;
}
</style>
