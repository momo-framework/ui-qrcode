<script setup lang="ts">
import { computed, watch } from 'vue'
import { usePart } from '@momo-framework/ui'
import type { PassThrough } from '@momo-framework/ui'
import { useQrText } from '../messages.ts'
import { qrMatrix } from '../path.ts'
import type { QrCorrection, QrError, QrMatrix } from '../path.ts'

const props = withDefaults(defineProps<{
  value: string
  label?: string
  correction?: QrCorrection
  margin?: number
  pt?: PassThrough<'root' | 'background' | 'modules' | 'message'>
  unstyled?: boolean
}>(), { correction: 'M', margin: 4 })

const emit = defineEmits<{ error: [error: QrError] }>()

const part = usePart('qr-code', props)
const t = useQrText()

const drawn = computed<{ matrix: QrMatrix, error?: undefined } | { matrix?: undefined, error: QrError }>(() => {
  try {
    return { matrix: qrMatrix(props.value, props.correction, props.margin) }
  }
  catch (error) {
    return { error: error as QrError }
  }
})

watch(() => drawn.value.error, error => error && emit('error', error), { immediate: true })
</script>

<template>
  <svg
    v-if="drawn.matrix"
    v-bind="part('root', { correction })"
    :viewBox="`0 0 ${drawn.matrix.size} ${drawn.matrix.size}`"
    role="img"
    :aria-label="label ?? t('label')"
    shape-rendering="crispEdges"
    xmlns="http://www.w3.org/2000/svg"
  >
    <rect v-bind="part('background')" :width="drawn.matrix.size" :height="drawn.matrix.size" />
    <path v-bind="part('modules')" :d="drawn.matrix.path" />
  </svg>
  <div
    v-else
    v-bind="part('root', { correction, failed: true })"
    role="img"
    :aria-label="`${label ?? t('label')}. ${t(drawn.error.problem)}`"
  >
    <span v-bind="part('message')">{{ t(drawn.error.problem) }}</span>
  </div>
</template>
