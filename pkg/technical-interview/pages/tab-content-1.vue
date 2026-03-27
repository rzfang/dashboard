<template>
  <RcButton
    ref="buttonRef"
    @click="decrement"
    @mouseenter="handleButtonEnter"
    @mouseleave="handleButtonLeave"
    @mousemove="updateMousePosition"
  >
    Click Here !
  </RcButton>
  <div
    v-if="isPopup"
    class="popup-box"
    :style="popupStyle"
    @mouseenter="handlePopupEnter"
    @mouseleave="handlePopupLeave"
  >
    <div>Counter: {{ counter }}</div>
    <a @click="reset">Reset to default</a>
  </div>
</template>

<script setup>
import { ref } from 'vue';

import RcButton from '@components/RcButton/RcButton.vue';

const buttonRef = ref(null);
const counter = ref(42);
const isInButton = ref(false);
const isInPopup = ref(false);
const isPopup = ref(false);
const mousePosition = ref({ x: -1, y: -1 });
const popupStyle = ref({ left: 0, top: 0 });
const popupTimer = ref(0);

function decrement () {
  counter.value--;
}

function updatePopupPosition () {
  const buttonElement = buttonRef.value?.$el || buttonRef.value;

  if (!buttonElement) {
    return;
  }

  const rectangle = buttonElement.getBoundingClientRect();

  let x = mousePosition.value.x + 16;
  let y = mousePosition.value.y + 16;

  if ((x + 300) > window.innerWidth) {
    x = rectangle.left - 300 - 16;
  }

  if ((y + 300) > window.innerWidth) {
    y = rectangle.top - 300 - 16;
  }

  popupStyle.value = { left: x + 'px', top: y + 'px' };
}

function hidePopup () {
  if (isInButton.value || isInPopup.value) {
    return;
  }

  isPopup.value = false;
}

function handleButtonEnter (event) {
  isInButton.value = true;
  mousePosition.value = { x: event.clientX, y: event.clientY };

  popupTimer.value = setTimeout(
    () => {
      isPopup.value = true;
    },
    250
  );
}

function handleButtonLeave () {
  isInButton.value = false;

  clearTimeout(popupTimer.value);
  setTimeout(() => { hidePopup(); }, 100); // wait for a few time
}

function updateMousePosition (event) {
  mousePosition.value = { x: event.clientX, y: event.clientY };

  if (isPopup.value) {
    return;
  }

  updatePopupPosition();
}

function handlePopupEnter () {
  isInPopup.value = true;
}

function handlePopupLeave () {
  isInPopup.value = false;

  setTimeout(() => { hidePopup(); }, 100); // wait for a few time
}

function reset () {
  counter.value = 42;
}
</script>

<style scoped>
.popup-box {
  --color-bg: #f0f0f0;
  --color-border: #c0c0c0;

  position: absolute;
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;
  width: 300px;
  height: 100px;
  border: 1px solid var(--color-border);
  border-radius: var(--border-radius);
  padding: 10px;
  background-color: var(--color-bg);

  a {
    cursor: pointer;
  }
}

.theme-dark .popup-box {
  --color-bg: #202020;
  --color-border: #808080;
}
</style>
