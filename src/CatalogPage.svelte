<script>
  import TopBar from './components/TopBar.svelte';
  import Header from './components/Header.svelte';
  import CatalogBrowser from './components/catalog/CatalogBrowser.svelte';
  import PlantRequest from './components/catalog/PlantRequest.svelte';

  // Whatever the visitor searched for pre-fills the request form.
  let query = $state('');
  import Footer from './components/Footer.svelte';
  import CallBar from './components/CallBar.svelte';
</script>

<a
  href="#main"
  class="sr-only z-50 rounded-lg bg-paper px-4 py-2 font-semibold focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
>
  Skip to content
</a>

<TopBar />
<Header home="../" current="catalog" />
<main id="main">
  <CatalogBrowser bind:query />
  <PlantRequest suggest={query} />
</main>
<Footer home="../" />
<CallBar />
