<script setup lang="ts">
const props = defineProps<{
    page: number;
    total: number;
    itemsPerPage: number;
}>();

const emit = defineEmits<{
    "update:page": [value: number];
}>();

const pageCount = computed(() =>
    Math.max(1, Math.ceil(props.total / props.itemsPerPage)),
);

function onUpdate(value: number) {
    const clamped = Math.min(Math.max(1, value), pageCount.value);
    emit("update:page", clamped);
}
</script>

<template>
    <nav
        v-if="total > itemsPerPage"
        aria-label="Pagination"
        class="flex justify-center"
    >
        <UPagination
            :page="page"
            :total="total"
            :items-per-page="itemsPerPage"
            @update:page="onUpdate"
        />
    </nav>
</template>
