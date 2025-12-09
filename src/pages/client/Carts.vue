<template>
  <div class="container" style="padding-top: 10%">
    <div class="cart-header bg-white p-3 rounded shadow-sm mb-3 d-flex">
      <div class="col-5 fw-bold">Sản Phẩm</div>
      <div class="col-2 fw-bold">Đơn Giá</div>
      <div class="col-2 fw-bold">Số Lượng</div>
      <div class="col-2 fw-bold">Số Tiền</div>
      <div class="col-1 fw-bold">Thao Tác</div>
    </div>

    <div class="bg-white p-3 rounded shadow-sm mb-4">
      <div class="d-flex align-items-start mb-3 pb-3 border-bottom">
        <div class="d-flex">
          <input type="checkbox" class="form-check-input me-3 mt-2" />

          <img
            src="https://sf-static.upanhlaylink.com/img/image_20251116ada7ba5317fedb19020f3bcda4636a6d.jpg"
            class="rounded"
            style="width: 90px; height: 90px; object-fit: cover"
          />
        </div>

        <div class="flex-grow-1 ps-3">
          <div class="fw-bold">
            Thịt sấy khô cho cún lớn nhỏ Thịt sấy khô giàu protein, phù hợp với
            mọi giống chó.
          </div>

          <div class="text-muted small">Phân Loại Hàng: Thức ăn</div>
        </div>

        <div class="col-2 fw-bold text-danger">87.000 VND</div>

        <div class="col-2 d-flex align-items-center">
          <button class="btn btn-light border px-2">−</button>
          <input
            type="text"
            value="1"
            class="form-control text-center mx-1"
            style="width: 55px"
          />
          <button class="btn btn-light border px-2">+</button>
        </div>

        <div class="col-2 fw-bold text-danger">87.000 VND</div>

        <div class="col-1 text-center">
          <div class="text-danger" style="cursor: pointer">Xóa</div>
        </div>
      </div>
    </div>
  </div>
</template>

<style>
.cart-header {
  font-size: 15px;
}
.deal-box {
  background: #fff6f2;
  border: 1px solid #ffd3c1;
}
</style>
