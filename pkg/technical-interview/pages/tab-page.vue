<script lang="ts">
import { defineComponent } from 'vue';

import Tab from '@shell/components/Tabbed/Tab.vue';
import Tabbed from '@shell/components/Tabbed/index.vue';
import TabContent1 from './tab-content-1.vue';
import TabContent2 from './tab-content-2.vue';

export default defineComponent({
  name: 'TabPage',

  layout: 'plain',

  components: {
    Tab,
    Tabbed,
    TabContent1,
    TabContent2,
  },

  data () {},

  computed: {},

  methods: {}

});
</script>

<template>
  <div>
    <h1>{{ t('interview.tabPage.title') }}</h1>
    <Tabbed>
      <Tab name="Tab 1" key="1">
        <TabContent1 />
      </Tab>
      <Tab name="Tab 2" key="2">
        <TabContent2 />
      </Tab>
    </Tabbed>
  </div>
</template>
