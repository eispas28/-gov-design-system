Layout & decoration primitives: Divider (rule, optionally labelled) and FeaturedIcon (colored icon container).

```jsx
<Divider />
<Divider label="Recipient details" />
<span style={{display:"inline-flex"}}>A <Divider orientation="vertical" /> B</span>

<FeaturedIcon icon={<i className="bi bi-shield-check" />} color="brand" />
<FeaturedIcon icon={<i className="bi bi-exclamation-triangle" />} color="warning" styleVariant="solid" square />
```

FeaturedIcon colors: brand, gray, success, warning, danger, info · styles: light (soft), outline, solid · sizes sm–xl.
