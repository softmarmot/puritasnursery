<script>
  import { faSun, faCloudSun, faCloud, faLeaf } from '@fortawesome/free-solid-svg-icons';
  import Icon from '../../lib/Icon.svelte';
  import { catalogCategories, seasons, lightLevels, plantPhotos } from '../../lib/catalog.js';

  import { siteRoot } from '../../lib/paths.js';

  let { plant: p } = $props();

  const lightIcons = { sun: faSun, part: faCloudSun, shade: faCloud };
  const labelOf = (list, id) => list.find((x) => x.id === id)?.label ?? id;
  const photo = $derived(plantPhotos[p.id]);
</script>

<li
  class="flex flex-col overflow-hidden rounded-[22px] border border-line bg-paper transition hover:-translate-y-[3px] hover:shadow-[0_20px_40px_-24px_rgba(31,61,43,.45)]"
>
  <div class="relative aspect-[4/3] bg-sage-2">
    {#if photo}
      <img src={siteRoot + photo.src} alt={p.name} loading="lazy" class="size-full object-cover" />
    {:else}
      <span class="grid size-full place-items-center text-[44px] text-forest-2/40"><Icon icon={faLeaf} /></span>
    {/if}
    <span class="absolute top-3 left-3 rounded-full bg-paper/95 px-2.5 py-1 text-xs font-semibold text-forest shadow-sm"
      >{labelOf(catalogCategories, p.category)}</span
    >
    {#if p.tag}
      <span class="absolute top-3 right-3 rounded-full bg-sun px-2.5 py-1 text-xs font-semibold text-forest shadow-sm"
        >{p.tag}</span
      >
    {/if}
  </div>
  <div class="flex flex-1 flex-col p-5 sm:p-6">
    <h3 class="text-xl">{p.name}</h3>
    <p class="text-[14px] text-muted italic">{p.latin}</p>
    <p class="mt-2 flex-1 text-[15px] text-muted">{p.note}</p>
    <div class="mt-4 flex flex-wrap items-center gap-2 text-[13px] text-ink/80">
      {#each p.light as l}
        <span class="inline-flex items-center gap-1.5 rounded-full border border-line px-2.5 py-1">
          <Icon icon={lightIcons[l]} class="text-sun" />{labelOf(lightLevels, l)}
        </span>
      {/each}
      <span class="rounded-full border border-line px-2.5 py-1">
        {p.seasons.map((s) => labelOf(seasons, s)).join(' · ')}
      </span>
    </div>
    {#if photo}
      <p class="mt-3 text-[11.5px] leading-snug text-muted/80">
        Photo: <a href={photo.source} target="_blank" rel="noopener" class="underline hover:text-clay">{photo.author}</a>,
        {#if photo.licenseUrl}<a href={photo.licenseUrl} target="_blank" rel="noopener" class="underline hover:text-clay"
            >{photo.license}</a
          >{:else}{photo.license}{/if}, via Wikimedia Commons
      </p>
    {/if}
  </div>
</li>
