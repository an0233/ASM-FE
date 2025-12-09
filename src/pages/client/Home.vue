<script setup>
import Banner from "../../components/Banner.vue"
import { ref } from "vue" 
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
]);
</script>
<template>
  <Banner />

  <div class="container py-5">
    <h2 class="mb-4 fw-bold text-center">
      <i class="fa-solid fa-paw"></i> SẢN PHẨM HOT <i class="fa-solid fa-paw"></i>
    </h2>

    <div class="row g-4">
      <div v-for="item in products" :key="item.id" class="col-md-6 col-lg-3">
        <div class="product-card h-100">

          <img :src="item.img" class="w-100" style="height: 230px; object-fit: cover;" />

          <div class="card-body">
            <h5 class="card-title">{{ item.name }}</h5>
            <p class="card-text text-secondary">
              {{ item.desc}}
            </p>
            <div class="card-text text-warning mb-1">
                  ★★★★☆
                  <small class="text-muted">({{ item.reviews }})</small>
                </div>
            <p class="card-text text-info fw-bold fs-4">
              {{ item.price.toLocaleString() }} đ
            </p>
            <button type="button" class="btn btn-outline-danger w-100 rounded-0">
              View
            </button>
          </div>

        </div>
      </div>
    </div>
  </div>
  <div class="service-section text-center py-5 pt-5">
    <div class="mb-3">
      <img
        src="/src/assets/img/service-image.png"
        width="70"
        class="opacity-75"
      />
    </div>
    <h3 class="fw-bold mb-5" style="color: #d86443">
      Thú cưng là bạn hãy luôn dành những thứ tốt nhất cho người bạn của bạn
    </h3>

    <div class="container">
      <div class="row g-4">
        <div class="col-6 col-md-3">
          <div class="service-box">
            <img src="/src/assets/img/service-icon-1.png" alt="" />
            <h6 class="fw-bold mt-2">Giao hàng miễn phí trong ngày</h6>
            <p class="small text-muted">
              Đặt hàng trước 2 giờ chiều, giao nhanh nội thành.
            </p>
          </div>
        </div>

        <div class="col-6 col-md-3">
          <div class="service-box">
            <img src="/src/assets/img/service-icon-2.png" alt="" />
            <h6 class="fw-bold mt-2">Trả hàng trong vòng 30 ngày</h6>
            <p class="small text-muted">
              Đổi trả nhanh chóng nếu sản phẩm không như mô tả.
            </p>
          </div>
        </div>

        <div class="col-6 col-md-3">
          <div class="service-box">
            <img src="/src/assets/img/service-icon-3.png" alt="" />
            <h6 class="fw-bold mt-2">Thanh toán bảo mật</h6>
            <p class="small text-muted">
              Mua sắm an toàn với phương thức thanh toán được bảo vệ.
            </p>
          </div>
        </div>

        <div class="col-6 col-md-3">
          <div class="service-box">
            <img src="/src/assets/img/service-icon-4.png" alt="" />
            <h6 class="fw-bold mt-2">Hỗ trợ 24/7</h6>
            <p class="small text-muted">
              Tư vấn tận tâm bất kỳ khi nào bạn cần.
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
