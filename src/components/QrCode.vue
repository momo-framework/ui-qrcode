<script setup lang="ts">
import { computed } from 'vue'
import { usePart } from '@momo-framework/ui'
import type { PassThrough } from '@momo-framework/ui'
import { useQrText } from '../messages.ts'
import { qrMatrix } from '../path.ts'
import type { QrCorrection } from '../path.ts'

const props = withDefaults(defineProps<{
  value: string
  label?: string
  correction?: QrCorrection
  margin?: number
  pt?: PassThrough<'root' | 'background' | 'modules'>
  unstyled?: boolean
}>(), { correction: 'M', margin: 4 })

const part = usePart('qr-code', props)
const t = useQrText()

const matrix = computed(() => qrMatrix(props.value, props.correction, props.margin))
</script>

<template>
  <svg
    v-bind="part('root', { correction })"
    :viewBox="`0 0 ${matrix.size} ${matrix.size}`"
    role="img"
    :aria-label="label ?? t('label')"
    shape-rendering="crispEdges"
    xmlns="http://www.w3.org/2000/svg"
  >
    <rect v-bind="part('background')" :width="matrix.size" :height="matrix.size" />
    <path v-bind="part('modules')" :d="matrix.path" />
  </svg>
</template>
