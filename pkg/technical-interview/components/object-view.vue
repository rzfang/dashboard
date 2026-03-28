<template>
  <div v-if="type === 'array' || type === 'object'" class="list-box">
    <template v-if="type === 'array'" v-for="(item, index) in object">
      <div>{{ index + ' ' + getChildTypeText(item) }} : </div>
      <div>
        <ObjectView :object="item" />
      </div>
    </template>
    <template v-if="type === 'object'" v-for="item in Object.entries(object)">
      <div>{{ item[0] + ' ' + getChildTypeText(item[1]) }} : </div>
      <div>
        <ObjectView :object="item[1]" />
      </div>
    </template>
  </div>
  <div v-else class="simple-object">{{ object }}</div>
</template>

<script setup>
import { ref, computed } from 'vue';

import { getType } from '../helper.js';

defineOptions({
  name: 'ObjectView',
})

const props = defineProps({
  object: Object,
});

const type = computed(() => {
  return getType(props.object);
});

function getChildTypeText (child) {
  const type = getType(child);

  return (type === 'array') && '[]' ||
    (type === 'object') && '{}' ||
    '';
}
</script>

<style scoped>
.list-box {
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 10px;
  border-left: 1px solid var(--color-border);
  padding-left: 10px;
}
</style>
