<template>
  <section
    class="partner-logos py-16 bg-gradient-to-b from-white to-gray-50 border-t border-gray-100"
  >
    <div class="container mx-auto px-4">
      <div class="text-center mb-10">
        <h2 class="text-2xl md:text-3xl font-bold text-secondary mb-2">
          Our Partners
        </h2>
        <p class="text-gray-600">Working together to serve the PWD community</p>
      </div>
      <div
        class="flex flex-col md:flex-row justify-center items-center gap-8 md:gap-12 lg:gap-16 xl:gap-24"
      >
        <a
          v-for="logo in logos"
          :key="logo.name"
          :href="logo.url"
          target="_blank"
          rel="noopener noreferrer"
          class="partner-logo group p-6 transition-all duration-300"
        >
          <img
            :src="logo.src"
            :alt="logo.alt"
            class="max-h-20 w-auto object-contain transition-all duration-300 group-hover:scale-110 filter grayscale hover:grayscale-0"
          />
        </a>
      </div>
    </div>
  </section>
</template>

<script setup>
const logos = [
  {
    name: "CDO Government",
    src: "/images/cdocogf.png",
    alt: "Cagayan de Oro City Government Logo",
    url: "https://cagayandeoro.gov.ph/",
  },
  {
    name: "CDO RISE",
    src: "/images/cdorise.png",
    alt: "CDO RISE Logo",
    url: "https://cagayandeoro.gov.ph/index.php/news/the-city-mayor/rise1.html",
  },
  {
    name: "CDO ICT",
    src: "/images/cdoict.png",
    alt: "CDO ICT Logo",
    url: "https://www.facebook.com/lgucdo.cmisid",
  },
];
</script>
