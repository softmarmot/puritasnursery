<script>
  import { faPhone, faPaperPlane, faCircleCheck } from '@fortawesome/free-solid-svg-icons';
  import Icon from '../../lib/Icon.svelte';
  import { business, telHref } from '../../lib/site.js';
  import { requestTypes } from '../../lib/catalog.js';

  // `suggest` is what the visitor searched for in the catalog. It fills the
  // plant name until they type their own.
  let { suggest = '' } = $props();
  let plant = $state('');
  let typed = false;
  $effect(() => {
    if (!typed) plant = suggest.trim();
  });

  let type = $state(requestTypes[0].id);
  let details = $state('');
  let quantity = $state('');
  let neededBy = $state('');
  let name = $state('');
  let email = $state('');
  let phone = $state('');
  let contactBy = $state('email');
  let notes = $state('');
  let gotcha = $state(''); // honeypot: real visitors never see or fill it
  let status = $state('idle'); // idle | sending | sent | error

  const typeLabel = $derived(requestTypes.find((t) => t.id === type)?.label ?? type);

  function summary() {
    const request = [
      `Request: ${typeLabel}`,
      `Plant: ${plant}`,
      details && `Variety / size: ${details}`,
      quantity && `Quantity: ${quantity}`,
      neededBy && `Needed by: ${neededBy}`,
      notes && `Notes: ${notes}`
    ];
    const person = [`Name: ${name}`, `Email: ${email}`, phone && `Phone: ${phone}`, `Best way to reach me: ${contactBy}`];
    return [request.filter(Boolean).join('\n'), person.filter(Boolean).join('\n')].join('\n\n');
  }

  async function submit(event) {
    event.preventDefault();
    if (gotcha) return;
    const subject = `Plant request: ${plant} (${typeLabel})`;
    if (!business.formEndpoint) {
      location.href = `mailto:${business.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(summary())}`;
      return;
    }
    status = 'sending';
    try {
      const res = await fetch(business.formEndpoint, {
        method: 'POST',
        headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
        body: JSON.stringify({
          _subject: subject,
          _replyto: email,
          form: 'Plant request',
          request: typeLabel,
          plant,
          details,
          quantity,
          neededBy,
          notes,
          name,
          email,
          phone,
          contactBy
        })
      });
      status = res.ok ? 'sent' : 'error';
    } catch {
      status = 'error';
    }
  }

  const field =
    'mt-1.5 w-full rounded-xl border border-line bg-cream px-3.5 py-2.5 text-[15px] font-normal text-ink placeholder:text-muted/70 focus:border-forest';
  const label = 'text-sm font-semibold text-forest';
</script>

<section id="request" class="scroll-mt-24 border-t border-line bg-sage-2 py-16 sm:py-24">
  <div class="wrap grid gap-10 lg:grid-cols-[1fr_1.35fr] lg:gap-14">
    <div>
      <p class="eyebrow">Can't find it?</p>
      <h2 class="h2 mt-3">We probably have more than you see here</h2>
      <p class="mt-3.5 text-lg text-muted">
        Our greenhouses change every week, and plenty of what's on the benches never makes it into this catalog.
        Give us a call before you give up. If we don't have it, we'll tell you whether we can get it, or who
        does.
      </p>
      <a href={telHref} class="btn btn-dark mt-6"><Icon icon={faPhone} />Call {business.phone}</a>

      <ul class="mt-8 grid gap-3 text-[15px] text-ink/85">
        {#each requestTypes as t}
          <li class="flex items-start gap-3">
            <Icon icon={faCircleCheck} class="mt-1 text-leaf" />
            <span><strong class="text-forest">{t.label}{t.label.endsWith('?') ? '' : '.'}</strong> {t.text}</span>
          </li>
        {/each}
      </ul>
    </div>

    <div class="rounded-[22px] border border-line bg-paper p-5 shadow-[0_20px_40px_-28px_rgba(31,61,43,.35)] sm:p-8">
      {#if status === 'sent'}
        <div class="py-8 text-center" role="status">
          <Icon icon={faCircleCheck} class="text-5xl text-leaf" />
          <h3 class="mt-4 text-2xl">Thanks, we've got your request</h3>
          <p class="mt-2 text-muted">
            We'll check the greenhouses and get back to you as soon as we can. Need an answer today?
            Call {business.phone}.
          </p>
        </div>
      {:else}
        <h3 class="text-2xl">Plant request</h3>
        <p class="mt-1 text-[15px] text-muted">Tell us what you're after and we'll get back to you.</p>

        <form class="mt-6 grid gap-5" onsubmit={submit}>
          <fieldset>
            <legend class={label}>What can we help with?</legend>
            <div class="mt-2 grid gap-2 sm:grid-cols-3">
              {#each requestTypes as t}
                <label
                  class="flex cursor-pointer items-center gap-2 rounded-xl border px-3 py-2.5 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-clay text-[14px] font-medium transition
                    {type === t.id ? 'border-forest bg-forest text-white' : 'border-line bg-cream text-ink/85 hover:border-forest-2'}"
                >
                  <input type="radio" name="type" value={t.id} bind:group={type} class="sr-only" />
                  {t.label}
                </label>
              {/each}
            </div>
          </fieldset>

          <div class="grid gap-4 sm:grid-cols-2">
            <label class={label}
              >Plant name <span class="font-normal text-muted">(required)</span>
              <input class={field} bind:value={plant} oninput={() => (typed = true)} required placeholder="e.g. Limelight hydrangea" />
            </label>
            <label class={label}
              >Variety, color or size
              <input class={field} bind:value={details} placeholder="e.g. 3 gallon, white" />
            </label>
            <label class={label}
              >How many?
              <input class={field} bind:value={quantity} inputmode="numeric" placeholder="e.g. 6" />
            </label>
            <label class={label}
              >When do you need it?
              <input class={field} bind:value={neededBy} placeholder="e.g. by mid-May, or next spring" />
            </label>
          </div>

          <div class="grid gap-4 sm:grid-cols-2">
            <label class={label}
              >Your name <span class="font-normal text-muted">(required)</span>
              <input class={field} bind:value={name} required autocomplete="name" />
            </label>
            <label class={label}
              >Email <span class="font-normal text-muted">(required)</span>
              <input class={field} type="email" bind:value={email} required autocomplete="email" />
            </label>
            <label class={label}
              >Phone
              <input class={field} type="tel" bind:value={phone} autocomplete="tel" />
            </label>
            <label class={label}
              >Best way to reach you
              <select class={field} bind:value={contactBy}>
                <option value="email">Email</option>
                <option value="phone call">Phone call</option>
                <option value="text message">Text message</option>
              </select>
            </label>
          </div>

          <label class={label}
            >Anything else?
            <textarea class="{field} min-h-24" bind:value={notes} placeholder="Where it's going, sun or shade, a photo you saw…"
            ></textarea>
          </label>

          <label class="absolute -left-[9999px]" aria-hidden="true"
            >Leave this empty<input tabindex="-1" autocomplete="off" bind:value={gotcha} /></label
          >

          <div class="flex flex-wrap items-center gap-4">
            <button class="btn btn-primary" disabled={status === 'sending'}>
              <Icon icon={faPaperPlane} />{status === 'sending' ? 'Sending…' : 'Send request'}
            </button>
            <p class="text-[13px] text-muted">We only use your details to answer this request.</p>
          </div>
          {#if status === 'error'}
            <p class="text-sm font-semibold text-clay-dk" role="alert">
              Something went wrong. Please call us at {business.phone}.
            </p>
          {/if}
        </form>
      {/if}
    </div>
  </div>
</section>
