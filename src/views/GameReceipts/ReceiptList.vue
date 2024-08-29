<script setup lang="ts">
import { ref } from 'vue'
// import { useReceiptsStore } from '@/stores/receipts'

// const receiptsStore = useReceiptsStore()
const activeTab = ref('all') // Default active tab

function changeTab(tab: string) {
  activeTab.value = tab
}
</script>

<template>
  <div class="w-full flex-1 p-[20px]">
    <div class="card flex-1 bg-white">
      <div class="card-body">
        <!-- Header Section -->
        <div class="flex items-center">
          <div class="tabs flex items-center gap-2">
            <button
              v-for="tab in ['all', 'open', 'settled']"
              :key="tab"
              :class="{ active: activeTab === tab }"
              @click="changeTab(tab)"
            >
              {{ tab.charAt(0).toUpperCase() + tab.slice(1) }}
            </button>
          </div>

          <div class="actions">
            <button>Filter</button>
            <button>Sort</button>
          </div>
        </div>

        <!-- Body Section -->
        <div class="receipt-container">
          <div class="receipt-header">
            <span>Date</span>
            <span>Bet Type</span>
            <span>Amount</span>
            <span>Status</span>
          </div>

          <!-- Body list -->
          <ul class="receipt-body">
            <!-- <li v-for="receipt in receiptsStore.receipts" :key="receipt.id"> -->
            <!-- Add receipt details here -->
            <!-- </li> -->
          </ul>
        </div>

        <!-- Footer Section -->
        <div>
          <!-- Summary -->
          <div class="summary">
            <!-- <span>Total Bets: {{ receiptsStore.totalBets }}</span> -->
            <!-- <span>Total Amount: {{ receiptsStore.totalAmount }}</span> -->
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* Add your styles here */
</style>
