<script lang="ts">
  import Papa from 'papaparse';

  // ── Types ──────────────────────────────────────────────────────────────────
  interface QuestionRow {
    id?: string;
    grade: string | null;
    subject: string | null;
    chapter: string | null;
    subChapter: string | null;
    questionNumber: number | null;
    question: string | null;
    title: string | null;
    choiceA: string | null;
    choiceB: string | null;
    choiceC: string | null;
    choiceD: string | null;
    answer: string | null;
    explanation: string | null;
  }

  // ── Props (bindable output) ────────────────────────────────────────────────
  let { questions = $bindable([]) }: { questions: QuestionRow[] } = $props();

  // ── Local state ───────────────────────────────────────────────────────────
  let grade = $state('');
  let fileName = $state('');
  let rowCount = $state(0);
  let parseError = $state('');
  let isDragging = $state(false);
  let isParsed = $state(false);
  let fileInput: HTMLInputElement;

  // ── Column → field mapping ────
  const COL: Record<string, keyof QuestionRow> = {
    'Subject':         'subject',
    'Chapter':         'chapter',
    'Subchapter':      'subChapter',
    'Question number': 'questionNumber',
    'Question':        'question',
    'Choice A':        'choiceA',
    'Choice B':        'choiceB',
    'Choice C':        'choiceC',
    'Choice D':        'choiceD',
    'Answer':          'answer',
    'Explanation':     'explanation',
  };

  // ── Parse helpers ─────────────────────────────────────────────────────────
  function coerce(key: keyof QuestionRow, raw: string): string | number | null {
    const val = raw.trim();
    if (!val) return null;
    if (key === 'questionNumber') {
      const n = parseFloat(val);
      return isNaN(n) ? null : Math.round(n);
    }
    return val;
  }

  function mapRow(raw: Record<string, string>): QuestionRow {
    const row: QuestionRow = {
      grade: grade.trim() || null,
      subject: null, chapter: null, subChapter: null,
      questionNumber: null, question: null, title: null,
      choiceA: null, choiceB: null, choiceC: null, choiceD: null,
      answer: null, explanation: null,
    };
    for (const [col, field] of Object.entries(COL)) {
      if (col in raw) {
        // @ts-ignore
        row[field] = coerce(field, raw[col]);
      }
    }
    return row;
  }

  function parseFile(file: File) {
    if (!file.name.toLowerCase().endsWith('.csv')) {
      parseError = 'Please upload a .csv file.';
      return;
    }
    parseError = '';
    fileName = file.name;

    Papa.parse<Record<string, string>>(file, {
      header: true,
      skipEmptyLines: true,
      complete(results) {
        if (results.errors.length) {
          parseError = results.errors.map(e => e.message).join('; ');
          return;
        }
        questions = results.data.map(mapRow);
        rowCount = questions.length;
        isParsed = true;
      },
      error(err) {
        parseError = err.message;
      },
    });
  }

  // ── Event handlers ────────────────────────────────────────────────────────
  function handleFileChange(e: Event) {
    const file = (e.target as HTMLInputElement).files?.[0];
    if (file) parseFile(file);
  }

  function handleDrop(e: DragEvent) {
    e.preventDefault();
    isDragging = false;
    const file = e.dataTransfer?.files[0];
    if (file) parseFile(file);
  }

  function handleDragover(e: DragEvent) {
    e.preventDefault();
    isDragging = true;
  }

  function reset() {
    questions = [];
    fileName = '';
    rowCount = 0;
    parseError = '';
    isParsed = false;
    if (fileInput) fileInput.value = '';
  }
</script>

<!-- ── Markup ──────────────────────────────────────────────────────────────── -->
<div class="w-full mx-auto p-6 bg-background text-foreground border border-border rounded-xl shadow-sm font-sans transition-colors">

  <header class="flex items-center justify-between mb-8 pb-4 border-b border-border">
    <div>
      <h2 class="text-sm font-semibold tracking-tight uppercase text-muted-foreground">
        Question Import
      </h2>
      <p class="text-xs text-muted-foreground/70">CSV to Database rows</p>
    </div>
    {#if isParsed}
      <button
        class="inline-flex items-center justify-center rounded-md text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring border border-input bg-background shadow-sm hover:bg-accent hover:text-accent-foreground h-8 px-3"
        onclick={reset}
      >
        Reset
      </button>
    {/if}
  </header>

  <!-- Drop zone -->
  <div
    class="relative border-2 border-dashed rounded-lg p-12 text-center transition-all duration-200 cursor-pointer
    {isDragging ? 'border-primary bg-primary/5' : 'border-muted-foreground/25 hover:border-muted-foreground/50 bg-muted/30'}
    {isParsed ? 'border-primary/50 bg-primary/5' : ''}"
    role="button"
    tabindex="0"
    ondrop={handleDrop}
    ondragover={handleDragover}
    ondragleave={() => (isDragging = false)}
    onclick={() => fileInput.click()}
    onkeydown={e => e.key === 'Enter' && fileInput.click()}
  >
    <input
      bind:this={fileInput}
      type="file"
      accept=".csv"
      class="hidden"
      onchange={handleFileChange}
    />

    {#if isParsed}
      <div class="flex flex-col items-center space-y-2">
        <div class="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
            <span class="text-primary text-xl font-bold">✓</span>
        </div>
        <p class="text-sm font-medium">{fileName}</p>
        <p class="text-xs text-muted-foreground">{rowCount} questions parsed successfully</p>
      </div>
    {:else}
      <div class="flex flex-col items-center">
        <div class="mb-4 h-10 w-10 rounded-full bg-muted flex items-center justify-center">
            <span class="text-muted-foreground text-xl">↑</span>
        </div>
        <p class="text-sm font-medium">Click to upload or drag and drop</p>
        <p class="text-xs text-muted-foreground mt-1">CSV files only (Max. 10MB)</p>
      </div>
    {/if}
  </div>

  <!-- Error -->
  {#if parseError}
    <div class="mt-4 p-3 bg-destructive/10 border border-destructive/20 rounded-md text-destructive text-xs font-medium">
      {parseError}
    </div>
  {/if}

  <!-- Preview Area -->
  {#if isParsed}
    <div class="mt-8 space-y-4 animate-in fade-in slide-in-from-top-2 duration-300">
      <div class="flex items-center justify-between">
        <h3 class="text-xs font-bold uppercase tracking-widest text-muted-foreground">Data Preview</h3>
        <span class="text-[10px] font-mono bg-secondary text-secondary-foreground px-2 py-0.5 rounded border border-border">
          Ready for Server
        </span>
      </div>

      <div class="rounded-md border border-border bg-card overflow-hidden">
        <div class="overflow-x-auto">
          <table class="w-full text-left border-collapse text-[11px]">
            <thead>
              <tr class="bg-muted/50 border-b border-border">
                <th class="p-3 text-muted-foreground font-medium">ID</th>
                <th class="p-3 text-muted-foreground font-medium">Subject</th>
                <th class="p-3 text-muted-foreground font-medium">Chapter</th>
                <th class="p-3 text-muted-foreground font-medium">Q#</th>
                <th class="p-3 text-muted-foreground font-medium w-full">Question</th>
                <th class="p-3 text-muted-foreground font-medium text-right">Ans</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-border">
              {#each questions.slice(0, 5) as q, i}
                <tr class="hover:bg-accent/50 transition-colors">
                  <td class="p-3 text-muted-foreground">{i + 1}</td>
                  <td class="p-3 font-medium">{q.subject ?? '—'}</td>
                  <td class="p-3 whitespace-nowrap">{q.chapter ?? '—'}</td>
                  <td class="p-3">{q.questionNumber ?? '—'}</td>
                  <td class="p-3"><p class="line-clamp-1 text-muted-foreground">{q.question ?? '—'}</p></td>
                  <td class="p-3 text-right font-bold text-primary">{q.answer ?? '—'}</td>
                </tr>
              {/each}
            </tbody>
          </table>
        </div>
      </div>

      {#if questions.length > 5}
        <p class="text-[10px] text-center text-muted-foreground">
          Showing 5 of {rowCount} rows.
        </p>
      {/if}
    </div>
  {/if}
</div>
