<script>
	import { page } from '$app/state';
	import Button from '$lib/components/ui/button/button.svelte';
	// import DialogComp from "$lib/formComponents/DialogComp.svelte";
	// import AddCustomer from "$lib/forms/AddCustomer.svelte";
	import { Plus, Sheet } from '@lucide/svelte';
	let { children } = $props();
</script>

<div class="mb-8 flex flex-row items-center justify-start gap-2">
	<Button
		href="/dashboard/questions/"
		variant={page.url.pathname === '/dashboard/questions/' ? 'default' : 'outline'}
		><Sheet /> Questions</Button
	>
	<Button
		href="/dashboard/questions/add-questions"
		variant={page.url.pathname === '/dashboard/questions/add-questions' ? 'default' : 'outline'}
		><Plus /> Add Questions</Button
	>
	<!-- <DialogComp title="Add New Customer" {content} /> -->
</div>

<!-- {#snippet content()}

  <AddCustomer data={data?.form} action="/dashbaord/customers?/addCustomer" />

{/snippet} -->

{@render children?.()}
