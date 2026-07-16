<script setup lang="ts">
import type { JournalDetail } from '@/api/apiGetJournalDetail'
import svgMapCSS from 'svgmap/dist/svgMap.min.css?raw'
import { numberFormatter } from '@/utils/numberFormatter'
import logoPng from '../assets/logo/JO-by-IesResearch_80px.png'

const props = defineProps<{
  details: JournalDetail
}>()

const stylesheet = `
  :root {
    box-sizing: border-box;
    print-color-adjust: exact;
    -webkit-print-color-adjust: exact;
  }

  img {
    width: 100%;
    page-break-inside: avoid;
    display: block;
  }
  .flex {
    display: flex;
  }
  .items-center {
    align-items: center;
  }
  .inline-block {
    display: inline-block;
  }
  .capitalize {
    text-transform: capitalize;
  }
  .wrapper {
    width: 100%;
  }

  .charts-wrapper {
    display: flex;
    flex-wrap: wrap;
  }

  .break-page {
    page-break-after: always;
    page-break-before: always;
  }

  .journal-title {
    font-size: 28px;
  }

  /* table */
  table {
    border-collapse: collapse;
  }

  table ,
  table td,
  table th {
    border: 1px solid #333;
  }

  table th {
    padding: 4px;
  }

  table td {
    padding: 4px;
  }

  table .right {
    text-align: right;
  }

  table .left {
    text-align: left;
  }

  /* field of study */
  .fields-of-study_table th:first-child {
    min-width: 300px;
  }

  .fields-of-study_table {
    margin-bottom: 16px;
    font-size: 12px;
  }

  .chart_fields-of-study {
    width: 100%;
  }

  /* open access */
  .chart_open-access {
    width: 200px;
  }

  .open-access_table {
    margin-right: 32px;
  }
  .open-access_table th:first-child {
    min-width: 200px;
  }

  .oa-color-indicator {
    display: inline-block;
    width: 20px;
    height: 12px;
    margin-right: 4px;
  }

  .oa-gold{
    background:hsl(45, 100%, 50%) ;
  }
  .oa-green{
    background:hsl(147, 100%, 34%) ;
  }
  .oa-hybrid{
    background:hsl(219, 51%, 71%) ;
  }
  .oa-bronze {
    background:hsl(45, 100%, 37%) ;
  }
  .oa-closed{
    background:hsl(0,0%,79%) ;
  }

  .oa-unknown {
    background:hsl(356, 9%, 35%) ;
  }

  /* publication trend */
  .chart_publication-trend {
    width: 500px;
  }

  .publication-trend .color-indicator {
    display: inline-block;
    height: 12px;
    width: 20px;
    margin-right: 4px;
  }

  .publication-trend .line-color {
    background-color: #4A6283;
  }

  .publication-trend .bar-color {
    background-color: #d9dbdd;
  }

  .publication-trend .note {
    margin-top: 16px;
  }

  .publication-trend .color-indicator-wrapper {
    gap: 16px;
  }

  /* world map */
  .map-wrapper {
    margin: 0 auto;
    page-break-inside: avoid;
    width: 600px;
    height: 300px;
  }
  .svgMap-map-wrapper .svgMap-map-controls-wrapper {
    display: none;
  }
  .svgMap-map-wrapper{
    background: unset;
  }

  .international-collaboration-distribution-table {
    font-size: 12px;
    margin-bottom: 32px;
  }

  .international-collaboration-distribution-table th:first-child {
    min-width: 200px;
  }

  .map-indicator .bar {
    width: 160px;
    height: 16px;
    border-radius: 8px;
    background: linear-gradient(90deg, rgba(221,221,221,1) 0%, rgba(247,246,196,1) 10%, rgba(108,175,83,1) 100%);
  }

  .map-indicator .text {
    width: 160px;
    display: flex;
    justify-content: space-between;
    font-size: 12px;
  }

  .jo-info {
    display: flex;
    flex-direction: column;
    gap: 8px;
    margin-bottom: 48px;
  }

  .header {
  }

  .jo-logo-wrapper img {
    width: 84px;
    height: auto;
  }

  .heading {
    font-size: 24px;
    text-align: center;
  }

  .jo-logo {
    width: 84px;
    height: auto;
  }

  .jo-link {
    font-size: 14px;
  }

  .charts-group > * + * {
    margin-top: 48px;
  }
  `

function generateHeaderHTML() {
  const $logo = document.getElementById('JO-logo')
  // 如果第一次讀取 logo 跑不出來的話，改用這個試試看 ${$logo.innerHTML}

  const url = `https://jo.iesresearch.solutions/jo/journalDetail/${props.details.issn}`
  const html = `
  <header class="header">
    <div class="jo-info">
      <div class="jo-logo-wrapper">
        <img class="jo-logo" src="${logoPng}"/>
      </div>
      <a class="jo-link" href="${url}">${url}</a>
    </div>
    <p class="heading">
      Journal Optimizer Analysis Report 
      <br/>
    </p>
  </header>
  `
  return html
}

function generatePricingHTML() {
  const { pricing } = props.details

  let html
  if (pricing.isFree) {
    html = '<p>Article Processing Charge (APC): No charges</p>'
  }
  else if (pricing.isUnknown) {
    html = '<p>Article Processing Charge (APC): N/A</p>'
  }
  else if (pricing.availableValues?.length) {
    const valuesHTML = pricing.availableValues.map((e) => {
      return `<span class="inline-block">${numberFormatter.format(e.value)} ${e.currency}</span>`
    }).join(' / ')

    html = `
    <p class="APC-pricing">
      <span>Article Processing Charge (APC): </span>
      ${valuesHTML}
    </p>`
  }
  else {
    html = `<p>Article Processing Charge (APC): ${pricing.DOAJ_pricing}</p>`
  }

  return html
}

function generateSJRQuartileHTML() {
  const { categories } = props.details
  const dataHTML = categories.map((e) => {
    return `<span class="inline-block">${e.name} (${e.quartile})</span>`
  }).join(' / ')
  const html = `
    <p class="">
      <span>SJR Quartile 2024: </span>
      ${dataHTML}
    </p>
  `

  return html
}

function generateMetadataHTML() {
  const {
    title,
    totalArticles,
    totalCited,
    formattedIssn,
    citationMean,
    internationalCollaborationRate,
    publisher,
    license,
    isOpenAccess,
    totalReferencesCount,
  } = props.details
  const SJR_HTML = generateSJRQuartileHTML()
  const pricingHTML = generatePricingHTML()

  const html = `
    <div class="metadata">
      <h1 class="journal-title">${title}</h1>
      <p>ISSN: ${formattedIssn}</p>
      <p>Published by ${publisher}</p>
      <p>${numberFormatter.format(totalArticles)} publications</p>
      <p>${numberFormatter.format(totalCited)} times cited</p>
      <p>${citationMean} citation (mean)</p>
      <p>${totalReferencesCount} references count</p>
      <p>International collaboration: ${internationalCollaborationRate}</p>
      <p>License: ${license}</p>
      <p>Open Access: ${isOpenAccess ? 'Yes' : 'No'}</p>
      ${SJR_HTML}
      ${pricingHTML}
    </div>
  `

  return html
}

function generateFieldsOfStudyHTML() {
  const dataUrl = getChartImage('chart_fields-of-study')
  const data = props.details.fieldsOfStudy

  const fieldsHTML = data.map((e) => {
    return `
    <tr>
      <td class="left">${e.title}</td> 
      <td class="right">${e.count}</td> 
      <td class="right">${e.proportion}</td> 
    </tr>`
  }).join('')

  const html = `
    <div class="fields-of-study break-page">
      <h2> Field of Study </h2>
      <table class="fields-of-study_table">
        <thead>
          <tr>
            <th>
              Fields of study (top 20)
            </th>
            <th>
              Count
            </th>
            <th>
              Proportion
            </th>
          </tr>
        </thead>
        <tbody>
          ${fieldsHTML}
        </tbody>
      </table>  

      <div class="chart_fields-of-study" >
        <img src="${dataUrl}"/>
      </div>
    </div>
  `
  return html
}

function generateOpenAccessHTML() {
  const dataUrl = getChartImage('chart_open-access')
  const data = props.details.openAccess

  const dataHTML = data.values.map((e) => {
    return `
    <tr>
      <td class="left capitalize">
        <div class="oa-color-indicator oa-${e.type}"></div>
        ${e.label}
      </td> 
      <td class="right">${e.count}</td> 
      <td class="right">${e.proportion}</td> 
    </tr>`
  }).join('')

  const html = `
    <div class="open-access">
      <h2> Open Access </h2>
      <div class="flex">
        <table class="open-access_table">
          <thead>
            <tr>
              <th>
                Type
              </th>
              <th>
                Count
              </th>
              <th>
                Proportion
              </th>
            </tr>
          </thead>
          <tbody>
            ${dataHTML}
          </tbody>
        </table>  
  
        <div class="chart_open-access" >
          <img src="${dataUrl}"/>
        </div>
      </div>
    </div>
  `

  return html
}

function generatePublicationTrendHTML() {
  const dataUrl = getChartImage('chart_publication-trend')
  const data = props.details.publicationTrend

  const html = `
    <div class="publication-trend">
      <h2> Publication (all) by year </h2>
      <div class="chart_publication-trend" >
        <img src="${dataUrl}"/>
      </div>
      <div class="flex color-indicator-wrapper">
        <div class="flex items-center">
          <div class="line-color color-indicator"></div> Publications
        </div>
        <div class="flex items-center">
          <div class="bar-color color-indicator"></div>
          International co-authored publications (%)
        </div>
      </div>
      <p class="note">*The data might not be available for some years.</p>
    </div>
  `

  return html
}

function generatePrintDocument(contentHTML: string, stylesheet: string) {
  const html = `
  <html>
    <head>
      <meta charset="utf-8">
    </head>
    <style>
      @media print {
        ${svgMapCSS}
        ${stylesheet}
      }
    </style>
    <body>
      <div class="wrapper">
        ${contentHTML}
      </div>
    </body>
  </html>
  `
  return html
}

function getChartImage(id: string) {
  const canvas = document.getElementById(id)?.querySelector('canvas')
  if (!canvas)
    return ''

  return canvas.toDataURL()
}

function generateInternationalCollaborationDistributionHTML() {
  const data = props.details.internationalCollaborationDistribution?.list
  if (!data)
    return ''

  const worldMapHTML = getWorldMapHTML()

  const dataHTML = data.map((e, index) => {
    if (index >= 20)
      return ''

    return `
    <tr>
      <td class="left">${e.name}</td> 
      <td class="right">${e.count}</td> 
      <td class="right">${e.proportion}</td> 
    </tr>`
  }).join('')

  const html = `
    <div class="international-collaboration-distribution">
      <h2> International Collaboration </h2>
      <p>List of countries by the number of international co-authored publications in the journal</p>
      <table class="international-collaboration-distribution-table">
        <thead>
          <tr>
            <th>
              Country (top 20)
            </th>
            <th>
              Count
            </th>
            <th>
              Proportion
            </th>
          </tr>
        </thead>
        <tbody>
          ${dataHTML}
        </tbody>
      </table>  
      <div class="map-indicator">
        <div class="bar" ></div>
        <div class="text">
          <span>MIN</span>
          <span>MAX</span>
        </div>
      </div>
      ${worldMapHTML}
    </div>
  `

  return html
}

function getWorldMapHTML() {
  // .svgMap-wrapper 是 svgMap 本身就有的
  const mapWrapper = document.querySelector('.svgMap-wrapper')
  if (!mapWrapper)
    return ''

  // 要先把 .svg-pan-zoom_viewport 縮小再複製 element，不然 print 裡顯示的尺寸會有問題
  const mapViewport = mapWrapper.querySelector<SVGGElement>('.svg-pan-zoom_viewport')
  if (!mapViewport)
    return ''

  const currentSize = mapViewport.style.transform
  // 這個值是去地圖的 svg > g 裡面抓的，為了讓地圖的尺寸可以塞進 A4
  const PRINT_SIZE = 'matrix(0.28909089348532935,0,0,0.28909089348532935,-16.09089348532933,-8.189992189407349)'
  // 縮小
  mapViewport.style.transform = PRINT_SIZE
  // 複製
  const copiedMapWrapper = mapWrapper.cloneNode(true) as HTMLElement
  // 回復
  mapViewport.style.transform = currentSize

  return `
  <div class="map-wrapper" >
    ${copiedMapWrapper.innerHTML}
  </div>`
}

function printReport() {
  const distributionHTML = generateInternationalCollaborationDistributionHTML()
  const fieldsOfStudyHTML = generateFieldsOfStudyHTML()
  const openAccessHTML = generateOpenAccessHTML()
  const publicationTrendHTML = generatePublicationTrendHTML()
  const metadataHTML = generateMetadataHTML()
  const headerHTML = generateHeaderHTML()

  const openAccess_publicationTrend_HTML = `
    <div class="break-page charts-group">
      ${openAccessHTML}
      ${publicationTrendHTML}
    </div>
  `

  const documentHTML = generatePrintDocument(
    headerHTML + metadataHTML + openAccess_publicationTrend_HTML + fieldsOfStudyHTML + distributionHTML,
    stylesheet,
  )

  // set the iFrame contents and print
  const iFrame = document.getElementById('print-iframe')
  iFrame.contentDocument.body.innerHTML = documentHTML
  iFrame.focus()
  setTimeout(() => {
    // 設 iFrame 的 title 沒辦法改 print 儲存 pdf 時的檔名
    // 要改 document.title 才行
    // iFrame.contentDocument.title = 'blah blah'
    iFrame.contentWindow.print()
  }, 0)
}
</script>

<template>
  <div>
    <button
      v-tooltip="'print / download pdf'"
      aria-label="print or download pdf"
      class="i-material-symbols:print-outline text-3xl"
      @click="printReport"
    />
    <img :src="logoPng" alt="使用 logoPng 變數，讓 logo 可以在第一次 print 時就出現" class="hidden">
    <iframe id="print-iframe" width="0" height="0" class="hidden" />
  </div>
</template>
