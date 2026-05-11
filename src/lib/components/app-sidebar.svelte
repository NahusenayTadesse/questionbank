<script lang="ts">
	import {

		LayoutDashboard,
		CircleQuestionMark,
		UserCog

	} from '@lucide/svelte';
	import * as Sidebar from '$lib/components/ui/sidebar/index.js';
	import type { ComponentProps } from 'svelte';
	import { useSidebar } from '$lib/components/ui/sidebar/index.js';

	import NavMain from './NavMain.svelte';

	let { ...restProps }: ComponentProps<typeof Sidebar.Root> = $props();

	const navigation = [{ title: 'Dashboard', url: '/dashboard', icon: LayoutDashboard },
	{ title: 'Question Bank', url: '/dashboard/questions', icon:  CircleQuestionMark },
	{ title: 'Admin Panel', url: '/dashboard/admin-panel', icon: UserCog }
	];

	const sidebar = useSidebar();

	function closeSidebar() {
		if (sidebar.isMobile) {
			sidebar.setOpenMobile(false);
		}
	}
</script>

<Sidebar.Root collapsible="offcanvas" {...restProps}>
	<Sidebar.Content class="z-9999! h-full [scrollbar-width:thin] overflow-y-scroll pt-4">
		<Sidebar.Group>
			<Sidebar.GroupLabel>
				<a
					class="flex flex-row items-center justify-center gap-4"
					href="/"
					title="Go to Website Home Page"
					target="_blank"
				>
					<img src="/logo.webp" class="block h-16 w-16 object-contain dark:hidden" alt="Logo" />
					<img src="/logo.webp" class="hidden h-16 w-16 object-contain dark:block" alt="Logo" />
					<h4 class="text-center text-[16px]! font-bold">EthioIq</h4>
				</a>
			</Sidebar.GroupLabel>

			<Sidebar.GroupContent class="my-6">
				<NavMain items={navigation} />
			</Sidebar.GroupContent>
		</Sidebar.Group>
	</Sidebar.Content>

	<Sidebar.Footer class="bg-background flex flex-row border-t">
		<Sidebar.GroupLabel>
			Powered By <a
				href="https://leoradigitals.com"
				target="_blank"
				class="ml-1 hover:underline">Leora Digitals</a
			>
		</Sidebar.GroupLabel>
	</Sidebar.Footer>
</Sidebar.Root>
