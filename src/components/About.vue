<script setup>
import logoPng from '../assets/logo/ies-100px.png'
import logoWebp from '../assets/logo/ies-100px.webp'
</script>

<template>
  <div class="bg py-16">
    <div class="mx-auto max-w-4xl rounded-lg bg-white bg-opacity-85 p-8 space-y-6">
      <h1 class="mb-6 text-3xl">
        About Us
      </h1>

      <div class="text-black space-y-4">
        <p>
          Journal Optimizer (JO) is a free, researcher-friendly tool that helps authors find the most suitable journals for their work. By combining multiple indicators and contextual insights in one place, JO makes submission decisions clearer and more confident.
        </p>

        <p>
          JO covers 26,000+ journals and uses trusted data sources, including:
        </p>

        <ul class="ml-4 list-disc list-inside space-y-2">
          <li>SJR (Scopus-based rankings) Lens.org (article-level data)</li>
          <li>DOAJ (Directory of Open Access Journals)</li>
          <li>EurekAlert! (AAAS-authorized science press releases that show how research reaches the public)</li>
        </ul>

        <p>
          JO also links to Sherpa Romeo, publisher websites, and national repositories for the latest policies and details.
        </p>

        <p>
          What makes JO unique:
        </p>

        <ul class="ml-4 list-disc list-inside space-y-2">
          <li>Internationalization indicators (co-authorship, author country distribution)</li>
          <li>Journal Spotlights (editorial scope, outreach, impact stories)</li>
          <li>Press release insights (how journals highlight research and connect with broader audiences)</li>
        </ul>

        <p>
          We are constantly expanding JO to support the global research community — from first-time authors to research strategists and publishers.
        </p>

        <p class="flex items-start">
          <span class="mr-2 text-red-500">📌</span>
          <span>Journal editors interested in strengthening your journal's visibility and profile are welcome to contact us.</span>
        </p>

        <p>
          For feedback or inquiries:
          <a href="mailto:iesresearch.solutions@gmail.com" class="text-blue-600 underline hover:text-blue-800">
            iesresearch.solutions@gmail.com
          </a>
        </p>

        <p>
          Start exploring Journal Optimizer today and discover journals that best match your research goals!
        </p>
      </div>

      <div class="mt-8 flex justify-end">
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
