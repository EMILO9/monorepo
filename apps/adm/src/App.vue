<template></template>

<script setup lang="ts">
    import { onMounted } from "vue";

    onMounted(async () => {
        try {
            const res = await fetch("http://localhost:8080/register", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    email: "test@mail.com",
                    password: "MonsterJuiced*2026",
                    repeatPassword: "MonsterJuiced*2026",
                }),
            });

            const json = await res.json();

            if (!res.ok) {
                console.error("Request failed:", res.status, json);
                return;
            }

            console.log(json);
        } catch (error) {
            console.error(error);
        }
    });
</script>
