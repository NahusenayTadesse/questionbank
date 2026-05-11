<script lang="ts">
	import * as Card from '$lib/components/ui/card';
	import {
		ShieldCheck,
		Users,
		CreditCard,
		Newspaper,
		Calendar,
		Image,
		MessageSquare,
		ShoppingBag,
		Quote,
		Briefcase,
		MapPin,
		Plus
	} from '@lucide/svelte';

	const navigation = [
		{
			title: 'Questions',
			description: 'Manage questions and answers',
			color: 'border-l-amber-500',
			links: [
				{ name: 'Questions', href: '/questions', icon: Newspaper },
				{ name: 'Add Question', href: '/questions/new', icon: Plus },
			]
		},

	];
</script>

<svelte:head>
	<title>Dashboard - Ethio Iq</title>
	<meta name="description" content="Dashboard for Yebehir" />
</svelte:head>

<div class="grid grid-cols-1 gap-6 p-6 md:grid-cols-2 lg:grid-cols-1">
	{#each navigation as section}
		<Card.Root
			class="group overflow-hidden border-l-4 {section.color} transition-all hover:shadow-lg {section.span ??
				''}"
		>
			<Card.Header>
				<Card.Title class="text-xl">{section.title}</Card.Title>
				<Card.Description>{section.description}</Card.Description>
			</Card.Header>
			<Card.Content class="grid grid-cols-2 gap-3 sm:grid-cols-3">
				{#each section.links as link}
					<a
						href="/dashboard{link.href}"
						class="flex flex-col items-center justify-center gap-2 rounded-xl border bg-muted/30 p-4 transition-colors hover:bg-primary hover:text-primary-foreground"
					>
						<link.icon class="h-6 w-6" />
						<span class="text-xs font-medium">{link.name}</span>
					</a>
				{/each}

				<!-- Quick Add Action -->
			</Card.Content>
		</Card.Root>
	{/each}
</div>
