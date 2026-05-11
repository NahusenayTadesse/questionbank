<script lang="ts">
  import { fly, scale, fade } from 'svelte/transition';
  import { elasticOut, cubicOut } from 'svelte/easing';

  type Question = {
    id: string;
    grade?: string;
    subject?: string;
    chapter?: string;
    subChapter?: string;
    questionNumber?: number;
    question?: string;
    title?: string;
    choiceA?: string;
    choiceB?: string;
    choiceC?: string;
    choiceD?: string;
    answer?: string; // 'A' | 'B' | 'C' | 'D'
    explanation?: string;
  };

  type Props = {
    question: Question;
    questionIndex?: number;
    totalQuestions?: number;
    onNext?: () => void;
    onPrev?: () => void;
  };

  let {
    question,
    questionIndex = 0,
    totalQuestions = 1,
    onNext,
    onPrev,
  }: Props = $props();

  let selected = $state<string | null>(null);
  let revealed = $state(false);
  let showExplanation = $state(false);

  const choices = $derived([
    { key: 'A', label: question.choiceA },
    { key: 'B', label: question.choiceB },
    { key: 'C', label: question.choiceC },
    { key: 'D', label: question.choiceD },
  ].filter(c => c.label));

  function select(key: string) {
    if (revealed) return;
    selected = key;
  }

  function reveal() {
    if (!selected) return;
    revealed = true;
  }

  function reset() {
    selected = null;
    revealed = false;
    showExplanation = false;
  }

  // Reset when question changes
  $effect(() => {
    question;
    reset();
  });

  const isCorrect = $derived(
    revealed &&  choices?.find((s)=> s.key === selected)?.label.trim().toLowerCase() === question?.answer?.trim().toLowerCase()
  );  const isWrong = $derived(revealed && selected?.toLowerCase() !== question?.answer?.toLowerCase());

  function choiceState(key: string) {
    if (!revealed) return selected === key ? 'selected' : 'idle';
    if (choices?.find((s)=> s.key === key)?.label.trim().toLowerCase() === question?.answer?.trim().toLowerCase()) return 'correct';
    if (key === selected) return 'wrong';
    return 'faded';
  }

  const choiceClasses: Record<string, string> = {
    idle: 'border-border bg-card text-card-foreground hover:border-primary hover:bg-primary/5 hover:shadow-md cursor-pointer',
    selected: 'border-primary bg-primary/10 text-primary ring-2 ring-primary/30 cursor-pointer shadow-md',
    correct: 'border-green-500 bg-green-500/10 text-green-700 dark:text-green-400 ring-2 ring-green-500/40 shadow-green-200/50 shadow-lg',
    wrong: 'border-destructive bg-destructive/10 text-destructive ring-2 ring-destructive/30 line-through opacity-80',
    faded: 'border-border bg-muted/40 text-muted-foreground opacity-50',
  };

  const badgeColors: Record<string, string> = {
    idle: 'bg-muted text-muted-foreground',
    selected: 'bg-primary text-primary-foreground',
    correct: 'bg-green-500 text-white',
    wrong: 'bg-destructive text-destructive-foreground',
    faded: 'bg-muted text-muted-foreground',
  };
</script>



<div class="min-h-screen bg-background text-foreground flex items-center justify-center p-4">
  <div class="w-full max-w-2xl">

    <!-- Header strip -->
    <div class="flex items-center justify-between mb-6 px-1">
      <div class="flex items-center gap-2 flex-wrap">
        {#if question.subject}
          <span class="inline-flex items-center rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary ring-1 ring-primary/20 uppercase tracking-widest">
            {question.subject}
          </span>
        {/if}
        {#if question.grade}
          <span class="inline-flex items-center rounded-full bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground ring-1 ring-border">
            Grade {question.grade}
          </span>
        {/if}
        {#if question.chapter}
          <span class="inline-flex items-center rounded-full bg-muted px-3 py-1 text-xs text-muted-foreground">
            Ch. {question.chapter}{question.subChapter ? ` · ${question.subChapter}` : ''}
          </span>
        {/if}
      </div>
      <span class="text-sm font-mono text-muted-foreground tabular-nums">
        {questionIndex + 1} / {totalQuestions}
      </span>
    </div>

    <!-- Progress bar -->
    <div class="h-1.5 w-full rounded-full bg-muted mb-8 overflow-hidden">
      <div
        class="h-full rounded-full bg-primary transition-all duration-500 ease-out"
        style="width: {((questionIndex + 1) / totalQuestions) * 100}%"
      ></div>
    </div>

    <!-- Question card -->
    {#key question.id}
      <div
        in:fly={{ y: 24, duration: 380, easing: cubicOut }}
        out:fly={{ y: -24, duration: 280, easing: cubicOut }}
        class="rounded-2xl border border-border bg-card shadow-xl shadow-black/5 overflow-hidden"
      >
        <!-- Question number accent bar -->
        <div class="h-1 w-full bg-linear-to-r from-primary via-primary/60 to-transparent"></div>

        <div class="p-6 sm:p-8">
          <!-- Q number + title -->
          <div class="flex items-start gap-4 mb-6">
            <div class="shrink-0 w-10 h-10 rounded-xl bg-primary/10 ring-1 ring-primary/20 flex items-center justify-center">
              <span class="text-sm font-bold text-primary">
                {question.questionNumber ?? questionIndex + 1}
              </span>
            </div>
            <div class="flex-1 min-w-0">
              {#if question.title}
                <p class="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1">{question.title}</p>
              {/if}
              <p class="text-base sm:text-lg font-medium leading-relaxed text-foreground">
                {question.question ?? 'No question text.'}
              </p>
            </div>
          </div>

          <!-- Choices -->
          <div class="grid gap-3">
            {#each choices as choice, i(choice.key)}
              {@const state = choiceState(choice.key)}
              <button
                onclick={() => select(choice.key)}
                disabled={revealed}
                in:fly={{ x: -16, duration: 300, delay: i * 60, easing: cubicOut }}
                class="group relative flex items-center gap-4 w-full rounded-xl border-2 px-4 py-3.5 text-left transition-all duration-200 {choiceClasses[state]} disabled:cursor-default"
              >
                <!-- Key badge -->
                <span class="flex-shrink-0 w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold transition-colors duration-200 {badgeClasses[state] ?? badgeColors[state]}">
                  {choice.key}
                </span>
                <span class="text-sm sm:text-base leading-snug flex-1">{choice.label}</span>

                <!-- Correct tick -->
                {#if state === 'correct'}
                  <span
                    in:scale={{ start: 0, duration: 400, easing: elasticOut }}
                    class="flex-shrink-0 ml-auto text-green-500"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" viewBox="0 0 20 20" fill="currentColor">
                      <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/>
                    </svg>
                  </span>
                {/if}
                {#if state === 'wrong'}
                  <span class="flex-shrink-0 ml-auto text-destructive">
                    <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" viewBox="0 0 20 20" fill="currentColor">
                      <path fill-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clip-rule="evenodd"/>
                    </svg>
                  </span>
                {/if}
              </button>
            {/each}
          </div>

          <!-- Result banner -->
          {#if revealed}
            <div
              in:fly={{ y: 12, duration: 340, easing: cubicOut }}
              class="mt-5 rounded-xl px-4 py-3 flex items-center gap-3 {isCorrect ? 'bg-green-500/10 border border-green-500/20' : 'bg-destructive/10 border border-destructive/20'}"
            >
              <span class="text-2xl">{isCorrect ? '🎉' : '😬'}</span>
              <div class="flex-1">
                <p class="font-semibold text-sm {isCorrect ? 'text-green-700 dark:text-green-400' : 'text-destructive'}">
                  {isCorrect ? 'Correct!' : `Not quite — the answer is ${question.answer}`}
                </p>
                {#if question.explanation && !showExplanation}
                  <button
                    onclick={() => showExplanation = true}
                    class="text-xs text-muted-foreground hover:text-foreground underline underline-offset-2 transition-colors mt-0.5"
                  >
                    See explanation
                  </button>
                {/if}
              </div>
            </div>

            {#if showExplanation && question.explanation}
              <div
                in:fly={{ y: 8, duration: 300, easing: cubicOut }}
                class="mt-3 rounded-xl bg-muted/60 border border-border px-4 py-3"
              >
                <p class="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1.5">Explanation</p>
                <p class="text-sm leading-relaxed text-foreground">{question.explanation}</p>
              </div>
            {/if}
          {/if}

          <!-- Action row -->
          <div class="mt-6 flex items-center justify-between gap-3">
            <div class="flex gap-2">
              {#if onPrev}
                <button
                  onclick={onPrev}
                  class="inline-flex items-center gap-1.5 rounded-lg border border-border bg-background px-3 py-2 text-sm font-medium text-foreground hover:bg-accent transition-colors"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" viewBox="0 0 20 20" fill="currentColor">
                    <path fill-rule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clip-rule="evenodd"/>
                  </svg>
                  Prev
                </button>
              {/if}
            </div>

            <div class="flex gap-2">
              {#if !revealed}
                <button
                  onclick={reveal}
                  disabled={!selected}
                  class="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-2 text-sm font-semibold text-primary-foreground shadow-sm hover:bg-primary/90 transition-all disabled:opacity-40 disabled:cursor-not-allowed active:scale-95"
                >
                  Check Answer
                  <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" viewBox="0 0 20 20" fill="currentColor">
                    <path fill-rule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clip-rule="evenodd"/>
                  </svg>
                </button>
              {:else if onNext}
                <button
                  onclick={onNext}
                  class="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-2 text-sm font-semibold text-primary-foreground shadow-sm hover:bg-primary/90 transition-all active:scale-95"
                >
                  Next Question
                  <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" viewBox="0 0 20 20" fill="currentColor">
                    <path fill-rule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clip-rule="evenodd"/>
                  </svg>
                </button>
              {/if}
            </div>
          </div>
        </div>
      </div>
    {/key}

    <!-- Hint text -->
    {#if !selected && !revealed}
      <p
        in:fade={{ duration: 600, delay: 500 }}
        class="text-center text-xs text-muted-foreground mt-4"
      >
        Select an answer to continue
      </p>
    {/if}

  </div>
</div>

<!-- Badge alias to avoid TS noise -->
<script module lang="ts">
  // re-export the color map so parent pages can use it if needed
  export const badgeClasses: Record<string, string> = {
    idle: 'bg-muted text-muted-foreground',
    selected: 'bg-primary text-primary-foreground',
    correct: 'bg-green-500 text-white',
    wrong: 'bg-destructive text-destructive-foreground',
    faded: 'bg-muted/60 text-muted-foreground',
  };
</script>
