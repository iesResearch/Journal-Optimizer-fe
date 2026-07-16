import { z } from 'zod'
import { getJournalSpotlight, type JournalSpotlight } from '../utils/getJournalSpotlight'

type Return = {
  ok: true
  data: {
    journalDetail: JournalDetail
  }
} | {
  ok: false
  reason: 'unknown' | 'invalid schema'
}

export const responseSchema = z.object({
  PublicationYear: z.object({
    year: z.number(),
    count: z.number(),
  }).array(),
  sumPublicationYear: z.number(),
  TimesCited: z.number(),
  CitationMean: z.number(),
  InternationalCollaborationRatio: z.number().nullable(),
  JournalMeta: z.object({
    Title: z.string(),
    Issn: z.string(),
    SJR_Best_Quartile: z.string(),
    Categories: z.string(),
    Publisher: z.string(),
    sum_article: z.number(),
    sum_cited: z.number(),
    warning: z.object({
      field_or_type: z.string().nullable(),
      issn: z.string().nullable(),
      journal_title: z.string().nullable(),
      by_source: z.string().nullable(),
      jcr_title: z.string().nullable(),
      id: z.number().nullable(),
      release_year: z.string().nullable(),
      warning_level: z.string().nullable(),
    }).array().nullable(),
  }),
  JournalFee: z.object({
    EUR: z.number().nullable(),
    GBP: z.number().nullable(),
    USD: z.number().nullable(),
    apc: z.string().nullable().optional(), // DOAJ 的資料，線上的還沒更新所以用 optional
    License: z.string().default(''),
  }).nullable(),
  JournalFee_DOAJ: z.union([z.number(), z.string()]).nullable(),
  JournalOpenAccess: z.object({
    issn: z.string(),
    colour: z.enum(['green', 'bronze', 'gold', 'Unknown', 'hybrid']).nullable(),
    count: z.number(),
  }).array(),
  JournalInternationalCollaborationYear: z.object({
    year: z.number(),
    count: z.number(),
  }).array(),
  FieldOfStudy: z.object({
    topic: z.string(),
    count: z.number(),
    percentage: z.number(),
  }).array(),
  sumOfStudyField: z.number(),
  openaccess: z.boolean().nullable(),
  extraInfo: z.object({
    romeo_link: z.string().nullable(),
    homepage: z.string().nullable(),
    doaj_link: z.string().nullable(),
    sjr_link: z.string().nullable(),
    sjr_homepages: z.string().nullable(),
    sjr_how_to_publish_in_this_journal: z.string().nullable(),
    sinta_link: z.string().nullable(),
    j_stage_link: z.string().nullable(),
    dergipark_link: z.string().nullable().optional(),
    trdizin_link: z.string().nullable().optional(),
    embed_sjr: z.string().nullable(),
    email: z.string().nullable(),
    kci_link: z.string().nullable().optional(),
    scielo_link: z.string().nullable().optional(),
  }).nullable(),
  // HasMoreFieldOfStudy: z.boolean(),
  HasMoreCountries: z.boolean(),
  additional_titles: z.object({
    title: z.string(),
    lens_id: z.string().nullable().optional(),
    fields_of_study: z.string().array(),
    doi: z.string().nullable().optional(),
    pr_id: z.string().nullable().optional(),
    source: z.string().nullable().optional(),
    year: z.number().nullable().optional(),
  }).array(),
  total_additional_titles: z.number(),
  articles_titles_count: z.number(),
  eurekalert_titles_count: z.number(),
  references_count: z.number(),
})

type ResponseData = z.infer<typeof responseSchema>

type OpenAccessProportion = {
  count: number
  proportion: string
} & ({
  label: 'green'
  type: 'green'
} | {
  label: 'bronze'
  type: 'bronze'
} | {
  label: 'gold'
  type: 'gold'
} | {
  label: 'hybrid'
  type: 'hybrid'
} | {
  label: 'Unknown'
  type: 'unknown'
} | {
  label: 'Non-open access'
  type: 'closed'
})

export type CountryDistribution = Array<{
  code: string
  name: string
  count: number
  proportion: string
}>

export interface CountryDistributionDataset {
  list: CountryDistribution
  total: number
}

export interface JournalDetail {
  title: string
  openAccess: {
    totalArticles: number
    values: OpenAccessProportion[]
    rate: string
  }
  issn: string
  publisher: string
  sjrBestQuartile: string
  totalArticles: number
  totalCited: number
  citationMean: string
  internationalCollaborationRate: string
  categories: Array<{
    name: string
    quartile: string | null
  }>
  fieldsOfStudy: Array<{
    title: string
    count: number
    proportion: string
  }>
  pricing: {
    isFree: boolean
    isUnknown: boolean
    DOAJ_pricing: number | string | null
    values: Array< {
      currency: string
      value: number | null
    }> | null
    availableValues: Array< {
      currency: string
      value: number
    }> | null
  }
  publicationTrend: {
    internationalCollaboration: ({
      count: number
      year: number
      proportion: string
    } | null)[]
    normal: {
      year: number
      count: number
    }[]
    total: number
  }
  license: string
  isOpenAccess: boolean | null
  formattedIssn: string
  links: {
    Lens?: string | null
    SherpaRomeo?: string | null
    homepage?: string | null
    DOAJ?: string | null
    sjr_link?: string | null
    sjr_HowToPublishInThisJournal?: string | null
    sinta_link?: string | null
    j_stage_link?: string | null
    dergipark_link?: string | null
    trdizin_link?: string | null
    embed_sjr?: string | null
    email?: string | null
    kci_link?: string | null
    scielo_link?: string | null
  }
  warningInfo: ResponseData['JournalMeta']['warning']

  authorshipByCountryDistribution: CountryDistributionDataset | null
  publicationOutputByCountryDistribution: CountryDistributionDataset | null
  internationalCollaborationDistribution: CountryDistributionDataset | null

  totalReferencesCount: number
  totalPressReleasesCount: number
  totalAdditionalTitlesCount: number

  journal_articles: {
    fieldsOfStudyCounter: Array<{
      name: string
      count: number
    }>
    list: Array<{
      title: string
      fieldsOfStudySet: Set<string>
      lens_id?: string | null
      doi?: string | null
      pr_id?: string | null
      source?: string | null
      year?: number | null
      hasPressRelease: boolean
      pressReleaseLink?: string | null
    }>

  }
  // hasMoreFieldsOfStudy: boolean,

  // 目前做在前端
  journalSpotlight?: JournalSpotlight
}

export async function apiGetJournalDetail(issn: string): Promise<Return> {
  try {
    const response = await Promise.allSettled([
      // 0 抓大部分的資料
      axiosInstance<ResponseData>({
        method: 'GET',
        url: `/2025_api_jo/2025/detail/${issn}`,
      }),
      // // 1 抓國際合作的國家分布
      // apiGetJournalInternationalCollaborationDistribution(issn),
      // // 2 抓作者的國家分布
      // apiGetJournalAuthorCountryDistribution(issn),

      // 新的 api，要取代1,2
      apiGetJournalCountryDistribution(issn),
    ])

    console.log('apiGetJournalDetail response', response)

    if (response[0].status !== 'fulfilled' || !response[0].value.data) {
      return { ok: false, reason: 'unknown' }
    }

    const validSchema = responseSchema.safeParse(response[0].value.data)
    console.log('apiGetJournalDetail', validSchema)
    if (!validSchema.success) {
      console.error('apiGetJournalDetail invalid schema', validSchema.error)
      return { ok: false, reason: 'invalid schema' }
    }

    const details: JournalDetail = {
      ...massageJournalDetail(response[0].value.data),
      journalSpotlight: getJournalSpotlight(validSchema.data.JournalMeta.Issn),

      authorshipByCountryDistribution: null,
      publicationOutputByCountryDistribution: null,
      internationalCollaborationDistribution: null,
    }

    if (response[1].status === 'fulfilled' && response[1].value.ok) {
      details.authorshipByCountryDistribution = response[1].value.data.authorshipByCountryDistribution
      details.publicationOutputByCountryDistribution = response[1].value.data.publicationOutputByCountryDistribution
      details.internationalCollaborationDistribution = response[1].value.data.internationalCollaborationDistribution
    }

    return {
      ok: true,
      data: {
        journalDetail: details,
      },
    }
  }
  catch (err) {
    console.error(`apiGetJournalDetail issn:${issn}`, err)
    return { ok: false, reason: 'unknown' }
  }
}

function massageJournalDetail(data: ResponseData) {
  return {
    title: data.JournalMeta.Title,
    openAccess: massageOpenAccess(data.JournalOpenAccess, data.JournalMeta.sum_article),
    issn: data.JournalMeta.Issn,
    publisher: data.JournalMeta.Publisher,
    sjrBestQuartile: data.JournalMeta.SJR_Best_Quartile,
    totalArticles: data.JournalMeta.sum_article,
    totalCited: data.JournalMeta.sum_cited,
    citationMean: data.CitationMean.toFixed(1),
    internationalCollaborationRate: data.InternationalCollaborationRatio ? `${(data.InternationalCollaborationRatio * 100).toFixed(1)}%` : 'N/A',
    categories: massageItemCategories(data.JournalMeta.Categories),
    fieldsOfStudy: massageFieldsOfStudy(data.FieldOfStudy),
    pricing: massagePricing(data.JournalFee),
    publicationTrend: massagePublicationTrend(data),
    license: data.JournalFee?.License || 'N/A',
    isOpenAccess: data.openaccess,
    formattedIssn: toIssnFormat(data.JournalMeta.Issn),
    links: massageLinks(data),
    warningInfo: data.JournalMeta.warning,
    // hasMoreFieldsOfStudy: data.HasMoreFieldOfStudy,
    totalReferencesCount: data.references_count,
    totalPressReleasesCount: data.eurekalert_titles_count,
    totalAdditionalTitlesCount: data.total_additional_titles,
    journal_articles: massageJournalArticles(data.additional_titles),
  // hasMoreCountryDistribution: data.HasMoreCountries,
  }
}

function massageOpenAccess(data: ResponseData['JournalOpenAccess'], totalArticles: ResponseData['JournalMeta']['sum_article']) {
  const values = data
    .map((e): OpenAccessProportion => {
      const baseProperties = {
        count: e.count,
        proportion: `${(e.count / totalArticles * 100).toFixed(1)}%`,
      }

      if (e.colour == null) {
        return {
          ...baseProperties,
          label: 'Non-open access',
          type: 'closed',
        }
      }
      else if (e.colour === 'Unknown') {
        return {
          ...baseProperties,
          label: 'Unknown',
          type: 'unknown',
        }
      }
      else {
        return {
          ...baseProperties,
          label: e.colour,
          type: e.colour,
        } as OpenAccessProportion
      }
    })
    .sort((a, b) => b.count - a.count)

  const notOA = ['closed', 'unknown']
  const sumOfOpenAccessRecords = values
    .filter(e => !notOA.includes(e.type.toLowerCase()))
    .reduce((acc, e) => acc + e.count, 0)
  const rate = `${(sumOfOpenAccessRecords / totalArticles * 100).toFixed(1)}%`

  return { totalArticles, values, rate }
}

export function massageItemCategories(categories: ResponseData['JournalMeta']['Categories']) {
  const REGEX_CATEGORY_NAME_AND_QUARTILE = /\((?<quartile>Q[1-4])\)/
  // 把 (miscellaneous) 從字串中去掉
  const removedUnknownText = categories.replaceAll(/\s*\(miscellaneous\)\s*/g, '')
  // console.log(categories, '==>', removedUnknownText)

  const result = removedUnknownText
    .split(';')
    .map((e) => {
      const match = e.match(REGEX_CATEGORY_NAME_AND_QUARTILE)

      // 有 Q 幾
      if (match && match.groups?.quartile) {
        const name = e.replace(REGEX_CATEGORY_NAME_AND_QUARTILE, '').trim()
        return { name, quartile: match.groups.quartile }
      }
      // 沒有 Q 幾
      else {
        return { name: e.trim(), quartile: null }
      }
    })

  return result
}

function massageFieldsOfStudy(data: ResponseData['FieldOfStudy']) {
  return data.map((e) => {
    return {
      title: e.topic,
      count: e.count,
      proportion: `${(e.percentage * 100).toFixed(1)}%`,
    }
  })
}

function massagePricing(data: ResponseData['JournalFee']): JournalDetail['pricing'] {
  let DOAJ_pricing = ''
  // 沒資料
  if (data == null) {
    return {
      isUnknown: true,
      isFree: false,
      DOAJ_pricing: '',
      values: null,
      availableValues: null,
    }
  }

  const DOAJ_pricing_info = {
    isFree: data.apc === 'No charge',
    isUnknown: !data.apc || data.apc === '-' || data.apc === '',
  }

  if (DOAJ_pricing_info.isFree)
    DOAJ_pricing = 'No charges'
  else if (DOAJ_pricing_info.isUnknown)
    DOAJ_pricing = 'N/A'

  // HW 沒資料，DOAJ 有資料
  if (data == null && DOAJ_pricing != null) {
    return {
      values: null,
      availableValues: null,
      DOAJ_pricing,
      isFree: DOAJ_pricing_info.isFree,
      isUnknown: DOAJ_pricing_info.isUnknown,
    }
  }

  const values = [
    { currency: 'EUR', value: data.EUR },
    { currency: 'GBP', value: data.GBP },
    { currency: 'USD', value: data.USD },
  ]

  const isFree = DOAJ_pricing
    ? values.every(e => e.value === 0) && DOAJ_pricing_info.isFree
    : values.every(e => e.value === 0)

  const isUnknown = DOAJ_pricing
    ? values.every(e => Number.isNaN(e.value)) && DOAJ_pricing_info.isUnknown
    : values.every(e => Number.isNaN(e.value))

  const availableValues = values
    .filter((e): e is { currency: string, value: number } => {
      return e.value != null && !Number.isNaN(e.value)
    })
    .sort((a, b) => a.value! - b.value!)

  return {
    values,
    isFree,
    isUnknown,
    availableValues,
    DOAJ_pricing,
  }
}

// function massagePricing(
//   dataFromHW: ResponseData['JournalFee'],
//   DOAJ_pricing: ResponseData['JournalFee_DOAJ'],
// ): JournalDetail['pricing'] {
//   // 完全沒資料
//   if (dataFromHW == null && !DOAJ_pricing) {
//     return {
//       isUnknown: true,
//       isFree: false,
//       DOAJ_pricing: '',
//       values: null,
//       availableValues: null,
//     }
//   }

//   const DOAJ_pricing_info = {
//     // isFree: DOAJ_pricing === 'NO PUBLICATION FEES' || (DOAJ_pricing === 0 || DOAJ_pricing === '0'),
//     isFree: DOAJ_pricing === 'No charge',
//     isUnknown: !DOAJ_pricing || DOAJ_pricing === '-' || DOAJ_pricing === '',
//   }

//   if (DOAJ_pricing_info.isFree)
//     DOAJ_pricing = 'No charges'
//   else if (DOAJ_pricing_info.isUnknown)
//     DOAJ_pricing = 'N/A'

//   // HW 沒資料，DOAJ 有資料
//   if (dataFromHW == null && DOAJ_pricing != null) {
//     return {
//       values: null,
//       availableValues: null,
//       DOAJ_pricing,
//       isFree: DOAJ_pricing_info.isFree,
//       isUnknown: DOAJ_pricing_info.isUnknown,
//     }
//   }

//   // HW 和 DOAJ 都有資料
//   const values = [
//     // { currency: 'JPY', value: Number.parseFloat(dataFromHW.JPY) }, // 沒了
//     { currency: 'EUR', value: dataFromHW?.EUR ? dataFromHW.EUR : null },
//     { currency: 'GBP', value: dataFromHW?.GBP ? dataFromHW.GBP : null },
//     { currency: 'USD', value: dataFromHW?.USD ? dataFromHW.USD : null },
//   ]

//   const isFree = DOAJ_pricing
//     ? values.every(e => e.value === 0) && DOAJ_pricing_info.isFree
//     : values.every(e => e.value === 0)

//   const isUnknown = DOAJ_pricing
//     ? values.every(e => Number.isNaN(e.value)) && DOAJ_pricing_info.isUnknown
//     : values.every(e => Number.isNaN(e.value))

//   const availableValues = values
//     .filter((e): e is { currency: string, value: number } => {
//       return e.value != null && !Number.isNaN(e.value)
//     })
//     .sort((a, b) => a.value! - b.value!)

//   return {
//     values,
//     isFree,
//     isUnknown,
//     availableValues,
//     DOAJ_pricing,
//   }
// }

function massagePublicationTrend(data: ResponseData) {
  const {
    JournalInternationalCollaborationYear,
    PublicationYear,
    sumPublicationYear,
  } = data

  const internationalCollaboration = JournalInternationalCollaborationYear.map((e) => {
    const year = e.year
    const count = e.count

    const totalPublicationsOfTheYear = PublicationYear.find(ee => ee.year === year)?.count
    if (!totalPublicationsOfTheYear)
      return null
    const proportion = `${(count / totalPublicationsOfTheYear * 100).toFixed(1)}%`

    return { count, year, proportion }
  })

  return {
    internationalCollaboration,
    normal: PublicationYear,
    total: sumPublicationYear,
  }
}

export function makeLensLink(issn: string) {
  if (!issn) {
    return ''
  }
  return `https://www.lens.org/lens/search/scholar/list?q=source.issn:${issn}`
}

// 把 12345678 變成 1234-5678 的格式
export function toIssnFormat(s: string) {
  const parts = s.split('')
  let issn = ''
  for (let i = 0; i < parts.length; i++) {
    issn += parts[i]
    if (i === 3)
      issn += '-'
  }
  return issn
}

function massageLinks(data: ResponseData): JournalDetail['links'] {
  const { extraInfo } = data

  const links: JournalDetail['links'] = {
    Lens: null,
    SherpaRomeo: null,
    homepage: null,
    DOAJ: null,
    sjr_link: null,
    sinta_link: null,
    j_stage_link: null,
  }

  if (extraInfo == null) {
    return links
  }

  if (data.JournalMeta.Issn) {
    links.Lens = makeLensLink(data.JournalMeta.Issn)
  }

  if (extraInfo.romeo_link) {
    links.SherpaRomeo = extraInfo.romeo_link
  }

  if (extraInfo.homepage && extraInfo.homepage.startsWith('http')) {
    links.homepage = extraInfo.homepage
  }

  // Noel 重抓的，如果有才覆蓋 extraInfo.homepage
  if (extraInfo.sjr_homepages && extraInfo.sjr_homepages.startsWith('http')) {
    links.homepage = extraInfo.sjr_homepages
  }

  if (extraInfo.sjr_how_to_publish_in_this_journal && extraInfo.sjr_how_to_publish_in_this_journal.startsWith('http')) {
    links.sjr_HowToPublishInThisJournal = extraInfo.sjr_how_to_publish_in_this_journal
  }

  if (extraInfo.doaj_link && extraInfo.doaj_link.startsWith('http')) {
    links.DOAJ = extraInfo.doaj_link
  }

  if (extraInfo.sjr_link && extraInfo.sjr_link.startsWith('http')) {
    links.sjr_link = extraInfo.sjr_link
  }

  if (extraInfo.sinta_link && extraInfo.sinta_link.startsWith('http')) {
    links.sinta_link = extraInfo.sinta_link
  }

  if (extraInfo.j_stage_link && extraInfo.j_stage_link.startsWith('http')) {
    links.j_stage_link = extraInfo.j_stage_link
  }

  if (extraInfo.dergipark_link && extraInfo.dergipark_link.startsWith('http')) {
    links.dergipark_link = extraInfo.dergipark_link
  }

  if (extraInfo.trdizin_link && extraInfo.trdizin_link.startsWith('http')) {
    links.trdizin_link = extraInfo.trdizin_link
  }

  if (extraInfo.embed_sjr) {
    links.embed_sjr = extraInfo.embed_sjr
  }

  if (extraInfo.email) {
    links.email = extraInfo.email
  }

  if (extraInfo.kci_link && extraInfo.kci_link.startsWith('http')) {
    links.kci_link = extraInfo.kci_link
  }

  if (extraInfo.scielo_link && extraInfo.scielo_link.startsWith('http')) {
    links.scielo_link = extraInfo.scielo_link
  }

  return links
}

function massageJournalArticles(data: ResponseData['additional_titles']): JournalDetail['journal_articles'] {
  const counterMap = new Map<string, number>()

  const list = data
    .map((e) => {
      e.fields_of_study.forEach((e) => {
        const count = counterMap.get(e)
        counterMap.set(e, count ? count + 1 : 1)
      })

      const hasPressRelease = e.source === 'eurekalert'
      const pressReleaseLink = buildPressReleaseLink(e.pr_id)

      return {
        title: e.title,
        lens_id: e.lens_id,
        fieldsOfStudySet: new Set(e.fields_of_study),
        doi: e.doi,
        pr_id: e.pr_id,
        source: e.source,
        year: e.year,
        hasPressRelease,
        pressReleaseLink,
      }
    })
    .sort((a, b) => {
      // find the largest counter of the fieldsOfStudySet then compare
      const aMax = Math.max(...Array.from(a.fieldsOfStudySet).map(e => counterMap.get(e) ?? 0))
      const bMax = Math.max(...Array.from(b.fieldsOfStudySet).map(e => counterMap.get(e) ?? 0))
      return bMax - aMax
    })

  // order counterMap from largest to smallest
  const fieldsOfStudyCounter = [...counterMap.entries()]
    .map((e) => {
      return {
        name: e[0],
        count: e[1],
      }
    })
    .sort((a, b) => b.count - a.count)

  return {
    list,
    fieldsOfStudyCounter,
  }
}

function buildPressReleaseLink(pr_id: string | null | undefined) {
  if (!pr_id) {
    return null
  }
  return `https://www.eurekalert.org/news-releases/${pr_id}`
}
