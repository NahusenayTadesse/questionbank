<script lang="ts">
  import { goto } from '$app/navigation';
  import { page } from '$app/state';
  import QuestionCard from '$lib/components/questions.svelte';



  let { data } = $props();

  // Local state for the UI dropdowns
  let selectedGrade = $state(page.url.searchParams.get('grade') ?? "");
  let selectedSubject = $state(page.url.searchParams.get('subject') ?? "");

  let currentIndex = $state(0);
  const currentQuestion = $derived(data?.questionsList[currentIndex]);

  // Triggered when dropdowns change
  function applyFilters() {
    const params = new URLSearchParams(page.url.searchParams);

    if (selectedGrade) params.set('grade', selectedGrade);
    else params.delete('grade');

    if (selectedSubject) params.set('subject', selectedSubject);
    else params.delete('subject');

    // Reset index to 0 when filter changes to avoid "out of bounds" errors
    currentIndex = 0;
    goto(`?${params.toString()}`, { keepFocus: true, noScroll: true });
  }

  function next() {
    if (currentIndex < data?.questionsList.length - 1) currentIndex++;
  }

  function prev() {
    if (currentIndex > 0) currentIndex--;
  }
</script>

<svelte:head>
  <title>Question Bank</title>
</svelte:head>

<div class="min-h-screen bg-background text-foreground p-4 md:p-8 flex flex-col items-center gap-6">

  <!-- Filter Header -->
  <header class="w-full max-w-2xl flex flex-col sm:flex-row gap-4 p-4 border rounded-xl bg-card shadow-sm">
    <div class="flex-1">
      <label for="grade" class="text-xs font-medium text-muted-foreground uppercase tracking-wider">Grade</label>
      <select
        id="grade"
        bind:value={selectedGrade}
        onchange={applyFilters}
        class="w-full mt-1 bg-background border border-input rounded-md px-3 py-2 text-sm focus:ring-2 focus:ring-ring"
      >
        <option value="">All Grades</option>
        {#each data.menuData.grades as grade (grade)}
          <option value={grade}>{grade}</option>
        {/each}
      </select>

    </div>

    <div class="flex-1">
      <label for="subject" class="text-xs font-medium text-muted-foreground uppercase tracking-wider">Subject</label>
      <select
        id="subject"
        bind:value={selectedSubject}
        onchange={applyFilters}
        class="w-full mt-1 bg-background border border-input rounded-md px-3 py-2 text-sm focus:ring-2 focus:ring-ring"
      >
        <option value="">All Subjects</option>
        {#each data.menuData.subjects as subject}
          <option value={subject}>{subject}</option>
        {/each}
      </select>
    </div>
  </header>

  <!-- Question Display -->
  {#if data?.questionsList.length > 0}
    <div class="w-full max-w-2xl">
        Number of questions: {data?.questionsList.length}
      <QuestionCard
        question={currentQuestion}
        questionIndex={currentIndex}
        totalQuestions={data?.questionsList.length}
        onNext={currentIndex < data?.questionsList.length - 1 ? next : undefined}
        onPrev={currentIndex > 0 ? prev : undefined}
      />
    </div>
  {:else}
    <div class="flex flex-col items-center justify-center p-12 border-2 border-dashed rounded-lg">
      <p class="text-muted-foreground italic">No questions found matching these filters.</p>
      <button
        onclick={() => { selectedGrade = ""; selectedSubject = ""; applyFilters(); }}
        class="mt-4 text-sm text-primary underline"
      >
        Clear Filters
      </button>
    </div>
  {/if}
</div>
