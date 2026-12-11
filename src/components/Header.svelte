<script>
  import { onMount } from 'svelte';
  import { faBars, faXmark, faPhone, faSeedling } from '@fortawesome/free-solid-svg-icons';
  import Icon from '../lib/Icon.svelte';
  import { business, telHref } from '../lib/site.js';

  // home: path back to the home page ('' on the home page, '../' on /catalog/).
  // current: fixed highlight on other pages ('catalog' on the catalog page).
  // On the home page the highlight follows the section on screen instead.
  let { home = '', current = '' } = $props();

  const links = $derived([
    { href: `${home}#shop`, label: 'What we grow', id: 'shop' },
    { href: `${home || './'}catalog/`, label: 'Catalog', id: 'catalog' },
    { href: `${home}#bulk`, label: 'Bulk & delivery', id: 'bulk' },
    { href: `${home}#events`, label: 'Events', id: 'events' },
    { href: `${home}#story`, label: 'Our story', id: 'story' },
    { href: `${home}#visit`, label: 'Visit', id: 'visit' }
  ]);

  // Sections on the home page, in order, and the menu item each one lights up.
  const sections = [
    ['top', ''],
    ['shop', 'shop'],
    ['catalog', 'catalog'],
    ['bulk', 'bulk'],
    ['events', 'events'],
    ['story', 'story'],
    ['visit', 'visit'],
    ['contact', 'visit']
  ];

  let spied = $state('');
  const active = $derived(current || spied);

  onMount(() => {
    if (current) return;
    const els = sections.map(([id, item]) => [document.getElementById(id), item]).filter(([el]) => el);
    let frame = 0;
    const update = () => {
      frame = 0;
      // The open phone menu pushes the page down; keep the highlight as it was.
      if (open) return;
      // The section crossing a line a third of the way down the screen wins.
      const line = innerHeight / 3;
      let item = '';
      for (const [el, it] of els) if (el.getBoundingClientRect().top <= line) item = it;
      if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) item = els.at(-1)[1];
      spied = item;
    };
    const onScroll = () => (frame ||= requestAnimationFrame(update));
    addEventListener('scroll', onScroll, { passive: true });
    addEventListener('resize', onScroll);
    update();
    return () => {
      removeEventListener('scroll', onScroll);
      removeEventListener('resize', onScroll);
      cancelAnimationFrame(frame);
    };
  });

  const ariaFor = (id) => (id !== active ? undefined : current ? 'page' : 'location');

  let open = $state(false);
  const close = () => (open = false);
</script>

<svelte:window onkeydown={(e) => e.key === 'Escape' && close()} />

<header class="sticky top-0 z-20 border-b border-line bg-cream/95 backdrop-blur-md">
  <div class="wrap flex h-[66px] items-center justify-between gap-5 lg:h-[76px]">
    <a href="{home}#top" class="flex items-center gap-3 no-underline" onclick={close}>
      <span class="grid size-[38px] place-items-center rounded-xl bg-forest text-xl text-sun lg:size-11">
        <Icon icon={faSeedling} />
      </span>
      <span class="leading-none">
        <span class="block font-serif text-lg font-semibold text-forest lg:text-[21px]">{business.shortName}</span>
        <span class="mt-1 block text-[10.5px] font-semibold tracking-[0.12em] whitespace-nowrap text-muted uppercase lg:text-xs">
          Garden Center · Since {business.founded}
        </span>
      </span>
    </a>

    <nav class="hidden gap-5 text-[15px] font-medium whitespace-nowrap lg:flex xl:gap-7" aria-label="Main">
      {#each links as link}
        <a
          href={link.href}
          class="relative py-1 no-underline transition-colors after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:origin-left after:rounded-full after:bg-clay after:transition-transform hover:text-clay
            {link.id === active ? 'text-clay after:scale-x-100' : 'text-ink/85 after:scale-x-0'}"
          aria-current={ariaFor(link.id)}>{link.label}</a
        >
      {/each}
    </nav>

    <div class="flex items-center gap-2.5">
      <a href={telHref} class="btn btn-dark hidden px-[18px] py-[11px] text-[15px] sm:inline-flex">
        <Icon icon={faPhone} />{business.phone}
      </a>
      <button
        type="button"
        class="grid size-11 place-items-center rounded-[10px] border border-line bg-paper text-xl text-forest lg:hidden"
        aria-label={open ? 'Close menu' : 'Open menu'}
        aria-expanded={open}
        aria-controls="mobile-menu"
        onclick={() => (open = !open)}
      >
        <Icon icon={open ? faXmark : faBars} />
      </button>
    </div>
  </div>

  {#if open}
    <nav id="mobile-menu" class="border-t border-line bg-cream lg:hidden" aria-label="Main">
      <ul class="wrap grid py-2">
        {#each links as link}
          <li class="border-b border-line last:border-0">
            <a
              href={link.href}
              class="block border-l-[3px] py-3.5 pl-3 text-lg font-medium no-underline
                {link.id === active ? 'border-clay text-clay' : 'border-transparent text-forest'}"
              aria-current={ariaFor(link.id)}
              onclick={close}>{link.label}</a
            >
          </li>
        {/each}
      </ul>
    </nav>
  {/if}
</header>
