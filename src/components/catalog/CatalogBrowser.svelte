<script>
  import { faMagnifyingGlass, faXmark, faPhone, faCircleInfo } from '@fortawesome/free-solid-svg-icons';
  import Icon from '../../lib/Icon.svelte';
  import PlantCard from './PlantCard.svelte';
  import { telHref, business } from '../../lib/site.js';
  import { plants, catalogCategories, seasons, lightLevels, catalogIsExample, plantPhotos } from '../../lib/catalog.js';

  const credited = Object.values(plantPhotos).length > 0;

  let { query = $bindable('') } = $props();
  let category = $state('all');
  let light = $state('any');
  let season = $state('any');

  const results = $derived.by(() => {
    const q = query.trim().toLowerCase();
    return plants.filter(
      (p) =>
        (category === 'all' || p.category === category) &&
        (light === 'any' || p.light.includes(light)) &&
        (season === 'any' || p.seasons.includes(season)) &&
        (!q || `${p.name} ${p.latin} ${p.note} ${p.tag ?? ''}`.toLowerCase().includes(q))
    );
  });

  const counts = $derived(
    Object.fromEntries(catalogCategories.map((c) => [c.id, plants.filter((p) => p.category === c.id).length]))
  );

  const filtered = $derived(query || category !== 'all' || light !== 'any' || season !== 'any');
  function reset() {
    query = '';
    category = 'all';
    light = 'any';
    season = 'any';
  }

  const chip = 'rounded-full border px-3.5 py-2 text-[14px] font-medium transition cursor-pointer';
  const chipOn = 'border-forest bg-forest text-white';
  const chipOff = 'border-line bg-paper text-ink/85 hover:border-forest-2';
  const select =
    'w-full rounded-xl border border-line bg-paper px-3.5 py-2.5 text-[15px] text-ink focus:border-forest';
</script>

<section id="catalog" class="pt-12 pb-16 sm:pt-16 sm:pb-24">
  <div class="wrap">
    <div class="mb-8 flex flex-wrap items-end justify-between gap-6">
      <div class="max-w-[640px]">
        <p class="eyebrow">Plant catalog</p>
        <h1 class="mt-3 text-[clamp(34px,5vw,54px)]">Browse what's on the benches</h1>
        <p class="mt-3.5 text-lg text-muted">
          Search by name, or filter by sun and season to find the right plant for your yard. Stock changes
          week to week, so call to check before you drive over.
        </p>
      </div>
      <a href={telHref} class="btn btn-dark"><Icon icon={faPhone} />Check stock</a>
    </div>

    {#if catalogIsExample}
      <p
        class="mb-6 flex items-start gap-2.5 rounded-2xl border border-sun/60 bg-sun/15 px-4 py-3 text-[14px] text-ink/85"
        role="note"
      >
        <Icon icon={faCircleInfo} class="mt-1 text-clay" />
        <span>
          <strong>Example listing.</strong> These plants are sample entries to show how the catalog works. They
          aren't current inventory, and prices aren't listed. Call {business.phone} for what's in stock today.
          {#if credited}Photos are freely licensed from Wikimedia Commons and show the type of plant, not our stock.{/if}
        </span>
      </p>
    {/if}

    <div class="rounded-[22px] border border-line bg-paper p-4 sm:p-5">
      <div class="grid gap-3 md:grid-cols-[1fr_180px_180px]">
        <label class="relative block">
          <span class="sr-only">Search plants</span>
          <Icon icon={faMagnifyingGlass} class="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-muted" />
          <input
            type="search"
            bind:value={query}
            placeholder="Search plants, e.g. hosta, native, tomato"
            class="{select} pl-10"
          />
        </label>
        <label class="block">
          <span class="sr-only">Light</span>
          <select bind:value={light} class={select}>
            <option value="any">Any light</option>
            {#each lightLevels as l}<option value={l.id}>{l.label}</option>{/each}
          </select>
        </label>
        <label class="block">
          <span class="sr-only">Season</span>
          <select bind:value={season} class={select}>
            <option value="any">Any season</option>
            {#each seasons as s}<option value={s.id}>{s.label}</option>{/each}
          </select>
        </label>
      </div>

      <div class="mt-4 flex flex-wrap gap-2" role="group" aria-label="Category">
        <button
          type="button"
          class="{chip} {category === 'all' ? chipOn : chipOff}"
          aria-pressed={category === 'all'}
          onclick={() => (category = 'all')}>All <span class="opacity-70">{plants.length}</span></button
        >
        {#each catalogCategories as c}
          <button
            type="button"
            class="{chip} {category === c.id ? chipOn : chipOff}"
            aria-pressed={category === c.id}
            onclick={() => (category = c.id)}>{c.label} <span class="opacity-70">{counts[c.id]}</span></button
          >
        {/each}
      </div>
    </div>

    <div class="mt-6 mb-4 flex items-center justify-between text-[15px] text-muted" aria-live="polite">
      <span>Showing {results.length} of {plants.length} plants</span>
      {#if filtered}
        <button type="button" class="inline-flex items-center gap-1.5 font-semibold text-clay hover:text-clay-dk" onclick={reset}>
          <Icon icon={faXmark} />Clear filters
        </button>
      {/if}
    </div>

    {#if results.length}
      <ul class="grid gap-3.5 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
        {#each results as p (p.id)}
          <PlantCard plant={p} />
        {/each}
      </ul>
      <p class="mt-8 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-center text-[15px] text-muted">
        <span>Don't see what you're looking for? We may have it in stock even if it isn't listed.</span>
        <a href={telHref} class="font-semibold text-clay">Call {business.phone}</a>
        <span>or</span>
        <a href="#request" class="font-semibold text-clay">send a plant request</a>
      </p>
    {:else}
      <div class="rounded-[22px] border border-dashed border-line bg-paper px-6 py-12 text-center text-muted">
        <p class="text-lg text-forest">Nothing in the catalog matches that.</p>
        <p class="mx-auto mt-1 max-w-[34em]">
          That doesn't mean we don't have it. Not everything in the greenhouses is listed here, so
          <a href={telHref} class="font-semibold text-clay">give us a call</a> or send us a request.
        </p>
        <div class="mt-5 flex flex-wrap justify-center gap-3">
          <a href="#request" class="btn btn-primary"
            >{query.trim() ? `Ask us about “${query.trim()}”` : 'Send a plant request'}</a
          >
          <button type="button" class="btn border border-line bg-paper text-forest hover:border-forest" onclick={reset}
            >Clear filters</button
          >
        </div>
      </div>
    {/if}
  </div>
</section>
