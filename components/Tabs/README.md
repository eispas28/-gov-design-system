Navigation primitives: Tabs (underline / pill), Breadcrumb, Pagination. Active state is sea-depths teal throughout.

```jsx
<Tabs variant="underline" value={tab} onChange={setTab}
  tabs={[{label:"Overview"},{label:"Documents",badge:3},{label:"History"}]} />
<Tabs variant="pill" value={tab} onChange={setTab} tabs={[{label:"All"},{label:"Mine"}]} />

<Breadcrumb items={[{label:"Orders",href:"#"},{label:"AX-10293",href:"#"},{label:"Documents"}]} />

<Pagination page={3} total={12} onChange={setPage} />
```
