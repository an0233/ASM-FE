<template>
  <div class="container py-4">

    <div class="row">

      <div class="col-lg-6">

        <h4 class="fw-bold mb-3">Danh sách sản phẩm</h4>

        <input 
          type="text" 
          class="form-control mb-3" 
          placeholder="Tìm sản phẩm..." 
          v-model="keyword"
        />

        <div class="list-group">
          <div
            class="list-group-item d-flex justify-content-between align-items-center"
            v-for="product in searchProducts"
            :key="product.id"
          >
            <div>
              <div class="fw-bold">{{ product.name }}</div>
              <small class="text-muted">{{ product.price.toLocaleString() }} đ</small>
            </div>

            <button
              class="btn btn-success btn-sm"
              @click="addToBill(product)"
            >
              Thêm
            </button>
          </div>

          <div v-if="searchProducts.length === 0" class="list-group-item text-center text-muted">
            Không tìm thấy sản phẩm...
          </div>
        </div>

      </div>

      <div class="col-lg-6">

        <h4 class="fw-bold mb-3">Hóa đơn hiện tại</h4>

        <div v-if="bill.length === 0" class="alert alert-warning">
          Chưa có sản phẩm nào trong hóa đơn.
        </div>

        <table v-if="bill.length > 0" class="table table-bordered">
          <thead>
            <tr class="text-center">
              <th>Sản phẩm</th>
              <th>SL</th>
              <th>Đơn giá</th>
              <th>Thành tiền</th>
              <th></th>
            </tr>
          </thead>

          <tbody>
            <tr v-for="item in bill" :key="item.id">
              <td>{{ item.name }}</td>

              <td class="text-center">
                <button class="btn btn-sm btn-light" @click="minus(item)">−</button>
                <span class="mx-2">{{ item.qty }}</span>
                <button class="btn btn-sm btn-light" @click="plus(item)">+</button>
              </td>

              <td>{{ item.price.toLocaleString() }} đ</td>
              <td>{{ (item.price * item.qty).toLocaleString() }} đ</td>

              <td>
                <button class="btn btn-danger btn-sm" @click="removeItem(item.id)">Xóa</button>
              </td>
            </tr>
          </tbody>
        </table>

        <div class="mt-3 text-end" v-if="bill.length > 0">
          <h4 class="fw-bold">Tổng: {{ total.toLocaleString() }} đ</h4>
        </div>

        <div class="d-flex gap-2 mt-3" v-if="bill.length > 0">
          <button class="btn btn-secondary w-50" @click="resetBill">Hóa đơn mới</button>
          <button class="btn btn-primary w-50" @click="payBill">Thanh toán</button>
        </div>

      </div>

    </div>

  </div>
</template>

<script setup>
import { ref, computed } from "vue";

const products = ref([
  { id: 1, name: "Snack cho mèo", price: 20000 },
  { id: 2, name: "Súp thưởng Churu", price: 28000 },
  { id: 3, name: "Thịt sấy cún", price: 45000 },
  { id: 4, name: "Pate lon Smart Heart", price: 31000 },
  { id: 5, name: "Sữa tắm chó Dog", price: 134000 },
]);

// Hóa đơn
const bill = ref([]);

// tìm kiếm
const keyword = ref("");

// Lọc sản phẩm
const searchProducts = computed(() => {
  return products.value.filter(p =>
    p.name.toLowerCase().includes(keyword.value.toLowerCase())
  );
});

// Thêm vào hóa đơn
function addToBill(product) {
  const exist = bill.value.find(i => i.id === product.id);
  if (exist) exist.qty++;
  else bill.value.push({ ...product, qty: 1 });
}

function plus(item) {
  item.qty++;
}
function minus(item) {
  if (item.qty > 1) item.qty--;
}
function removeItem(id) {
  bill.value = bill.value.filter(i => i.id !== id);
}

const total = computed(() =>
  bill.value.reduce((sum, i) => sum + i.price * i.qty, 0)
);

function resetBill() {
  if (confirm("Tạo hóa đơn mới?")) bill.value = [];
}

function payBill() {
  alert("Thanh toán thành công!\nTổng tiền: " + total.value.toLocaleString() + " đ");
  bill.value = [];
}
</script>
