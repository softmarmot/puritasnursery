<script>
  import { faArrowRight } from '@fortawesome/free-solid-svg-icons';
  import Icon from '../../lib/Icon.svelte';
  import PlantCard from './PlantCard.svelte';
  import { plants, catalogIsExample } from '../../lib/catalog.js';

  const featured = plants.filter((p) => p.featured).slice(0, 4);
</script>

<section id="catalog" class="section border-t border-line">
  <div class="wrap">
    <div class="mb-10 flex flex-wrap items-end justify-between gap-6">
      <div class="max-w-[640px]">
        <p class="eyebrow">Plant catalog</p>
        <h2 class="h2 mt-3">Browse what's on the benches</h2>
        <p class="mt-3.5 text-lg text-muted">
          Search our plants by name, sun and season to find the right fit for your yard.
          {#if catalogIsExample}<span class="text-[15px]">(Example listing for now.)</span>{/if}
        </p>
      </div>
      <a href="./catalog.html" class="btn btn-primary">Browse the catalog<Icon icon={faArrowRight} /></a>
    </div>
    <ul class="grid gap-3.5 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
      {#each featured as p (p.id)}
        <PlantCard plant={p} />
      {/each}
    </ul>
  </div>
</section>
