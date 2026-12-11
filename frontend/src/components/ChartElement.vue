<script setup lang="ts">
import { PropType } from "vue";

interface Item {
  label: string;
  value: number;
  color: string;
}

const { items } = defineProps({
  items: {
    type: Array as PropType<Item[]>,
    required: true,
  },
});
</script>

<template>
  <div class="flex justify-center my-2">
    <div class="gap-2 flex flex-col w-96">
      <div
        class="flex text-dimmed duration-200 ease-out motion-reduce:transition-none text-sm flex-row items-center justify-end w-(--percent) min-w-fit transition-[width]"
        style="--percent: 100%"
      >
        100%
      </div>
      <div
        v-for="(item, idx) in items"
        :key="idx"
        class="flex overflow-hidden rounded-full bg-secondary/20 w-full flex-row h-3"
      >
        <div
          role="progressbar"
          class="duration-200 ease-out motion-reduce:transition-none h-full transition-[width]"
          :style="{ width: item.value + '%' }"
        >
          <div class="size-full" :class="item.color"></div>
        </div>
      </div>
      <ul
        v-for="(item, idx) in items"
        :key="idx"
        class="flex flex-col gap-1 text-sm"
      >
        <li class="flex items-center gap-1.5 min-w-0">
          <span class="shrink-0 rounded-full size-2" :class="item.color">
          </span>
          <span class="truncate text-secondary">{{ item.label }}</span>
          <span class="ms-auto shrink-0 text-secondary/90"
            >{{ item.value }}
          </span>
        </li>
      </ul>
    </div>
  </div>
</template>
