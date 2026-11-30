<template>
    <p>Health Check: {{ health }}</p>
</template>

<script setup lang="ts">
    import { onMounted, ref } from "vue";
    import { createClient } from "@repo/client";
    const client = createClient({ baseURL: "http://localhost:8080" });
    const health: any = ref(null);
    onMounted(async () => (health.value = await client.getHealthStatus()));
</script>
