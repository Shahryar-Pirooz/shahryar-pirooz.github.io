<script setup lang="ts">
defineProps<{
    modelValue: string;
}>();

const emit = defineEmits<{
    "update:modelValue": [value: string];
}>();
</script>

<template>
    <form role="search" class="w-full" @submit.prevent>
        <UInput
            :model-value="modelValue"
            type="search"
            placeholder="Search articles by title, excerpt, or tag…"
            icon="i-iconoir-search"
            size="lg"
            class="w-full"
            aria-label="Search blog posts"
            @update:model-value="emit('update:modelValue', String($event ?? ''))"
        >
            <template v-if="modelValue" #trailing>
                <UButton
                    icon="i-iconoir-xmark"
                    color="neutral"
                    variant="ghost"
                    size="xs"
                    aria-label="Clear search"
                    @click="emit('update:modelValue', '')"
                />
            </template>
        </UInput>
    </form>
</template>
