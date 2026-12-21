Table — data table for order / document lists.

**You provide:** `columns`, `rows`. Everything else is optional.

| Prop | Type | Notes |
| --- | --- | --- |
| `columns` (required) | `TableColumn[]` |  |
| `rows` (required) | `any[]` |  |
| `rowKey` | `string` |  |
| `onRowClick` | `(row: any) => void` |  |

```jsx
<Table columns={[
  {key:"id",header:"Order"},{key:"doc",header:"Document"},{key:"country",header:"Destination Country"},
  {key:"status",header:"Status",render:(v)=><Badge color={v==="Issued"?"success":v==="Flagged"?"danger":"warning"} dot>{v}</Badge>}]}
  rows={[{id:"#307-600",doc:"Birth certificate",country:"Spain",status:"In Review"},{id:"#307-601",doc:"Diploma",country:"Italy",status:"Issued"},{id:"#307-602",doc:"Power of attorney",country:"Mexico",status:"Flagged"}]} />
```


## Accessibility

**Built in**

- Native `<table>` with `<th>` headers.

**You provide**

- A caption or nearby heading; real buttons or links for row actions.

**Keyboard**

- Tab reaches actions in the cells.

Family guidelines and related components: `components/Card/README.md`.
Types: `components/Table/Table.d.ts`. Source: `components/src/components/data-display/Table.jsx`.
