import { renderComponent } from '$lib/components/ui/data-table/index.js';
import BigText from '$lib/components/Table/bigText.svelte';
import Copy from '$lib/Copy.svelte';
import DataTableActions from './data-table-actions.svelte';
import DataTableSort from '$lib/components/Table/data-table-sort.svelte';
import { formatEthiopianDate } from '$lib/global.svelte';

export const columns = [
	{
		id: 'index',
		header: '#',
		cell: (info) => {
			const rowIndex = info.table.getRowModel().rows.findIndex((row) => row.id === info.row.id);
			return rowIndex + 1;
		},
		enableSorting: false
	},
	{
		accessorKey: 'grade',
		header: ({ column }) =>
			renderComponent(DataTableSort, {
				name: 'Grade',
				onclick: column.getToggleSortingHandler()
			}),
		sortable: true,
	},
	{
		accessorKey: 'subject',
		header: ({ column }) =>
			renderComponent(DataTableSort, {
				name: 'Subject',
				onclick: column.getToggleSortingHandler()
			}),
		sortable: true,
	},
	{
		accessorKey: 'chapter',
		header: ({ column }) =>
			renderComponent(DataTableSort, {
				name: 'Chapter',
				onclick: column.getToggleSortingHandler()
			}),
		sortable: true,
	},
	{
		accessorKey: 'subChapter',
		header: ({ column }) =>
			renderComponent(DataTableSort, {
				name: 'Sub-Chapter',
				onclick: column.getToggleSortingHandler()
			}),
		sortable: true,
		cell: (info) => renderComponent(BigText, { text: info.getValue() }),
	},

	{
		accessorKey: 'question',
		header: 'Question',
    sortable: false,
			cell: (info) => renderComponent(BigText, { text: info.getValue() }),
	},
	{
		accessorKey: 'choiceA',
		header: 'A',
    sortable: false,
			cell: (info) => renderComponent(BigText, { text: info.getValue() }),
	},
	{
		accessorKey: 'choiceB',
		header: 'B',
    sortable: false,
    cell: (info) => renderComponent(BigText, { text: info.getValue() }),
	},
	{
		accessorKey: 'choiceC',
		header: 'C',
    sortable: false,
			cell: (info) => renderComponent(BigText, { text: info.getValue() }),
	},
	{
		accessorKey: 'choiceD',
		header: 'D',
    sortable: false,
			cell: (info) => renderComponent(BigText, { text: info.getValue() }),
	},
	{
		accessorKey: 'answer',
		header: ({ column }) =>
			renderComponent(DataTableSort, {
				name: 'Ans',
				onclick: column.getToggleSortingHandler()
			}),
    sortable: true,
			cell: (info) => renderComponent(BigText, { text: info.getValue() }),
	},
	{
		accessorKey: 'explanation',
		header: 'Explanation',
    sortable: false,
			cell: (info) => renderComponent(BigText, { text: info.getValue()}),
	}
];
