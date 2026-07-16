import type {
  ICountry,
  ICountryData,
  ILanguage,
  TContinentCode,
  TCountryCode,
  TLanguageCode,
} from 'countries-list'
import type { CountryDistributionDataset } from './apiGetJournalDetail'
import { getCountryCode, getCountryData } from 'countries-list'
import { z } from 'zod'
import { countryCodeToName } from '@/utils/helper'

type Return = {
  ok: true
  data: {
    internationalCollaborationDistribution: CountryDistributionDataset | null
    publicationOutputByCountryDistribution: CountryDistributionDataset | null
    authorshipByCountryDistribution: CountryDistributionDataset | null
  }
} | {
  ok: false
  reason: 'unknown'
}

const responseCountryDistributionSchema = z.array(z.object({
  country_code: z.string(),
  count: z.number(),
  percentage: z.number(),
})).optional().nullable()

const responseSchema = z.object({
  JournalInternationalCollaboration: responseCountryDistributionSchema,
  TotalPapers: z.number().optional().nullable(),
  // InternationalPapers: z.number(),
  // InternationalCollaborationRatio: z.number().nullable(),

  country_publication_output: z.object({
    countries: responseCountryDistributionSchema,
    total: z.number().optional().nullable(),
  }).optional().nullable(),

  authorship_distribution_by_country: responseCountryDistributionSchema,
  total_unique_authors: z.number().optional().nullable(),
})

type ResponseData = z.infer<typeof responseSchema>

export async function apiGetJournalCountryDistribution(issn: string): Promise<Return> {
  try {
    const response = await axiosInstance<ResponseData>({
      method: 'GET',
      url: `/2025_api_jo/2025/get_international_collaboration_distribution/${issn}`,
    })

    const validSchema = responseSchema.safeParse(response.data)
    console.log('apiGetJournalCountryDistribution', response.data)
    if (validSchema.success) {
      let internationalCollaborationDistribution: CountryDistributionDataset | null = null
      let publicationOutputByCountryDistribution: CountryDistributionDataset | null = null
      let authorshipByCountryDistribution: CountryDistributionDataset | null = null

      if (validSchema.data.JournalInternationalCollaboration
        && validSchema.data.JournalInternationalCollaboration.length > 0
        && validSchema.data.TotalPapers
      ) {
        internationalCollaborationDistribution = {
          list: processCountryDistributionData(validSchema.data.JournalInternationalCollaboration),
          total: validSchema.data.TotalPapers,
        }
      }

      if (validSchema.data.country_publication_output
        && validSchema.data.country_publication_output.countries
        && validSchema.data.country_publication_output.countries.length > 0
        && validSchema.data.country_publication_output.total
      ) {
        publicationOutputByCountryDistribution = {
          list: processCountryDistributionData(validSchema.data.country_publication_output.countries),
          total: validSchema.data.country_publication_output.total,
        }
      }

      if (validSchema.data.authorship_distribution_by_country
        && validSchema.data.authorship_distribution_by_country.length > 0
        && validSchema.data.total_unique_authors
      ) {
        authorshipByCountryDistribution = {
          list: processCountryDistributionData(validSchema.data.authorship_distribution_by_country),
          total: validSchema.data.total_unique_authors,
        }
      }

      return {
        ok: true,
        data: {
          internationalCollaborationDistribution,
          publicationOutputByCountryDistribution,
          authorshipByCountryDistribution,
        },
      }
    }
    else {
      console.error('apiGetJournalCountryDistribution invalid schema', validSchema.error)
    }

    return { ok: false, reason: 'unknown' }
  }
  catch (err) {
    console.error('apiGetJournalCountryDistribution', err)
    return { ok: false, reason: 'unknown' }
  }
}

function processCountryDistributionData(distributionData: z.infer<typeof responseCountryDistributionSchema>) {
  if (!distributionData || distributionData.length === 0) {
    return []
  }

  // console.log('getCountryData(UK)', getCountryData('UK'))
  // console.log('getCountryCode(United Kingdom)', getCountryCode('United Kingdom'))
  // console.log('getCountryData(GB)', getCountryData('GB'))

  return distributionData.map((e) => {
    let countryCode: TCountryCode = e.country_code as TCountryCode
    // @ts-expect-error UK 要轉成 GB
    if (countryCode === 'UK') {
      countryCode = 'GB'
    }

    if (e.country_code.length !== 2) {
      const maybeCountryCode = getCountryCode(e.country_code)
      if (maybeCountryCode) {
        countryCode = maybeCountryCode
      }
      else {
        return null
      }
    }

    const countryData = getCountryData(countryCode)
    if (!countryData) {
      console.error(e.country_code, 'no country data')
    }

    // 因為後端的資料怪怪的，country_code 不一致，所以先用 'countries-list'
    // 不然原本 country_code: z.string().length(2) 固定兩碼然後用 countryCodeToName 就能轉成國家名稱
    return {
      code: countryCode,
      name: countryData.name,
      count: e.count,
      proportion: `${e.percentage.toFixed(2)}%`,
    }
  })
    .filter(e => e !== null)
    .sort((a, b) => {
      if (b.count !== a.count) {
        return b.count - a.count // Primary sort by count (descending)
      }
      return a.name.localeCompare(b.name) // Secondary sort by name (ascending)
    })
}
