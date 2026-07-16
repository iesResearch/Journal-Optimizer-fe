<script setup>
import logoPng from '../assets/logo/ies-100px.png'
import logoWebp from '../assets/logo/ies-100px.webp'
</script>

<template>
  <div class="bg py-16">
    <div class="mx-auto max-w-2xl rounded-lg bg-white bg-opacity-85 p-8 space-y-6">
      <h1 class="text-2xl uppercase">
        About us
      </h1>

      <p class="mb-4">
        <span class="font-semibold">Journal Optimizer (JO)</span> is a free,
        researcher-friendly tool designed to help authors find the most suitable
        journals for publishing their work. By integrating multiple indicators and
        rich contextual information into a single platform, JO enables researchers
        to make more confident and informed submission decisions.
      </p>

      <p class="mb-4">
        JO features over 26,000 journals ranked by the
        <span class="font-semibold">Scimago Journal Rank (SJR) 2023</span>, and draws on
        trusted data sources with permission or agreement, including:
      </p>

      <ul class="mb-4 list-disc list-inside">
        <li>
          <span class="font-semibold">SJR</span> (Scopus-based journal rankings)
        </li>
        <li>
          <span class="font-semibold">Lens.org</span> (frequently updated article-level
          data)
        </li>
        <li>
          <span class="font-semibold">DOAJ</span> (Directory of Open Access Journals)
        </li>
      </ul>

      <p class="mb-4">
        To provide further transparency and journal-level insights, JO also links out
        to resources such as
        <span class="font-semibold">
          Sherpa Romeo, publishers' websites, and national journal repositories.</span>
        These links allow users to access the most current policies and details
        directly from the source.
      </p>

      <p class="mb-4">
        What sets JO apart is not only its integrated view of journal metrics, but
        also its
        <span class="font-semibold">value-added features</span>, such as:
      </p>

      <ul class="mb-4 list-disc list-inside">
        <li>
          <span class="font-semibold">Internationalization indicators</span> (e.g.,
          international co-authorship, author country distribution)
        </li>
        <li>
          <span class="font-semibold">Journal Spotlights</span>, which highlight
          editorial scope, outreach activities, and impact stories from featured
          journals
        </li>
      </ul>

      <p class="mb-4">
        We are continuously expanding our coverage and improving the user experience
        to support the global research community whether you're a first-time author,
        a research strategist, or a journal publisher.
      </p>

      <p class="font-semibold">
        Start exploring Journal Optimizer today and discover journals that best match
        your research goals!
      </p>

      <p>
        For any suggestion or comments, please contact us via
        <a href="mailto: ies.sales@igroupnet.com" class="text-light-blue-500 underline">
          ies.sales@igroupnet.com
        </a>
      </p>
      <div class="flex justify-end">
        <a href="https://iesresearch.solutions/" target="_blank">
          <picture>
            <source :srcset="logoWebp">
            <img width="100" height="100" :src="logoPng" alt="ies logo">
          </picture>
        </a>
      </div>
    </div>
  </div>
</template>
