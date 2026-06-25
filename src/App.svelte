<script>
  // @ts-nocheck
  import Hero from './components/Hero.svelte'
  import Subhed from './components/Subhed.svelte'
  import Methodology from './components/Methodology.svelte'
  import contentData from './data/content.json'

  const content = contentData.content ?? [];
  const heroBlock = content.find(b => b.type === 'hero')?.value;
  const bodyContent = content.filter(b => b.type !== 'hero');
</script>

{#if heroBlock}
  <Hero
    title={heroBlock.title}
    description={heroBlock.description}
    byline={heroBlock.byline}
    date={heroBlock.date}
    illustration={heroBlock.illustration}
  />
{/if}

<main>
  {#each bodyContent as block}
    {#if block.type === 'text' && block.value}
      <p class="prose">{@html block.value}</p>

    {:else if block.type === 'subhed'}
      <Subhed text={block.value?.text ?? block.value} />

    {:else if block.type === 'methodology'}
      <Methodology methodology={block.value} />

    {/if}
  {/each}
</main>

<style>
  main {
    display: block;
    max-width: 780px;
    margin: 0 auto;
    padding: 2rem;
    width: 100%;
    box-sizing: border-box;
  }

  .prose {
    max-width: 640px;
    width: 100%;
    margin: 0 auto 1.25rem;
    line-height: 1.4;
    font-size: var(--18px);
    font-family: var(--sans);
  }

  @media (max-width: 768px) {
    .prose { font-size: 16px; line-height: 1.3; }
  }
</style>
