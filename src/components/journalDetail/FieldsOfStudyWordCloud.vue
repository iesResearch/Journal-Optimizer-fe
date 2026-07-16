<script setup>
import { select } from 'd3'
import cloud from 'd3-cloud'

const props = defineProps({
  /**
   * @type {import('vue').PropType<Array<{ title: string; count: number; proportion: string;}>>}
   */
  fieldOfStudy: {
    type: Array,
    required: true,
  },
})

const textColors = [
  '#c92a2a',
  '#862e9c',
  '#a61e4d',
  '#5f3dc4',
  '#1864ab',
  '#364fc7',
  '#0b7285',
  '#087f5b',
  '#2b8a3e',
  '#5c940d',
  '#d9480f',
  '#8a4513',
  '#6f4b2d',
  '#4b4639',
  '#6d6414',
  '#7a9908',

  '#b02525',
  '#8c1941',
  '#702682',
  '#5235ab',
  '#2f44ad',
  '#145591',
  '#095c6b',
  '#066649',
  '#237032',
  '#4c7a0b',
  '#b35c00',
  '#bf400d',
  '#703a13',
  '#5e3a21',
  '#38352d',
  '#5d5411',
  '#658006',

  '#252521',
  '#962020',
  '#731536',
  '#5a1e69',
  '#462d91',
  '#283a94',
  '#114678',
  '#074652',
  '#054d37',
  '#1b5727',
  '#3c6109',
  '#804200',
  '#99330b',
  '#572f12',
  '#4e2b15',
  '#252521',
  '#4d460e',
  '#516605',
]

/**
 * @type {import('d3-cloud').Word[]}
 */
const words = props.fieldOfStudy
  // .toSorted((a, b) => a.count - b.count)
  .map((e, i) => {
    const MAX_64_SCALE_DOWN_8 = Math.min(64, 64 - (i * 8))
    const size = Math.max(14, MAX_64_SCALE_DOWN_8)

    return {
      text: e.title,
      size,
      index: i,
      color: textColors[i % textColors.length],
    // font: 'Impact', 沒用
    // weight: 'bold', 沒用
    }
  })

// Set up the layout
const layout = cloud()
  .size([1000, 400])
  .words(words)
  .padding(10)
  .rotate(0)
  // .rotate(() => Math.floor(Math.random() * 20) - (20 / 2)) // 左右 x/2 度
  // .rotate(() => ~~(Math.random() * 2) * 90)
  .fontSize(d => d.size)
  .on('end', draw)

// Draw the word cloud
function draw(words) {
  select('#wordcloud-container')
    .append('svg')
    .attr('width', layout.size()[0])
    .attr('height', layout.size()[1])
    .append('g')
    .attr('transform', `translate(${layout.size()[0] / 2},${layout.size()[1] / 2})`)
    .selectAll('text')
    .data(words)
    .enter()
    .append('text')
    .style('font-size', d => `${d.size}px`)
    .style('fill', d => d.color)
    .style('font-weight', 'bold')
    .attr('text-anchor', 'middle')
    .attr('transform', d => `translate(${[d.x, d.y]})rotate(${d.rotate})`)
    .text(d => d.text)
}

onMounted(() => {
  // Generate the word cloud
  layout.start()
})
</script>

<template>
  <div id="wordcloud-container" />
</template>

<style>

</style>
