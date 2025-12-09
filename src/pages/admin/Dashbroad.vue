<script setup>
import { ref, onMounted } from 'vue'
import Chart from 'chart.js/auto'

const fromDate = ref('')
const toDate = ref('')

let salesChart = null

const filterSales = () => {
  if (!fromDate.value || !toDate.value) {
    alert('Vui lòng chọn đầy đủ ngày bắt đầu và ngày kết thúc')
    return
  }

  // demo random số liệu hic hic
  const days = ['Thứ 2','Thứ 3','Thứ 4','Thứ 5','Thứ 6','Thứ 7','Chủ nhật']
  const filteredData = days.map(() => Math.floor(Math.random() * 20000000) + 5000000)

  salesChart.data.datasets[0].data = filteredData
  salesChart.update()
}

onMounted(() => {
  const salesCtx = document.getElementById('salesChart')
  salesChart = new Chart(salesCtx, {
    type: 'line',
    data: {
      labels: ['Thứ 2','Thứ 3','Thứ 4','Thứ 5','Thứ 6','Thứ 7','Chủ nhật'],
      datasets: [
        {
          label: 'Doanh thu (VNĐ)',
          data: [10500000, 15000000, 12000000, 18000000, 20000000, 17000000, 21000000],
          borderColor: 'rgba(54, 162, 235, 1)',
          backgroundColor: 'rgba(54, 162, 235, 0.2)',
          borderWidth: 3,
          fill: true,
          tension: 0.3
        }
      ]
    },
    options: {
      responsive: true,
      plugins: { legend: { display: true, labels: { font: { size: 14 } } } },
      scales: {
        y: {
          beginAtZero: true,
          ticks: {
            callback: function(value) {
              return value.toLocaleString('vi-VN') + '₫'
            }
          }
        }
      }
    }
  })

  //Biểu đồ đơn hàng
  const ordersCtx = document.getElementById('ordersChart')
  new Chart(ordersCtx, {
    type: 'bar',
    data: {
      labels: ['Thứ 2','Thứ 3','Thứ 4','Thứ 5','Thứ 6','Thứ 7'],
      datasets: [
        {
          label: 'Đơn hàng tháng 7',
          data: [15, 25, 10, 30, 20, 12],
          backgroundColor: 'rgba(255, 99, 132, 0.6)',
          borderColor: 'rgba(255, 99, 132, 1)',
          borderWidth: 1
        },
        {
          label: 'Đơn hàng tháng 8',
          data: [18, 22, 15, 35, 28, 20],
          backgroundColor: 'rgba(75, 192, 192, 0.6)',
          borderColor: 'rgba(75, 192, 192, 1)',
          borderWidth: 1
        }
      ]
    },
    options: {
      responsive: true,
      plugins: { legend: { position: 'top', labels: { font: { size: 14 } } } },
      scales: { y: { beginAtZero: true, title: { display: true, text: 'Số đơn hàng' } } }
    }
  })
})
</script>

<template>
  <div class="container py-4">
    <!-- Doanh thu -->
    <div class="card bg-white bg-opacity-25 mb-4 border-1 p-4">
      <div class="d-flex justify-content-between align-items-start">
        <div>
          <h4>Doanh thu</h4>
          <h2 class="fw-bold">10.567.000 VND</h2>
          <p class="text-success">Hôm qua ↑10,57%</p>
        </div>

        <!-- lọc theo thời gian -->
        <div class="d-flex align-items-center gap-3">
          <label for="fromDate" class="fw-bold mb-0">Từ:</label>
          <input type="date" id="fromDate" class="form-control" v-model="fromDate" />

          <label for="toDate" class="fw-bold mb-0">Đến:</label>
          <input type="date" id="toDate" class="form-control" v-model="toDate" />

          <button class="btn btn-primary" @click="filterSales">Tìm</button>
        </div>
      </div>
      <div class="mt-4">
        <canvas id="salesChart"></canvas>
      </div>
    </div>

    <!-- thống kê -->
    <div class="row g-3 mb-4">
      <div class="col-md-6">
        <div class="card p-3">
          <h5>Khách hàng</h5>
          <h2>2300</h2>
          <small>Từ đầu năm</small>
          <p class="text-success mt-2">↑2,2% so với tháng trước</p>
        </div>
      </div>

      <div class="col-md-6">
        <div class="card p-3">
          <h5>Doanh thu</h5>
          <h2>43.594.000 VND</h2>
          <small>Cả năm</small>
          <p class="text-success mt-2">↑11% so với tháng trước</p>
        </div>
      </div>
    </div>

    <!-- biểu đồ đơn hàng -->
    <div class="row g-3">
      <div class="col-md-8">
        <div class="card p-3">
          <div class="d-flex justify-content-between align-items-center">
            <h5>Lượt mua</h5>
            <button class="btn btn-info text-white">Xem tất cả</button>
          </div>

          <table class="table mt-3">
            <thead>
              <tr>
                <th>TÊN SẢN PHẨM</th>
                <th>LƯỢT MUA</th>
                <th>TỔNG GIÁ</th>
                <th>KHO</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Smartheart Cream Dog Treats 4x15g</td>
                <td>4.525</td>
                <td>255.000 VND</td>
                <td class="text-success">300</td>
              </tr>
              <tr>
                <td>Combo of 100 Me-o regular soup bars for cats</td>
                <td>2.987</td>
                <td>139.000 VND</td>
                <td class="text-success">234</td>
              </tr>
              <tr>
                <td>Smart training ball sized toy for dogs</td>
                <td>2.844</td>
                <td>124.000 VND</td>
                <td class="text-success">256</td>
              </tr>
              <tr>
                <td>DOGGYMAN nutritious pate for dogs 70g pack</td>
                <td>1.220</td>
                <td>55.000 VND</td>
                <td class="text-success">312</td>
              </tr>
              <tr>
                <td>Honey Care Deluxe Jasmine Pet Litter Pad</td>
                <td>505</td>
                <td>3.000 VND</td>
                <td class="text-success">129</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div class="col-md-4">
        <div class="card p-3">
          <h5>Tổng đơn hàng</h5>
          <h2>452</h2>
          <p class="text-success">↑18,2%</p>
          <canvas id="ordersChart"></canvas>
        </div>
      </div>
    </div>
  </div>
</template>
