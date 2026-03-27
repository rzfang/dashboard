<template>
  <div class="time-panel">
    <div>Now</div>
    <div>{{ getDateText(now) }}</div>
    <div>Custom Time</div>
    <div>
      <input
        ref="customDateRef"
        step="1"
        type="time"
        :value="getDateText(customDate, 'hh:ii:ss')"
        @change="updateCustomDate"
      />
      <span> = </span>
      <span>{{ getDateText(customDate) }}</span>
    </div>
  </div>
  <div class="hint">{{ getHintText() }}</div>
</template>

<script setup>
import { onMounted, ref } from 'vue';

const customDate = ref(new Date());
const customDateRef = ref(null);
const now = ref(new Date());

onMounted(() => {
  customDate.value.setSeconds(0, 0);
  now.value.setSeconds(0, 0);

  setInterval(
    () => {
      const newNow = new Date();

      newNow.setSeconds(0, 0);

      now.value = newNow;
    },
    1000
  );
});

function getDateText (date, format = 'yyyy-mm-dd hh:ii') {
  if (format === 'hh:ii:ss') {
    return date.getHours().toString().padStart(2, '0') + ':' +
      date.getMinutes().toString().padStart(2, '0') + ':' +
      date.getSeconds().toString().padStart(2, '0');
  }

  return date.getFullYear() + '-' +
    (date.getMonth() + 1).toString().padStart(2, '0') + '-' +
    date.getDate().toString().padStart(2, '0') + ' ' +
    date.getHours().toString().padStart(2, '0') + ':' +
    date.getMinutes().toString().padStart(2, '0');
}

function updateCustomDate () {
  const customDateElement = customDateRef.value?.$el || customDateRef.value;

  const [ hour, minute, second ] = customDateElement.value.split(':');

  customDate.value.setHours(
    parseInt(hour, 10),
    parseInt(minute, 10),
    parseInt(second, 10),
    0
  );
}

function getHintText () {
  if (now.value < customDate.value) {
    return 'Now is before the custom time.';
  }

  if (now.value > customDate.value) {
    return 'Now is after the custom time.';
  }

  return 'The custom time is now.';
}
</script>

<style scoped>
.time-panel {
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 10px;
  align-items: center;
}

.hint {
  margin-top: 10px;
  font-weight: bold;
}
</style>
