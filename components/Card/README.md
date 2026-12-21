Data-display surfaces for ApostilleXpress dashboards: Card (with header/body/footer), Avatar / AvatarGroup, and Table for order lists.

```jsx
<Card>
  <CardHeader title="Order #AX-10293" subtitle="Birth certificate · California" action={<Badge color="warning" dot>In review</Badge>} />
  <CardBody>…</CardBody>
  <CardFooter><Button variant="secondary">View</Button><Button>Approve</Button></CardFooter>
</Card>

<Avatar name="Jane Doe" status="online" />
<AvatarGroup avatars={[{name:"A B"},{name:"C D"},{name:"E F"}]} max={3} />

<Table
  columns={[
    {key:"id",header:"Order"},
    {key:"doc",header:"Document"},
    {key:"status",header:"Status",render:(v)=><Badge color="success" dot>{v}</Badge>},
  ]}
  rows={[{id:"AX-10293",doc:"Birth certificate",status:"Apostilled"}]}
  onRowClick={fn}
/>
```

Cards use 12px radius + subtle shadow. Table header is uppercase gray on gray-50; rows hover.

## Accessibility

**Built in**

- Plain container; no role.

**You provide**

- A heading inside the card (CardHeader title) so screen-reader users can jump to it.
- Put interactive content in real buttons or links, not on the card itself.

**Keyboard**

- Not focusable.
