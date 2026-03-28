<template>
  <div class="action-box">
    <span>Give a JSON file : </span>
    <input type="file" name="file" @change="loadJsonFile" />
    <RcButton @click="swapKeyValue">Swap Key Value</RcButton>
  </div>
  <ObjectView :object="jsonObj" />
</template>

<script setup>
import { ref } from 'vue';

import ObjectView from '../components/object-view.vue';
import RcButton from '@components/RcButton/RcButton.vue';
import { getType } from '../helper.js';

const jsonObj = ref(null);

function loadJsonFile (event) {
  const file = event.target.files[0];

  if (!file) {
    alert('please select a JSON file.');

    return -1;
  }

  const fr = new FileReader();

  fr.onloadend = () => {
    const text = fr.result;

    try {
      jsonObj.value = JSON.parse(text);
    }
    catch (error) {
      alert('can not parse the JSON.\nPlease recheck the file.');
    }
  };

  fr.readAsText(file);
}

function handleJson (key, object) {
  const type = getType(object);

  if (type === 'array') {
    object.forEach((one, index) => handleJson(index, one));

    return;
  }

  if (type === 'object') {
    Object.entries(object).forEach(([ key, value]) => {
      const childType = getType(value);

      if ([ 'number', 'string' ].includes(childType)) {
        delete object[key];

        object[value] = key;

        return;
      }

      if (childType === 'boolean') {
        delete object[key];

        object[value.toString()] = key;

        return;
      }

      if (childType === 'null') {
        delete object[key];

        object[childType] = key;

        return;
      }

      handleJson(key, value);
    });

    return;
  }
}

function swapKeyValue () {
  handleJson('', jsonObj.value);

  jsonObj.value = { ...jsonObj.value };
}
</script>

<style scoped>
.action-box {
  >* {
    margin-right: 20px;
  }
}
</style>
