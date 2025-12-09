<template>
  <div class="container py-4">
    <div class="d-flex justify-content-between align-items-center mb-3">
      <h3 class="fw-bold">Quản lý đơn hàng</h3>
      <button class="btn btn-success d-flex align-items-center">
        <i class="bi bi-cart-plus me-2"></i> Tạo đơn hàng
      </button>
    </div>

    <!-- Bộ lọc -->
    <div class="card p-3 mb-3">
      <div class="row g-2">
        <div class="col-md-4">
          <div class="input-group">
            <span class="input-group-text bg-white"><i class="bi bi-search"></i></span>
            <input type="text" class="form-control" placeholder="Tìm kiếm theo ID đơn hàng, khách hàng" />
          </div>
        </div>

        <div class="col-md-2">
          <select class="form-select">
            <option>Tất cả trạng thái</option>
            <option>Chuẩn bị</option>
            <option>Sẵn sàng</option>
            <option>Hoàn thành</option>
            <option>Chưa giải quyết</option>
          </select>
        </div>

        <div class="col-md-2">
          <select class="form-select">
            <option>Tất cả các khoản thanh toán</option>
            <option>Trả</option>
            <option>Chưa trả</option>
          </select>
        </div>

        <div class="col-md-2">
          <select class="form-select">
            <option>Tất cả các ngày</option>
            <option>Hôm nay</option>
            <option>Tuần này</option>
            <option>Tháng này</option>
          </select>
        </div>

        <div class="col-md-2 d-flex justify-content-center">
          <button class="btn btn-outline-secondary w-50"><i class="bi bi-arrow-clockwise"></i> Cài lại</button>
        </div>
      </div>
    </div>

    <!-- Summary Cards -->
    <div class="row mb-4 text-center">
      <div class="col-md-3">
        <div class="p-4 border rounded bg-white">
          <i class="bi bi-cart fs-2 text-success"></i>
          <h3 class="fw-bold text-success">3</h3>
          <p class="text-muted">Tổng số đơn hàng</p>
        </div>
      </div>
      <div class="col-md-3">
        <div class="p-4 border rounded bg-white">
          <i class="bi bi-clock fs-2 text-warning"></i>
          <h3 class="fw-bold text-warning">2</h3>
          <p class="text-muted">Đơn hàng đang chờ xử lý</p>
        </div>
      </div>
      <div class="col-md-3">
        <div class="p-4 border rounded bg-white">
          <i class="bi bi-check2-circle fs-2 text-success"></i>
          <h3 class="fw-bold text-success">1</h3>
          <p class="text-muted">Đơn hàng đã hoàn thành</p>
        </div>
      </div>
      <div class="col-md-3">
        <div class="p-4 border rounded bg-white">
          <i class="bi bi-cash fs-2 text-info"></i>
          <h3 class="fw-bold text-info">255.000 VND</h3>
          <p class="text-muted">Doanh thu hôm nay</p>
        </div>
      </div>
    </div>

    <!-- Danh sách đơn hàng -->
    <div class="card p-3">
      <h5 class="fw-bold mb-3">Danh sách đơn hàng (5)</h5>

      <table class="table table-hover align-middle">
        <thead>
          <tr>
            <th>#</th>
            <th>Mã đơn hàng</th>
            <th>Khách hàng</th>
            <th>Tổng cộng</th>
            <th>Trạng thái</th>
            <th>Nơi mua</th>
            <th>Ngày</th>
            <th>Hành động</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><input type="checkbox" class="form-check-input" /></td>
            <td class="text-success fw-bold">#OD001</td>
            <td>
              <div class="d-flex align-items-center gap-2">
                <img src="https://sf-static.upanhlaylink.com/img/image_20251115b822b3c3fc8a7d423d77fefc6d414e95.jpg" class="rounded-circle avatar-sm" />
                <div>
                  <div class="fw-bold">Anh Tèo</div>
                  <div class="text-muted small">anhteo@gmail.com</div>
                </div>
              </div>
            </td>
            <td class="fw-bold text-success">104.000</td>
            <td><span class="badge bg-primary">Chuẩn bị</span></td>
            <td><span class="badge bg-info">Online</span></td>
            <td>01/11/2025 19:00 PM</td>
            <td>
              <button class="btn btn-sm btn-outline-primary me-1"><i class="bi bi-eye"></i></button>
              <button class="btn btn-sm btn-outline-warning me-1"><i class="bi bi-pencil"></i></button>
              <button class="btn btn-sm btn-outline-secondary"><i class="bi bi-three-dots"></i></button>
            </td>
          </tr>

          <tr>
            <td><input type="checkbox" class="form-check-input" /></td>
            <td class="text-success fw-bold">#ORD002</td>
            <td>
              <div class="d-flex align-items-center gap-2">
                <img src="https://sf-static.upanhlaylink.com/img/image_20251115d13e2654cc8fce11e48108e41600657b.jpg" class="rounded-circle avatar-sm" />
                <div>
                  <div class="fw-bold">Anh Ba</div>
                  <div class="text-muted small">anhba@gmail.com</div>
                </div>
              </div>
            </td>
            
            <td class="fw-bold text-success">85.000</td>
            <td><span class="badge bg-warning">Đang vận chuyển</span></td>
            <td><span class="badge bg-info">Online</span></td>
            <td>11/11/2024 11:30 AM</td>
            <td>
              <button class="btn btn-sm btn-outline-primary me-1"><i class="bi bi-eye"></i></button>
              <button class="btn btn-sm btn-outline-warning me-1"><i class="bi bi-pencil"></i></button>
              <button class="btn btn-sm btn-outline-secondary"><i class="bi bi-three-dots"></i></button>
            </td>
          </tr>

          <tr>
            <td><input type="checkbox" class="form-check-input" /></td>
            <td class="text-success fw-bold">#OD003</td>
            <td>
              <div class="d-flex align-items-center gap-2">
                <img src="https://sf-static.upanhlaylink.com/img/image_20251115d82a67d8f5ad60c1d39ccf726ee37dec.jpg" class="rounded-circle avatar-sm" />
                <div>
                  <div class="fw-bold">Chị Hoa</div>
                  <div class="text-muted small">chihoa@gmail.com</div>
                </div>
              </div>
            </td>
            <td class="fw-bold text-success">66.000</td>
            <td><span class="badge bg-success">Đã giao</span></td>
            <td><span class="badge bg-secondary">Tại shop</span></td>
            <td>13/11/2024 08:45 AM</td>
            <td>
              <button class="btn btn-sm btn-outline-primary me-1"><i class="bi bi-eye"></i></button>
              <button class="btn btn-sm btn-outline-warning me-1"><i class="bi bi-pencil"></i></button>
              <button class="btn btn-sm btn-outline-secondary"><i class="bi bi-three-dots"></i></button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup>

</script>

<style scoped>
.badge { font-size: 0.8rem; padding: 6px 10px; }
.avatar-sm {
  width: 40px;
  height: 40px;
  object-fit: cover;
}

</style>
