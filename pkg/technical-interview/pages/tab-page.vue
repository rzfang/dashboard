<script lang="ts">
import { defineComponent } from 'vue';

import Tab from '@shell/components/Tabbed/Tab.vue';
import Tabbed from '@shell/components/Tabbed/index.vue';
import TabContent1 from '../components/tab-content-1.vue';
import TabContent2 from '../components/tab-content-2.vue';
import TabContent3 from '../components/tab-content-3.vue';
import TabContent4 from '../components/tab-content-4.vue';

export default defineComponent({
  name: 'TabPage',

  layout: 'plain',

  components: {
    Tab,
    Tabbed,
    TabContent1,
    TabContent2,
    TabContent3,
    TabContent4,
  },

  data () {},

  computed: {},

  methods: {}

});
</script>

<template>
  <div class="tab-page">
    <h1>{{ t('interview.tabPage.title') }}</h1>
    <Tabbed>
      <Tab name="Tab 1" key="1">
        <TabContent1 />
      </Tab>
      <Tab name="Tab 2" key="2">
        <TabContent2 />
      </Tab>
      <Tab name="Tab 3" key="3">
        <TabContent3 />
      </Tab>
      <Tab name="Tab 4" key="4">
        <TabContent4 />
      </Tab>
    </Tabbed>
  </div>
</template>

<style scoped>
.tab-page {
  --color-bg: #f0f0f0;
  --color-border: #c0c0c0;
}

.theme-dark .tab-page {
  --color-bg: #202020;
  --color-border: #808080;
}
</style>