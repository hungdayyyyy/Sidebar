<template>
  <div id="app" class="p-4 bg-light min-vh-100">
    <h1 class="text-3xl font-weight-bold mb-4 text-dark">
      Menu Cây (Tree Menu) Vue 2
    </h1>

    <div class="d-flex" style="gap: 2rem">
      <!-- Cột 1: Hiển thị Menu Tree trực tiếp từ TreeMenu.vue -->
      <div class="flex-shrink-0">
        <TreeMenu
          :menu-data="menuInformationList"
          :selected-menu-information="selectedMenuInformation"
          @select-item="updateSelection"
        />
      </div>

      <!-- Cột 2: Hiển thị thông tin mục đang được chọn -->
      <div class="flex-grow-1 p-4 bg-white shadow rounded">
        <h2 class="h4 font-weight-semibold text-secondary mb-3">
          Thông tin mục đang chọn
        </h2>
        <div
          class="p-3 alert alert-info border-start border-4 border-info rounded"
        >
          <p class="font-weight-semibold">Tên mục:</p>
          <p class="font-monospace h5 bg-light p-1 rounded">
            {{ currentSelection.name || "Chưa chọn mục nào" }}
          </p>
          <p class="mt-2 font-weight-semibold">Screen ID:</p>
          <p class="text-sm text-muted">
            {{ currentSelection.screenId || "N/A" }}
          </p>
        </div>

        <div class="mt-4">
          <h3 class="h5 font-weight-semibold mb-2">
            Dữ liệu khởi tạo (Input Props)
          </h3>
          <pre class="bg-light p-3 rounded text-sm overflow-auto">{{
            initialDataDump
          }}</pre>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
// Import trực tiếp TreeMenu.vue
import TreeMenu from "./components/TreeMenu.vue";

// Khởi tạo dữ liệu mẫu
const menuData = [
  {
    name: "Quản Lý Hệ Thống",
    screenId: "SYSTEM_ROOT",
    Submenuinformationlist: [
      {
        name: "Cấu Hình Chung",
        screenId: "SYS_CONFIG",
        Submenuinformationlist: [],
      },
      {
        name: "Quản Lý Người Dùng",
        screenId: "SYS_USERS",
        Submenuinformationlist: [
          {
            name: "Danh sách Users",
            screenId: "USER_LIST",
            Submenuinformationlist: [],
          },
          {
            name: "Phân Quyền",
            screenId: "USER_ROLES",
            Submenuinformationlist: [],
          },
        ],
      },
      {
        name: "Nhật Ký Hoạt Động",
        screenId: "SYS_LOGS",
        Submenuinformationlist: [],
      },
    ],
  },
  {
    name: "Quản Lý Sản Phẩm",
    screenId: "PRODUCT_ROOT",
    Submenuinformationlist: [
      {
        name: "Danh Mục Sản Phẩm",
        screenId: "PROD_CATEGORY",
        Submenuinformationlist: [],
      },
      {
        name: "Danh Sách Hàng Hóa",
        screenId: "PROD_LIST",
        Submenuinformationlist: [],
      },
      {
        name: "Báo Cáo Tồn Kho",
        screenId: "PROD_REPORT",
        Submenuinformationlist: [],
      },
    ],
  },
  {
    name: "Báo Cáo & Thống Kê",
    screenId: "REPORT_ROOT",
    Submenuinformationlist: [],
  },
];

const initialSelectedItem = {
  name: "Danh Sách Hàng Hóa",
  screenId: "PROD_LIST",
  Submenuinformationlist: [],
};

export default {
  name: "App",
  components: {
    TreeMenu, // Đăng ký TreeMenu.vue
  },
  data() {
    return {
      menuInformationList: menuData,
      selectedMenuInformation: initialSelectedItem, // Prop cho TreeMenu
      currentSelection: initialSelectedItem, // State hiển thị
    };
  },
  computed: {
    initialDataDump() {
      return JSON.stringify(
        {
          menuInformationList: this.menuInformationList,
          selectedMenuInformation: this.selectedMenuInformation,
        },
        null,
        2
      );
    },
  },
  methods: {
    // Cập nhật trạng thái khi TreeMenu phát sự kiện
    updateSelection(item) {
      this.currentSelection = item;
      console.log("App.vue: Cập nhật mục được chọn:", item.name);
    },
  },
};
</script>

<style>
/* 1. Import Bootstrap CSS */
@import url("https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css");

/* 2. Import Custom Styles từ file CSS mới */
@import "./components/test.css"; /* Giữ nguyên styles.css */

/* Global styles for App.vue */
#app {
  font-family: Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  color: #212529;
}
</style>
