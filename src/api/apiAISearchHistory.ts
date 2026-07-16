import axios from 'axios'
import { z } from 'zod'
import { axiosInstance } from './index'

type Return = {
  ok: true
  data: {
    searchHistoryList: AISearchHistoryItem[]
    totalItems: number
    page: number
    pageSize: number
    totalPages: number
  }
} | {
  ok: false
  reason: 'unknown' | '404'
}

const responseSchema = z.object({
  items: z.array(z.object({
    id: z.string(),
    user_id: z.string(),
    query: z.string(),
    timestamp: z.string(),
    result_count: z.number(),
    search_params: z.object({
      size: z.number(),
      search_type: z.string(),
    }),
    ip_address: z.string(),
    full_response: z.string(),
    issn_list: z.array(z.string()),
  })),
  total: z.number(),
  page: z.number(),
  page_size: z.number(),
  total_pages: z.number(),
})

export interface AISearchHistoryItem {
  id: string
  user_id: string
  query: string
  timestamp: string
  result_count: number
  search_params: {
    size: number
    search_type: string
  }
  full_response: string
  issn_list: string[]
}

type ResponseData = z.infer<typeof responseSchema>

export async function apiAISearchHistory(
  page: number,
  pageSize: number = 20,
): Promise<Return> {
  try {
    const response = await axiosInstance<ResponseData>({
      method: 'GET',
      url: `/ai_api/api/search-history`,
      params: {
        page,
        page_size: pageSize,
      },
    })

    const parsedSchema = responseSchema.safeParse(response.data)
    if (parsedSchema.success !== true) {
      console.error('apiAISearchHistory schema issues', parsedSchema.error.issues)
      return { ok: false, reason: 'unknown' }
    }

    // handle response data
    const searchHistoryList = parsedSchema.data.items.map(item => ({
      id: item.id,
      user_id: item.user_id,
      query: item.query,
      timestamp: item.timestamp,
      result_count: item.result_count,
      search_params: item.search_params,
      full_response: item.full_response,
      issn_list: item.issn_list,
    }))

    return {
      ok: true,
      data: {
        searchHistoryList,
        totalItems: parsedSchema.data.total,
        page: parsedSchema.data.page,
        pageSize: parsedSchema.data.page_size,
        totalPages: parsedSchema.data.total_pages,
      },
    }
  }
  catch (err) {
    // handle status code 400+
    if (axios.isAxiosError(err)) {
      if (err.response?.status === 404) {
        return { ok: false, reason: '404' }
      }
      // handle error
    }

    console.error('apiAISearchHistory', err)
    return { ok: false, reason: 'unknown' }
  }
}

const _apiTemplate_response1 = {
  items: [
    {
      full_response: '# Journals About Monkeys\n\nBased on our knowledge base, I found several journals that publish research about monkeys and primates. Here are the key ones:\n\n## 1. **ISSN: 0032-8332** (Primary Primate Research Journal)\nThis journal regularly publishes articles on monkey behavior, ecology, and biology, including recent 2024 publications such as:\n- "Owl Monkeys: Biology, Adaptive Radiation, and Behavioral Ecology of the Only Nocturnal Primate in the Americas"\n- "Rushing for \'burned\' food: Why and how does a group of patas monkeys reach freshly burned areas?"\n- "Mantled howler monkeys (Alouatta palliata) show no preferential hand use in two self-directed behaviors"\n- "Population differences in putty-nosed monkey (Cercopithecus nictitans) call order"\n\n**Research Fields:** Primate Biology, Animal Ecology, Zoology, Habitat Studies\n\n📌 **Explore more details:** [https://jo.igroupnet.com/jo/journalDetail/00328332](https://jo.igroupnet.com/jo/journalDetail/00328332)\n\n## 2. **ISSN: 1573-8604** (Zoology & Animal Studies)\nPublishes research on animal microbiota and health, including:\n- "Characterization of the Oral Microbiota in Captive Sichuan Golden Snub-nosed Monkeys"\n\n📌 **Explore more details:** [https://jo.igroupnet.com/jo/journalDetail/15738604](https://jo.igroupnet.com/jo/journalDetail/15738604)\n\n## 3. **ISSN: 1096-1208** (Biology & Microbiology)\nCovers biological research including:\n- "First report of Streptococcus agalactiae isolated from a healthy captive Sichuan golden snub-nosed monkey"\n\n📌 **Explore more details:** [https://jo.igroupnet.com/jo/journalDetail/10961208](https://jo.igroupnet.com/jo/journalDetail/10961208)\n\n---\n\n**For comprehensive journal search and more detailed information, please visit our journal platform:** [https://jo.igroupnet.com/jo/](https://jo.igroupnet.com/jo/)',
      id: '21cb7300-6324-455e-933b-fa8b017d3213',
      ip_address: '127.0.0.1',
      issn_list: [
        '0032-8332',
        '1573-8604',
        '1096-1208',
      ],
      query: 'what journals are about monkeys',
      result_count: 3,
      search_params: {
        search_type: 'ai_query_stream',
        size: 3,
      },
      timestamp: '2025-11-18T06:40:50.767005',
      user_id: '33f9c7d2-a9d7-46a0-94b2-5fd3724b9c98',
    },
    {
      full_response: '# Journals About Monkeys\n\nBased on our knowledge base, here are the journals that publish research about monkeys:\n\n## 1. **ISSN: 0032-8332** (Primary Primate Research Journal)\nThis journal publishes extensive research on primates, including:\n- Owl monkeys and their behavioral ecology\n- Patas monkeys and their foraging behavior\n- Mantled howler monkeys and hand preference studies\n- Various primate behavioral and ecological studies\n\n**Recent articles (2024):**\n- "Owl Monkeys: Biology, Adaptive Radiation, and Behavioral Ecology"\n- "Rushing for \'burned\' food: Why and how does a group of patas monkeys reach freshly burned areas?"\n- "Mantled howler monkeys (Alouatta palliata) show no preferential hand use in two self-directed behaviors"\n\n📌 **View details:** [https://jo.igroupnet.com/jo/journalDetail/00328332](https://jo.igroupnet.com/jo/journalDetail/00328332)\n\n---\n\n## 2. **ISSN: 1534-7362** (Computer Science & Animal Behavior)\nPublishes interdisciplinary research including:\n- "Macaque monkeys follow gaze cues of human avatars" (2024)\n- **Open Access:** Yes (Gold OA, CC BY license)\n\n📌 **View details:** [https://jo.igroupnet.com/jo/journalDetail/15347362](https://jo.igroupnet.com/jo/journalDetail/15347362)\n\n---\n\n## 3. **ISSN: 1573-8604** (Zoology & Animal Biology)\nFocuses on animal health and biology:\n- "Characterization of the Oral Microbiota in Captive Sichuan Golden Snub-nosed Monkeys" (2023)\n\n📌 **View details:** [https://jo.igroupnet.com/jo/journalDetail/15738604](https://jo.igroupnet.com/jo/journalDetail/15738604)\n\n---\n\n## 4. **ISSN: 1096-1208** (Biology & Microbiology)\nPublishes veterinary and biological research:\n- "First report of Streptococcus agalactiae isolated from a healthy captive Sichuan golden snub-nosed monkey" (2024)\n\n📌 **View details:** [https://jo.igroupnet.com/jo/journalDetail/10961208](https://jo.igroupnet.com/jo/journalDetail/10961208)\n\n---\n\n## 5. **ISSN: 2364-3715** (Geography & Evolution)\nIncludes evolutionary studies:\n- "Book review: New World Monkeys. The Evolutionary Odyssey" (2021)\n- **Open Access:** Yes (Gold OA, CC BY license)\n\n📌 **View details:** [https://jo.igroupnet.com/jo/journalDetail/23634715](https://jo.igroupnet.com/jo/journalDetail/23634715)\n\n---\n\n**For more comprehensive search and detailed information about monkey-related journals, please visit our journal platform:** [https://jo.igroupnet.com/jo/](https://jo.igroupnet.com/jo/)',
      id: '1067f264-5870-4374-9f5d-9536e5f20b38',
      ip_address: '127.0.0.1',
      issn_list: [
        '0032-8332',
        '1534-7362',
        '1573-8604',
        '1096-1208',
        '2364-3715',
      ],
      query: 'what journals are about monkeys',
      result_count: 5,
      search_params: {
        search_type: 'ai_query_stream',
        size: 5,
      },
      timestamp: '2025-11-18T06:21:12.627755',
      user_id: '33f9c7d2-a9d7-46a0-94b2-5fd3724b9c98',
    },
    {
      full_response: '# Journals About Monkeys\n\nBased on our knowledge base, I found several journals that publish research about monkeys and primates. Here are the key ones:\n\n## 1. **ISSN: 0032-8332** (Primary Primate Research Journal)\nThis journal regularly publishes articles on monkey behavior, ecology, and biology, including recent 2024 articles on:\n- Owl monkeys (nocturnal primates)\n- Patas monkeys and their foraging behavior\n- Mantled howler monkeys and hand preference studies\n- Putty-nosed monkeys and communication patterns\n\n**Access our platform:** [https://jo.igroupnet.com/jo/journalDetail/00328332](https://jo.igroupnet.com/jo/journalDetail/00328332)\n\n## 2. **ISSN: 1573-8604** (Zoology & Animal Research)\nPublishes research on primate microbiota and health, including studies on:\n- Sichuan golden snub-nosed monkeys oral microbiota\n\n**Access our platform:** [https://jo.igroupnet.com/jo/journalDetail/15738604](https://jo.igroupnet.com/jo/journalDetail/15738604)\n\n## 3. **ISSN: 1096-1208** (Biology & Microbiology)\nCovers primate health and disease research, including:\n- Bacterial infections in captive primates\n\n**Access our platform:** [https://jo.igroupnet.com/jo/journalDetail/10961208](https://jo.igroupnet.com/jo/journalDetail/10961208)\n\n## 4. **ISSN: 2363-4715** (Geography & Evolution)\nPublishes reviews on primate evolution and biodiversity\n\n**Access our platform:** [https://jo.igroupnet.com/jo/journalDetail/23634715](https://jo.igroupnet.com/jo/journalDetail/23634715)\n\nFor more detailed information about these journals and to search for specific monkey-related topics, please visit our journal platform: **[https://jo.igroupnet.com/jo/](https://jo.igroupnet.com/jo/)**',
      id: 'a58d80e9-a205-469b-85c5-05bf24e257ce',
      ip_address: '127.0.0.1',
      issn_list: [
        '0032-8332',
        '1573-8604',
        '1096-1208',
        '2363-4715',
      ],
      query: 'what journals are about monkeys',
      result_count: 4,
      search_params: {
        search_type: 'ai_query_stream',
        size: 4,
      },
      timestamp: '2025-11-18T03:35:40.779738',
      user_id: '33f9c7d2-a9d7-46a0-94b2-5fd3724b9c98',
    },
    {
      full_response: '# Journals About Monkeys\n\nBased on our knowledge base, here are the journals that publish research about monkeys:\n\n## 1. **American Journal of Physical Anthropology** (ISSN: 0002-9483)\n- **Focus**: Primate biology, behavior, and ecology\n- **Recent Articles**: \n  - "Owl Monkeys: Biology, Adaptive Radiation, and Behavioral Ecology of the Only Nocturnal Primate in the Americas" (2024)\n  - "Rushing for \'burned\' food: Why and how does a group of patas monkeys reach freshly burned areas?" (2024)\n  - "Mantled howler monkeys show no preferential hand use in two self-directed behaviors" (2024)\n\n## 2. **Zoological Research** (ISSN: 1673-8604)\n- **Focus**: Zoology and animal research\n- **Recent Articles**:\n  - "Characterization of the Oral Microbiota in Captive Sichuan Golden Snub-nosed Monkeys" (2023)\n\n## 3. **Veterinary Microbiology** (ISSN: 0378-1135)\n- **Focus**: Microbiology and animal health\n- **Recent Articles**:\n  - "First report of Streptococcus agalactiae isolated from a healthy captive Sichuan golden snub-nosed monkey" (2024)\n\n## 4. **Integrative Zoology** (ISSN: 1749-4877)\n- **Focus**: Conservation and zoology\n- **Recent Articles**:\n  - "Population and conservation status of a transboundary group of black snub-nosed monkeys between China and Myanmar" (2022)\n\n---\n\nFor more detailed information about these journals and to explore additional primate-related publications, please visit our journal platform: **[https://jo.igroupnet.com/jo/](https://jo.igroupnet.com/jo/)**',
      id: '6b6126b8-d9f1-489c-a4e0-271d4a512511',
      ip_address: '127.0.0.1',
      issn_list: [
        '0002-9483',
        '1673-8604',
        '0378-1135',
        '1749-4877',
      ],
      query: 'what journals are about monkeys',
      result_count: 4,
      search_params: {
        search_type: 'ai_query_stream',
        size: 4,
      },
      timestamp: '2025-11-18T03:00:58.917774',
      user_id: '33f9c7d2-a9d7-46a0-94b2-5fd3724b9c98',
    },
    {
      full_response: '# Journals About Monkeys\n\nBased on our knowledge base, here are the journals that publish research about monkeys:\n\n## 1. **American Journal of Physical Anthropology** (ISSN: 0002-9483)\n- **Field:** Primate Research\n- **Focus:** Publishes articles on primate biology, behavior, and ecology\n- **Recent Articles:** \n  - "Owl Monkeys: Biology, Adaptive Radiation, and Behavioral Ecology of the Only Nocturnal Primate in the Americas" (2024)\n  - "Rushing for \'burned\' food: Why and how does a group of patas monkeys reach freshly burned areas?" (2024)\n  - "Mantled howler monkeys show no preferential hand use in two self-directed behaviors" (2024)\n\n**View details:** [https://jo.igroupnet.com/jo/journalDetail/00328332](https://jo.igroupnet.com/jo/journalDetail/00328332)\n\n---\n\n## 2. **Animal Behavior & Cognition Journals** (ISSN: 1534-7362)\n- **Field:** Computer Science & Animal Behavior\n- **Focus:** Includes research on primate cognition and human-animal interaction\n- **Recent Articles:**\n  - "Macaque monkeys follow gaze cues of human avatars" (2024)\n  - **Open Access:** Yes (Gold OA)\n\n**View details:** [https://jo.igroupnet.com/jo/journalDetail/15347362](https://jo.igroupnet.com/jo/journalDetail/15347362)\n\n---\n\n## 3. **Zoology & Wildlife Journals** (ISSN: 1573-8604)\n- **Field:** Zoology\n- **Focus:** Animal biology and microbiota studies\n- **Recent Articles:**\n  - "Characterization of the Oral Microbiota in Captive Sichuan Golden Snub-nosed Monkeys" (2023)\n\n**View details:** [https://jo.igroupnet.com/jo/journalDetail/15738604](https://jo.igroupnet.com/jo/journalDetail/15738604)\n\n---\n\n## 4. **Ecology & Forestry Journals** (ISSN: 2618-4788)\n- **Field:** Ecology & Forestry\n- **Focus:** Primate behavior in natural and peri-urban environments\n- **Recent Articles:**\n  - "Consumption of muscovy duck eggs by brown capuchin monkeys in a peri-urban forest in the Amazon" (2023)\n  - **Open Access:** Yes (Hybrid, CC-BY-NC)\n\n**View details:** [https://jo.igroupnet.com/jo/journalDetail/26184788](https://jo.igroupnet.com/jo/journalDetail/26184788)\n\n---\n\nFor more comprehensive search results and detailed journal information, please visit our journal platform: **[https://jo.igroupnet.com/jo/](https://jo.igroupnet.com/jo/)**',
      id: '28ac965c-24ac-4460-8276-53abed0b5585',
      ip_address: '127.0.0.1',
      issn_list: [],
      query: 'what journals are about monkeys',
      result_count: 4,
      search_params: {
        search_type: 'ai_query_stream',
        size: 4,
      },
      timestamp: '2025-11-18T02:57:31.333769',
      user_id: '33f9c7d2-a9d7-46a0-94b2-5fd3724b9c98',
    },
    {
      full_response: '',
      id: 'c6e9369f-d3a4-4a2b-beff-451a2a5d21a1',
      ip_address: '127.0.0.1',
      issn_list: [],
      query: 'what journals are about monkeys',
      result_count: 3,
      search_params: {
        search_type: 'ai_query_stream',
        size: 3,
      },
      timestamp: '2025-11-18T02:44:17.092583',
      user_id: '33f9c7d2-a9d7-46a0-94b2-5fd3724b9c98',
    },
    {
      full_response: '',
      id: '1f183111-4917-450a-8921-ade48cd76dde',
      ip_address: '127.0.0.1',
      issn_list: [],
      query: 'what journals are about monkeys',
      result_count: 4,
      search_params: {
        search_type: 'ai_query_stream',
        size: 4,
      },
      timestamp: '2025-11-18T02:43:51.932661',
      user_id: '33f9c7d2-a9d7-46a0-94b2-5fd3724b9c98',
    },
    {
      full_response: '',
      id: '44a0da94-6115-4cba-b047-01e7860433fd',
      ip_address: '127.0.0.1',
      issn_list: [],
      query: 'what journals are about monkeys',
      result_count: 3,
      search_params: {
        search_type: 'ai_query_stream',
        size: 3,
      },
      timestamp: '2025-11-18T02:37:42.768536',
      user_id: '33f9c7d2-a9d7-46a0-94b2-5fd3724b9c98',
    },
  ],
  page: 1,
  page_size: 20,
  total: 8,
  total_pages: 1,
}
