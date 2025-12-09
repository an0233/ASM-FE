<template>
  <footer class="footer mt-5 text-white">

    <!-- Wave background -->
    <div class="wave-bg"></div>

    <div class="container py-5 position-relative">
      <div class="row text-start">

        <!-- Cột 1 -->
        <div class="col-md-3 mb-3">
          <h5 class="fw-bold fs-3">SHIBA PET SHOP</h5>
          <p><strong><i class="fa-solid fa-location-dot"></i> Địa chỉ:</strong> 3-5-7 Đường Mai Anh Đào, Phường 8, Đà Lạt, Lâm Đồng, Việt Nam</p>
          <p><strong><i class="fa-solid fa-circle-info"></i> Mã số thuế:</strong> 01110011</p>
          <p><strong><i class="fa-solid fa-phone"></i> Số điện thoại 24/7:</strong> 032 805 9731</p>
        </div>

        <!-- Cột 2 -->
        <div class="col-md-3 mb-3">
          <h5 class="fw-bold">Chính sách hỗ trợ</h5>
          <ul class="list-unstyled">
            <li><a class="text-decoration-none text-light" href="#">Chính sách mua & hoàn trả</a></li>
            <li><a class="text-decoration-none text-light" href="#">Chính sách nhận hàng</a></li>
            <li><a class="text-decoration-none text-light" href="#">Chính sách bảo mật</a></li>
            <li><a class="text-decoration-none text-light" href="#">Câu hỏi thường gặp</a></li>
          </ul>
        </div>

        <!-- Cột 3 -->
        <div class="col-md-3 mb-3">
          <h5 class="fw-bold">Số điện thoại hỗ trợ</h5>
          <p><strong>Hotline:</strong> 086 963 0089</p>
        </div>

        <!-- Cột 4 -->
        <div class="col-md-3 mb-3">
          <h5 class="fw-bold">Mạng xã hội</h5>
          <div class="d-flex align-items-center gap-2">
            <a href="#"><i class="fa-brands fa-facebook fa-2xl" style="color: #0091ff;"></i></a>
            <a href="#"><i class="fa-brands fa-square-instagram fa-2xl" style="color: #ff527d;"></i></a>
            <a href="#"><i class="fa-solid fa-bag-shopping fa-2xl" style="color: #ff8800;"></i></a>
            <a href="#"><i class="fa-brands fa-tiktok fa-2xl text-light"></i></a>
          </div>
        </div>

      </div>
    </div>

    <!-- Bottom -->
    <div class="footer-bottom text-center py-3">
      <small>© 2025 SHIBA pet shop. All rights reserved.</small>
    </div>
  </footer>
</template>
<style scoped>
  .footer {
  position: relative;
  background: #292A2E;
  overflow: hidden;
}

.wave-bg {
  background-image: url("https://sf-static.upanhlaylink.com/img/image_202511169011d3f9ec10c8f6add530fb31048d48.jpg");
  background-size: cover;
  background-repeat: no-repeat;
  background-position: top;
  width: 100%;
  height: 180px;
}

.footer .container {
  z-index: 10;
  position: relative;
}

.footer-bottom {
  background: #00000013;
  color: #eee;
}

</style>