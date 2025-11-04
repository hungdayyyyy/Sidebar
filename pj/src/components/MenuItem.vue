<template>
  <div :class="['menu-item', 'level-' + level]">
    <!-- Item Cha/Con Text và Icon -->
    <div :class="linkClass" :style="paddingStyle" @click="handleClick">
      <!-- Component Icon (chỉ hiển thị nếu có con) --><HierarchyIcon
        v-if="hasChildren"
        :is-expanded="isExpanded"
      />

      <!-- Span giữ chỗ nếu không có con nhưng cần căn lề --><span
        v-else
        style="width: 1rem; height: 1rem"
        class="me-2"
      ></span>

      <!-- Display Text --><span class="flex-grow-1">{{ item.name }}</span>
    </div>

    <!-- Cấp con (Dropdown) với animation --><transition
      name="expand"
      @enter="expandEnter"
      @after-enter="expandAfterEnter"
      @before-leave="expandBeforeLeave"
      @leave="expandLeave"
    >
      <div v-if="isExpanded && hasChildren" class="vsm--dropdown">
        <div class="vsm--list">
          <!-- Render menu con đệ quy: GỌI CHÍNH NÓ --><MenuItem
            v-for="(subItem, index) in item.Submenuinformationlist"
            :key="index"
            :item="subItem"
            :level="level + 1"
            :is-selected="subItem.screenId === emitSelection.selectedScreenId"
            :emit-selection="emitSelection"
            :set-initial-expansion="setInitialExpansion"
            ref="subItems"
          />
        </div>
      </div>
    </transition>
  </div>
</template>

<script>
import HierarchyIcon from "./HierarchyIcon.vue";

export default {
  name: "MenuItem",
  components: {
    HierarchyIcon,
    // Để component tự gọi chính nó trong đệ quy, cần đăng ký tên chính xác
    // Hoặc nếu không muốn đăng ký trực tiếp, Vue sẽ tìm global hoặc qua webpack
    // Đối với SFC, chỉ cần dùng tên MenuItem trực tiếp trong template là đủ.
  },
  props: {
    item: { type: Object, required: true },
    level: { type: Number, default: 1 },
    isSelected: { type: Boolean, default: false },
    emitSelection: { type: Object, required: true },
    setInitialExpansion: { type: Function, required: true },
  },
  data() {
    return {
      isExpanded: false,
    };
  },
  computed: {
    hasChildren() {
      return (
        this.item.Submenuinformationlist &&
        this.item.Submenuinformationlist.length > 0
      );
    },
    linkClass() {
      let classes = [
        "menu-item-link",
        "p-2",
        "d-flex",
        "align-items-center",
        "cursor-pointer",
        "rounded",
        "text-nowrap",
      ];
      if (this.isSelected) {
        classes.push(
          "bg-primary",
          "text-white",
          "shadow-sm",
          "font-weight-bold",
          "hover-bg-primary-dark"
        );
      } else {
        classes.push("text-dark", "hover-bg-light");
      }
      return classes;
    },
    paddingStyle() {
      const padding = this.level * 0.75;
      return { paddingLeft: `${padding}rem` };
    },
  },
  watch: {
    isSelected(newVal) {
      if (newVal && this.level > 1) {
        this.setInitialExpansion(this.item);
      }
    },
  },
  created() {
    if (this.isSelected && this.level > 1) {
      this.setInitialExpansion(this.item);
    }
  },
  methods: {
    handleClick() {
      if (!this.hasChildren) {
        this.emitSelection.fn(this.item);
        return;
      }
      if (this.isExpanded) {
        this.isExpanded = false;
      } else {
        this.isExpanded = true;
        this.emitSelection.fn(this.item);
      }
    },
    expandParent() {
      this.isExpanded = true;
    },
    expandEnter(el) {
      el.style.maxHeight = el.scrollHeight + "px";
    },
    expandAfterEnter(el) {
      el.style.maxHeight = "none";
    },
    expandBeforeLeave(el) {
      el.style.maxHeight = el.scrollHeight + "px";
    },
    expandLeave(el) {
      el.style.maxHeight = "0";
    },
  },
};
</script>

<style scoped>
/* Custom Menu Item Hover for non-selected items */
.hover-bg-light:hover {
  background-color: #f8f9fa !important; /* light */
}

/* Custom Menu Item Hover for selected items (optional dark mode effect) */
.hover-bg-primary-dark:hover {
  background-color: #0056b3 !important; /* dark blue */
}

.cursor-pointer {
  cursor: pointer;
}

/* TRANSITION STYLING (Animation mở/đóng) */
.expand-enter-active,
.expand-leave-active {
  transition: all 0.3s ease-in-out;
  overflow: hidden;
  max-height: 500px; /* Giá trị lớn để đảm bảo animation chạy */
}
.expand-enter,
.expand-leave-to {
  max-height: 0;
  opacity: 0;
  transform: translateY(-10px);
}
</style>
