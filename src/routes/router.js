import { createWebHistory, createRouter } from "vue-router";
import HomeView from "../pages/client/Home.vue";
import AboutView from "../pages/client/About.vue";
import ProductView from "../pages/client/Product.vue";
import ContactView from "../pages/client/Contact.vue";
import DefaultLayout from "../pages/client/DefaultLayout.vue";
import Dashbroad from "../pages/admin/Dashbroad.vue";
import AdminLayout from "../pages/admin/AminLayout.vue";
import Login from "../pages/client/Login.vue";
import Users from "../pages/admin/Users.vue";
import Products from "../pages/admin/ProductMGMT.vue";
import Oder from "../pages/admin/OrderMGMT.vue";
import personnel from "../pages/admin/PersonnelMGMT.vue";
import Carts from "../pages/client/Carts.vue";
import Sell from "../pages/admin/Sell.vue"
const routes = [
  {
    path: "/",
    component: DefaultLayout,
    children: [
      { path: "", component: HomeView },
      { path: "about", component: AboutView },
      { path: "product", component: ProductView },
      { path: "contact", component: ContactView },
      { path: "cart", component: Carts },
    ],
  },

  {
    path: "/login",
    component: Login,
  },

  {
    path: "/admin",
    component: AdminLayout,
    children: [
      { path: "", component: Dashbroad },
      { path: "users", component: Users },
      { path: "products", component: Products },
      { path: "orders", component: Oder },
      { path: "personnel", component: personnel },
      { path: "sell", component: Sell },
    ],
  },
];

export const router = createRouter({
  history: createWebHistory(),
  routes,
});
