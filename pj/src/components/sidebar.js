// HierarchyIcon Component - Hiển thị icon mở/đóng
const HierarchyIcon = {
  name: "HierarchyIcon",
  props: {
    isExpanded: {
      type: Boolean,
      required: true,
    },
  },
  template: `
        <span class="d-inline-flex justify-content-center align-items-center me-2" style="width: 1rem; height: 1rem;">
            <span v-if="isExpanded">
                <!-- Icon ⬇ (Open) -->
                <svg class="icon-transition" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
                </svg>
            </span>
            <span v-else>
                <!-- Icon > (Closed) -->
                <svg class="icon-transition rotate-90" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path>
                </svg>
            </span>
        </span>
    `,
};

// MenuItem Component - Item Cha/Con với logic xử lý Click (Component đệ quy)
const MenuItem = {
  name: "MenuItem",
  components: {
    HierarchyIcon,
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
      // Chuyển đổi sang Bootstrap classes
      let classes = [
        "menu-item-link",
        "p-2", // Padding
        "d-flex", // flex
        "align-items-center", // items-center
        "cursor-pointer",
        "rounded", // rounded-lg
        "text-nowrap", // whitespace-nowrap
      ];

      if (this.isSelected) {
        // background-color, text-color, shadow, font-weight
        classes.push(
          "bg-primary",
          "text-white",
          "shadow-sm",
          "font-weight-bold"
        );
        classes.push("hover-bg-primary-dark"); // Custom hover class
      } else {
        // text-color, hover-bg
        classes.push("text-dark", "hover-bg-light"); // Custom hover class
      }

      return classes;
    },
    paddingStyle() {
      // Padding dựa trên cấp độ (level)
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
    // Initialization: mở cấp cha nếu item con được chọn từ đầu
    if (this.isSelected && this.level > 1) {
      this.setInitialExpansion(this.item);
    }
  },
  methods: {
    // Logic xử lý Click trên menu item
    handleClick() {
      // 1. Kiểm tra xem có menu con không
      if (!this.hasChildren) {
        // 1.1 Nếu không có con, phát sự kiện chọn và kết thúc
        this.emitSelection.fn(this.item);
        return;
      }

      // Nếu có con:
      if (this.isExpanded) {
        // 3.1 & 4. Nếu đang mở, đóng lại
        this.isExpanded = false;
      } else {
        // 3.2 & 5. Nếu đang đóng, mở ra và phát sự kiện chọn
        this.isExpanded = true;
        this.emitSelection.fn(this.item);
      }
    },

    expandParent() {
      this.isExpanded = true;
    },

    // Transition hooks cho animation mở/đóng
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
  template: `
        <div :class="['menu-item', 'level-' + level]">
            <!-- Item Cha/Con Text và Icon -->
            <div 
                :class="linkClass"
                :style="paddingStyle"
                @click="handleClick"
            >
                <!-- Component Icon (chỉ hiển thị nếu có con) -->
                <hierarchy-icon 
                    v-if="hasChildren" 
                    :is-expanded="isExpanded" 
                />
                
                <!-- Span giữ chỗ nếu không có con nhưng cần căn lề -->
                <span v-else style="width: 1rem; height: 1rem;" class="me-2"></span>

                <!-- Display Text -->
                <span class="flex-grow-1">{{ item.name }}</span>
            </div>

            <!-- Cấp con (Dropdown) với animation -->
            <transition
                name="expand"
                @enter="expandEnter"
                @after-enter="expandAfterEnter"
                @before-leave="expandBeforeLeave"
                @leave="expandLeave"
            >
                <div v-if="isExpanded && hasChildren" class="vsm--dropdown">
                    <div class="vsm--list">
                        <!-- Render menu con đệ quy -->
                        <menu-item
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
    `,
};

// TreeMenu Component - Component gốc chứa toàn bộ menu tree
const TreeMenu = {
  name: "TreeMenu",
  components: {
    MenuItem,
  },
  props: {
    menuData: { type: Array, required: true },
    selectedMenuInformation: {
      type: Object,
      default: () => ({ screenId: null }),
    },
  },
  data() {
    return {
      selectedScreenId: this.selectedMenuInformation.screenId || null,
    };
  },
  methods: {
    selectItem(item) {
      this.selectedScreenId = item.screenId;
      this.$emit("select-item", item);
    },

    setInitialExpansion(childItem) {
      const itemComponent = this.findParentComponent(childItem.screenId);
      if (itemComponent) {
        itemComponent.expandParent();
      }
    },

    findParentComponent(screenId) {
      for (const refName in this.$refs) {
        if (refName.startsWith("topItem_")) {
          const component = this.$refs[refName][0];
          if (component) {
            const found = this.recursivelyFindParent(component, screenId);
            if (found) return found;
          }
        }
      }
      return null;
    },

    recursivelyFindParent(currentComp, targetScreenId) {
      if (
        currentComp.item.Submenuinformationlist.some(
          (sub) => sub.screenId === targetScreenId
        )
      ) {
        return currentComp;
      }

      if (currentComp.$refs.subItems) {
        for (const subComp of currentComp.$refs.subItems) {
          const found = this.recursivelyFindParent(subComp, targetScreenId);
          if (found) return currentComp;
        }
      }

      const isChildOf = (items) => {
        if (!items) return false;
        for (const item of items) {
          if (item.screenId === targetScreenId) return true;
          if (
            item.Submenuinformationlist &&
            isChildOf(item.Submenuinformationlist)
          )
            return true;
        }
        return false;
      };

      if (isChildOf(currentComp.item.Submenuinformationlist)) {
        return currentComp;
      }

      return null;
    },
  },
  created() {
    if (this.selectedMenuInformation && this.selectedMenuInformation.screenId) {
      this.selectedScreenId = this.selectedMenuInformation.screenId;
    }
  },
  template: `
        <!-- Đã thêm style cho scrollbar và chiều cao tối đa (max-height) trực tiếp -->
        <div class="bg-white shadow rounded p-2" style="width: 288px; max-height: 80vh; overflow-y: auto;">
            <div class="vsm--list min-width-max">
                <menu-item
                    v-for="(item, index) in menuData"
                    :key="index"
                    :item="item"
                    :level="1"
                    :is-selected="item.screenId === selectedScreenId"
                    :emit-selection="{ fn: selectItem, selectedScreenId: selectedScreenId }"
                    :set-initial-expansion="setInitialExpansion"
                    :ref="'topItem_' + index"
                />
            </div>
        </div>
    `,
};

// Xuất các component riêng lẻ và component chính
export { HierarchyIcon, MenuItem, TreeMenu };
export default TreeMenu;
