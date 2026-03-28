<template>
  <div class="setting-box">
    <span>Input the coin system<br />(, as the separator)</span>
    <input ref="coinsRef" type="text" value="1, 5, 10" />
    <span>Input the amount</span>
    <input ref="amountRef" type="number" value="34" />
  </div>
  <div class="result-box">
    <RcButton @click="findBest">Find the best choice.</RcButton>
    <span>The result: {{ result }}</span>
  </div>
</template>

<script setup>
import { ref } from 'vue';

import RcButton from '@components/RcButton/RcButton.vue';

const amountRef = ref(null);
const coinsRef = ref(null);
const result = ref('');

function coinChange(coins, amount) {
  // dp[i] = 組成金額 i 的最少硬幣數
  const dp = Array(amount + 1).fill(Infinity)
  const prev = Array(amount + 1).fill(null) // 記錄最後一枚硬幣

  dp[0] = 0

  for (let i = 1; i <= amount; i++) {
    for (const coin of coins) {
      if (i - coin >= 0 && dp[i - coin] !== Infinity) {
        if (dp[i - coin] + 1 < dp[i]) {
          dp[i] = dp[i - coin] + 1
          prev[i] = coin
        }
      }
    }
  }

  // 無法組成
  if (dp[amount] === Infinity) return null

  // 回溯組合
  const result = []
  let curr = amount

  while (curr > 0) {
    const coin = prev[curr]
    result.push(coin)
    curr -= coin
  }

  return result
}

// To Do: try recursive way.
// function coinsChange1 (coins, nowAmount, nowResult = [], allResults = []) {
//   for (let i = 0; i < coins.length; i++) {
//     const newAmount = nowAmount - coins[i];

//     if (newAmount < 0) {
//       return allResults;
//     }

//     const newResult = [ ...nowResult, coins[i] ];

//     if (newAmount > 0) {
//       return coinsChange1(coins, newAmount, newResult, allResults);
//     }

//     allResults.push(newResult);
//   }

//   return allResults;
// }

function findBest () {
  const amount = parseInt(amountRef.value.value.trim(), 10);
  const coins = coinsRef.value.value.replace(/ /g, '').split(',').map(one => parseFloat(one, 10));

  if (typeof amount !== 'number') {
    return alert('The amount is not a number.\nPlease recheck.');
  }

  if (coins.includes(NaN)) {
    return alert('Some coins are not numbers.\nPlease recheck.')
  }

  for (let i = 0; i < coins.length; i++) {
    if (coins.lastIndexOf(coins[i]) !== i) {
      return alert('There is at least one duplicate.\nPlease recheck.');
    }
  }

  result.value = JSON.stringify(coinChange(coins, amount));

  // console.log(coinsChange1(coins, amount)) // To Do: try recursive way.
}
</script>

<style scoped>
.setting-box {
  display: inline-grid;
  grid-template-columns: auto 1fr;
  gap: 10px;
  align-items: center;
  max-width: 500px;
}

.result-box {
  margin: 20px 0;

  button {
    margin-right: 20px;
  }
}
</style>
