import type { SearchResultCategoryList, SearchResultPublisherList } from './apiGetSearchResult'
import axios from 'axios'
import { z } from 'zod'

type Return = {
  ok: true
  data: {
    searchResultList: JournalAdvancedSearchItem[]
    totalResults: number
    searchResultPublisherList: SearchResultPublisherList
    searchResultCategoryList: SearchResultCategoryList
  }
} | {
  ok: false
  reason: 'unknown' | 'canceled'
}

const issnListResponseSchema = z.object({
  issn_list: z.array(z.string()),

  // 這三個不知道幹嘛用的
  // total_results: z.number(),
  // issn_stats: z.array(z.tuple([z.string(), z.number()])),
  // issn_scores: z.array(z.tuple([z.string(), z.number()])),
})

const dataResponseSchema = z.object({
  record: z.object({
    Title: z.string(),
    Issn1: z.string(),
    SJR_Best_Quartile: z.string(),
    Categories: z.string(),
    Publisher: z.string(),
    sum_article: z.number(),
    sum_cited: z.number(),
    CitationMean: z.number(),
    FieldOfStudy: z.array(z.object({
      topic: z.string(),
      count: z.number(),
      percentage: z.number(),
    })),
    openaccess: z.boolean(),
    InternationalCollaboration: z.number().nullable(),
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
    APC: z.object({
      USD: z.number().nullable(),
      EUR: z.number().nullable(),
      GBP: z.number().nullable(),
    }),
    references_count: z.number(),
  }).array(),
  publishers: z.object({
    publisher: z.string(),
    count: z.number(),
  }).array(),
  categories: z.object({
    category: z.string(),
    count: z.number(),
  }).array(),
  totalNumber: z.number(),
  totalNumber2: z.number(),
})

type ResponseData = z.infer<typeof dataResponseSchema>

export interface JournalAdvancedSearchItem {
  title: string
  isOpenAccess: boolean
  issn: string
  publisher: string
  totalArticles: number
  totalCited: number
  citationMean: string
  internationalCollaborationRate: string
  categories: Array<{
    name: string
    quartile: string | null
  }>
  sjrBestQuartile: string
  fieldsOfStudy: Array<{
    topic: string
    count: number
    percentage: number
  }>
  top5FieldsOfStudyName: Array<string>
  link_to_Lens: string
  formattedIssn: string
  warningInfo: ResponseData['record'][number]['warning']
  APC: Array<{
    label: string
    fee: number | null
    symbol: string
  }>
  totalReferencesCount: number
}

const { abortThenCreateNewSignal } = useAbortControl()

export async function apiGetAdvancedSearchResult(text: string): Promise<Return> {
  try {
    // example return
    // const testExample = true
    // if (testExample) {
    //   const { dataResponse, issnListResponse } = exampleResponse()
    //   console.log('return test data')
    //   return {
    //     ok: true,
    //     data: {
    //       searchResultList: dataResponse.record.map(massageJournalSearchItem),
    //       totalResults: dataResponse.totalNumber,
    //       searchResultPublisherList: messageSearchResultPublisherList(dataResponse.publishers),
    //       searchResultCategoryList: messageSearchResultCategoryList(dataResponse.categories),
    //     },
    //   }
    // }

    const response1 = await axiosInstance<z.infer<typeof issnListResponseSchema>>({
      method: 'GET',
      url: `/2025_api_jo/2025/search_abstract`,
      params: {
        query: text,
        size: 20,
        search_type: 'abstract',
      },
      signal: abortThenCreateNewSignal('apiGetAdvancedSearchResult'),
    })

    const parsedResponse1 = issnListResponseSchema.safeParse(response1.data)
    console.log('apiGetAdvancedSearchResult search_abstract', parsedResponse1)
    if (!parsedResponse1.success) {
      console.error('apiGetAdvancedSearchResult issnListResponseSchema issues', parsedResponse1.error.issues)
      return { ok: false, reason: 'unknown' }
    }

    const response2 = await axiosInstance<ResponseData>({
      method: 'POST',
      url: `/get_journal_records`,
      data: parsedResponse1.data.issn_list,
      signal: abortThenCreateNewSignal('apiGetAdvancedSearchResult'),
    })

    const parsedResponse2 = dataResponseSchema.safeParse(response2.data)
    console.log('apiGetAdvancedSearchResult get_journal_records', parsedResponse2)
    if (!parsedResponse2.success) {
      console.error('apiGetAdvancedSearchResult dataResponseSchema issues', parsedResponse2.error.issues)
      return { ok: false, reason: 'unknown' }
    }

    return {
      ok: true,
      data: {
        searchResultList: parsedResponse2.data.record.map(massageJournalSearchItem),
        totalResults: parsedResponse2.data.totalNumber,
        searchResultPublisherList: messageSearchResultPublisherList(parsedResponse2.data.publishers),
        searchResultCategoryList: messageSearchResultCategoryList(parsedResponse2.data.categories),
      },
    }
  }
  catch (err) {
    if (axios.isCancel(err))
      return { ok: false, reason: 'canceled' }

    console.error('apiGetAdvancedSearchResult', err)
    return { ok: false, reason: 'unknown' }
  }
}

function massageJournalSearchItem(data: ResponseData['record'][number]): JournalAdvancedSearchItem {
  return {
    title: data.Title,
    isOpenAccess: data.openaccess,
    issn: data.Issn1,
    publisher: data.Publisher,
    totalArticles: data.sum_article,
    totalCited: data.sum_cited,
    citationMean: (data.CitationMean).toFixed(1),
    internationalCollaborationRate: massageInternationalCollaborationRate(data),
    categories: massageItemCategories(data.Categories),
    sjrBestQuartile: data.SJR_Best_Quartile,
    fieldsOfStudy: data.FieldOfStudy,
    top5FieldsOfStudyName: data.FieldOfStudy.slice(0, 5).map(e => e.topic),
    link_to_Lens: makeLensLink(data.Issn1),
    formattedIssn: toIssnFormat(data.Issn1),
    warningInfo: data.warning,
    APC: massageAPC(data),
    totalReferencesCount: data.references_count,

  }
}

function massageInternationalCollaborationRate(data: ResponseData['record'][number]) {
  const { InternationalCollaboration } = data
  return InternationalCollaboration ? (InternationalCollaboration * 100).toFixed(1) : 'N/A'
}

function messageSearchResultPublisherList(data: ResponseData['publishers']) {
  return data.map((entry) => {
    return { name: entry.publisher, count: entry.count }
  })
}

function messageSearchResultCategoryList(data: ResponseData['categories']) {
  return data.map((entry) => {
    return { name: entry.category, count: entry.count }
  })
}

function massageAPC(data: ResponseData['record'][number]): JournalAdvancedSearchItem['APC'] {
  const { APC } = data

  const result: JournalAdvancedSearchItem['APC'] = [
    { label: 'USD', fee: APC.USD, symbol: '$' },
    { label: 'EUR', fee: APC.EUR, symbol: '€' },
    { label: 'GBP', fee: APC.GBP, symbol: '£' },
  ]

  return result
}

const issnListResponse = {
  total_results: 10000,
  issn_list: [
    '20329407',
    '07384602',
    '17936403',
    '19994893',
    '15580857',
    '21606463',
    '17936403',
    '00076813',
    '01641212',
    '10994300',
  ],
  issn_stats: [
    [
      '17936403',
      2,
    ],
    [
      '20329407',
      1,
    ],
    [
      '07384602',
      1,
    ],
    [
      '19994893',
      1,
    ],
    [
      '15580857',
      1,
    ],
    [
      '21606463',
      1,
    ],
    [
      '00076813',
      1,
    ],
    [
      '01641212',
      1,
    ],
    [
      '10994300',
      1,
    ],
  ],
  issn_scores: [
    [
      '20329407',
      20.909729,
    ],
    [
      '07384602',
      20.81432,
    ],
    [
      '19994893',
      20.338186,
    ],
    [
      '15580857',
      20.162674,
    ],
    [
      '21606463',
      20.110977,
    ],
    [
      '17936403',
      19.952187,
    ],
    [
      '00076813',
      19.874279,
    ],
    [
      '01641212',
      19.84311,
    ],
    [
      '10994300',
      19.838406,
    ],
  ],
}

const dataResponse = {
  record: [
    {
      Title: 'International Journal of Software Engineering and Knowledge Engineering',
      Issn1: '17936403',
      SJR_Best_Quartile: 'Q3',
      Categories: 'Computer Graphics and Computer-Aided Design (Q3); Computer Networks and Communications (Q3); Artificial Intelligence (Q4); Software (Q4)',
      Publisher: 'World Scientific Publishing Co. Pte Ltd',
      openaccess: true,
      InternationalCollaboration: 0.15223880597014924,
      sum_article: 477,
      sum_cited: 1316,
      CitationMean: 2.758909853249476,
      FieldOfStudy: [
        {
          topic: 'Computer science',
          count: 433,
          percentage: 0.0885,
        },
        {
          topic: 'Programming language',
          count: 156,
          percentage: 0.0319,
        },
        {
          topic: 'Artificial intelligence',
          count: 155,
          percentage: 0.0317,
        },
        {
          topic: 'Software',
          count: 127,
          percentage: 0.026,
        },
        {
          topic: 'Software engineering',
          count: 113,
          percentage: 0.0231,
        },
      ],
      warning: null,
      languages: [
        'en',
        'af',
        'ja',
        'de',
        'ko',
        'it',
        'es',
      ],
      APC: {
        USD: null,
        EUR: null,
        GBP: null,
      },
    },
    {
      Title: 'EAI Endorsed Transactions on Scalable Information Systems',
      Issn1: '20329407',
      SJR_Best_Quartile: 'Q2',
      Categories: 'Information Systems and Management (Q2); Computer Networks and Communications (Q3); Computer Science Applications (Q3); Hardware and Architecture (Q3); Information Systems (Q3); Software (Q3)',
      Publisher: 'European Alliance for Innovation',
      openaccess: true,
      InternationalCollaboration: 0.12455516014234876,
      sum_article: 340,
      sum_cited: 321,
      CitationMean: 0.9441176470588235,
      FieldOfStudy: [
        {
          topic: 'Computer science',
          count: 329,
          percentage: 0.0722,
        },
        {
          topic: 'Artificial intelligence',
          count: 162,
          percentage: 0.0356,
        },
        {
          topic: 'Engineering',
          count: 94,
          percentage: 0.0206,
        },
        {
          topic: 'Mathematics',
          count: 83,
          percentage: 0.0182,
        },
        {
          topic: 'Machine learning',
          count: 76,
          percentage: 0.0167,
        },
      ],
      warning: null,
      languages: [
        'en',
      ],
      APC: {
        USD: null,
        EUR: null,
        GBP: null,
      },
    },
    {
      Title: 'AI Magazine',
      Issn1: '07384602',
      SJR_Best_Quartile: 'Q3',
      Categories: 'Artificial Intelligence (Q3)',
      Publisher: 'John Wiley and Sons Inc.',
      openaccess: true,
      InternationalCollaboration: 0.2054794520547945,
      sum_article: 319,
      sum_cited: 1560,
      CitationMean: 4.890282131661442,
      FieldOfStudy: [
        {
          topic: 'Computer science',
          count: 240,
          percentage: 0.0765,
        },
        {
          topic: 'Artificial intelligence',
          count: 141,
          percentage: 0.0449,
        },
        {
          topic: 'Engineering',
          count: 120,
          percentage: 0.0382,
        },
        {
          topic: 'Data science',
          count: 65,
          percentage: 0.0207,
        },
        {
          topic: 'Psychology',
          count: 64,
          percentage: 0.0204,
        },
      ],
      warning: null,
      languages: [
        'en',
        'no',
        'it',
        'es',
        'fr',
      ],
      APC: {
        USD: null,
        EUR: null,
        GBP: null,
      },
    },
  ],
  categories: [
    {
      category: 'Artificial Intelligence',
      count: 2,
    },
    {
      category: 'Computer Networks and Communications',
      count: 2,
    },
    {
      category: 'Software',
      count: 2,
    },
    {
      category: 'Computer Graphics and Computer-Aided Design',
      count: 1,
    },
    {
      category: 'Information Systems and Management',
      count: 1,
    },
    {
      category: 'Computer Science Applications',
      count: 1,
    },
    {
      category: 'Hardware and Architecture',
      count: 1,
    },
    {
      category: 'Information Systems',
      count: 1,
    },
  ],
  publishers: [
    {
      publisher: 'John Wiley and Sons Inc.',
      count: 1,
    },
    {
      publisher: 'World Scientific Publishing Co. Pte Ltd',
      count: 1,
    },
    {
      publisher: 'European Alliance for Innovation',
      count: 1,
    },
  ],
  totalNumber: 3,
  totalNumber2: 3,
}

function exampleResponse() {
  const issnListResponse = {
    total_results: 10000,
    issn_list: [
      '20329407',
      '07384602',
      '17936403',
      '19994893',
      '15580857',
      '21606463',
      '17936403',
      '00076813',
      '01641212',
      '10994300',
    ],
    issn_stats: [
      [
        '17936403',
        2,
      ],
      [
        '20329407',
        1,
      ],
      [
        '07384602',
        1,
      ],
      [
        '19994893',
        1,
      ],
      [
        '15580857',
        1,
      ],
      [
        '21606463',
        1,
      ],
      [
        '00076813',
        1,
      ],
      [
        '01641212',
        1,
      ],
      [
        '10994300',
        1,
      ],
    ],
    issn_scores: [
      [
        '20329407',
        20.909729,
      ],
      [
        '07384602',
        20.81432,
      ],
      [
        '19994893',
        20.338186,
      ],
      [
        '15580857',
        20.162674,
      ],
      [
        '21606463',
        20.110977,
      ],
      [
        '17936403',
        19.952187,
      ],
      [
        '00076813',
        19.874279,
      ],
      [
        '01641212',
        19.84311,
      ],
      [
        '10994300',
        19.838406,
      ],
    ],
  }

  const dataResponse = {
    record: [
      {
        Title: 'International Journal of Software Engineering and Knowledge Engineering',
        Issn1: '17936403',
        SJR_Best_Quartile: 'Q3',
        Categories: 'Computer Graphics and Computer-Aided Design (Q3); Computer Networks and Communications (Q3); Artificial Intelligence (Q4); Software (Q4)',
        Publisher: 'World Scientific Publishing Co. Pte Ltd',
        openaccess: true,
        InternationalCollaboration: 0.15223880597014924,
        sum_article: 477,
        sum_cited: 1316,
        CitationMean: 2.758909853249476,
        FieldOfStudy: [
          {
            topic: 'Computer science',
            count: 433,
            percentage: 0.0885,
          },
          {
            topic: 'Programming language',
            count: 156,
            percentage: 0.0319,
          },
          {
            topic: 'Artificial intelligence',
            count: 155,
            percentage: 0.0317,
          },
          {
            topic: 'Software',
            count: 127,
            percentage: 0.026,
          },
          {
            topic: 'Software engineering',
            count: 113,
            percentage: 0.0231,
          },
        ],
        warning: null,
        languages: [
          'en',
          'af',
          'ja',
          'de',
          'ko',
          'it',
          'es',
        ],
        APC: {
          USD: 1000,
          EUR: 2000,
          GBP: 3000,
        },
      },
      {
        Title: 'EAI Endorsed Transactions on Scalable Information Systems',
        Issn1: '20329407',
        SJR_Best_Quartile: 'Q2',
        Categories: 'Information Systems and Management (Q2); Computer Networks and Communications (Q3); Computer Science Applications (Q3); Hardware and Architecture (Q3); Information Systems (Q3); Software (Q3)',
        Publisher: 'European Alliance for Innovation',
        openaccess: true,
        InternationalCollaboration: 0.12455516014234876,
        sum_article: 340,
        sum_cited: 321,
        CitationMean: 0.9441176470588235,
        FieldOfStudy: [
          {
            topic: 'Computer science',
            count: 329,
            percentage: 0.0722,
          },
          {
            topic: 'Artificial intelligence',
            count: 162,
            percentage: 0.0356,
          },
          {
            topic: 'Engineering',
            count: 94,
            percentage: 0.0206,
          },
          {
            topic: 'Mathematics',
            count: 83,
            percentage: 0.0182,
          },
          {
            topic: 'Machine learning',
            count: 76,
            percentage: 0.0167,
          },
        ],
        warning: null,
        languages: [
          'en',
        ],
        APC: {
          USD: null,
          EUR: null,
          GBP: null,
        },
      },
      {
        Title: 'AI Magazine',
        Issn1: '07384602',
        SJR_Best_Quartile: 'Q3',
        Categories: 'Artificial Intelligence (Q3)',
        Publisher: 'John Wiley and Sons Inc.',
        openaccess: true,
        InternationalCollaboration: 0.2054794520547945,
        sum_article: 319,
        sum_cited: 1560,
        CitationMean: 4.890282131661442,
        FieldOfStudy: [
          {
            topic: 'Computer science',
            count: 240,
            percentage: 0.0765,
          },
          {
            topic: 'Artificial intelligence',
            count: 141,
            percentage: 0.0449,
          },
          {
            topic: 'Engineering',
            count: 120,
            percentage: 0.0382,
          },
          {
            topic: 'Data science',
            count: 65,
            percentage: 0.0207,
          },
          {
            topic: 'Psychology',
            count: 64,
            percentage: 0.0204,
          },
        ],
        warning: null,
        languages: [
          'en',
          'no',
          'it',
          'es',
          'fr',
        ],
        APC: {
          USD: null,
          EUR: null,
          GBP: null,
        },
      },
    ],
    categories: [
      {
        category: 'Artificial Intelligence',
        count: 2,
      },
      {
        category: 'Computer Networks and Communications',
        count: 2,
      },
      {
        category: 'Software',
        count: 2,
      },
      {
        category: 'Computer Graphics and Computer-Aided Design',
        count: 1,
      },
      {
        category: 'Information Systems and Management',
        count: 1,
      },
      {
        category: 'Computer Science Applications',
        count: 1,
      },
      {
        category: 'Hardware and Architecture',
        count: 1,
      },
      {
        category: 'Information Systems',
        count: 1,
      },
    ],
    publishers: [
      {
        publisher: 'John Wiley and Sons Inc.',
        count: 1,
      },
      {
        publisher: 'World Scientific Publishing Co. Pte Ltd',
        count: 1,
      },
      {
        publisher: 'European Alliance for Innovation',
        count: 1,
      },
    ],
    totalNumber: 3,
    totalNumber2: 3,
  }

  return {
    issnListResponse,
    dataResponse,
  }
}
