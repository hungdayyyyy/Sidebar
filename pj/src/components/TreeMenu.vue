<template>
  <div
    class="bg-white shadow rounded p-2"
    style="width: 288px; max-height: 80vh; overflow-y: auto"
  >
    <div class="vsm--list min-width-max">
      <MenuItem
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
</template>

<script>
import MenuItem from "./MenuItem.vue";

export default {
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
      // Logic tìm và mở cấp cha, cần tìm qua refs của MenuItem components
      // Có thể cần một slight delay nếu $refs chưa được cập nhật hoàn toàn
      this.$nextTick(() => {
        const itemComponent = this.findParentComponent(childItem.screenId);
        if (itemComponent) {
          itemComponent.expandParent();
        }
      });
    },
    findParentComponent(screenId) {
      // Loop qua các MenuItem cấp 1
      for (let i = 0; i < this.menuData.length; i++) {
        const refName = `topItem_${i}`;
        const component = this.$refs[refName] ? this.$refs[refName][0] : null;
        if (component) {
          const found = this.recursivelyFindParent(component, screenId);
          if (found) return found;
        }
      }
      return null;
    },
    recursivelyFindParent(currentComp, targetScreenId) {
      // Kiểm tra xem target có phải là con trực tiếp không
      if (
        currentComp.item.Submenuinformationlist &&
        currentComp.item.Submenuinformationlist.some(
          (sub) => sub.screenId === targetScreenId
        )
      ) {
        return currentComp; // Trả về cha trực tiếp
      }

      // Tìm kiếm trong các cấp con (nếu đã render)
      if (currentComp.$refs.subItems) {
        for (const subComp of currentComp.$refs.subItems) {
          const found = this.recursivelyFindParent(subComp, targetScreenId);
          if (found) return currentComp;
        }
      }
      return null;
    },
  },
  created() {
    if (this.selectedMenuInformation && this.selectedMenuInformation.screenId) {
      this.selectedScreenId = this.selectedMenuInformation.screenId;
    }
  },
};
</script>

<style scoped>
/* Custom styles (nếu có, nhưng hầu hết đã chuyển vào MenuItem.vue và styles.css) */
/* Cần đảm bảo các style trong styles.css được import ở App.vue */
</style>
