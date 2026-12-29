import{t as e}from"./jsx-runtime-DduzgRRO.js";import{r as t,t as n}from"./Button-CLgabVzY.js";import{n as r,t as i}from"./Card-BSK1wfe2.js";import{i as a,n as o,r as s,t as c}from"./Column-CN1NRprX.js";import{n as l}from"./rolldown-runtime-DkW27tQK.js";var u,d,f,p,m,h,g,_;function v(){return(v=l((()=>{t(),r(),a(),u=e(),d={title:`Components/Column`,component:c,tags:[`autodocs`],args:{title:`To do`,titleAs:`h3`},decorators:[e=>(0,u.jsx)(`div`,{style:{maxWidth:320},children:(0,u.jsx)(e,{})})],parameters:{docs:{description:{component:`A task board's column. The head is two groups pushed apart, so a long title never squeezes the controls away.`}}}},f={args:{count:3,action:(0,u.jsx)(n,{size:`sm`,variant:`ghost`,children:`sort`}),desc:`What is actually next, as opposed to what exists.`,footer:(0,u.jsx)(o,{children:`Add a task`}),children:(0,u.jsxs)(u.Fragment,{children:[(0,u.jsx)(i,{accent:`var(--tenon-chart-1)`,title:`Ship the tokens`,meta:`People`}),(0,u.jsx)(i,{accent:`var(--tenon-chart-4)`,title:`Read the parity report`,meta:`Design System`}),(0,u.jsx)(i,{title:`No accent`,meta:`Queue`})]})}},p={args:{title:`Running`,tone:`running`,count:1,hint:`worked by an agent`,children:(0,u.jsx)(i,{accent:`var(--tenon-chart-2)`,title:`Generating the ramps`,summary:`A tinted panel and a coloured head.`})}},m={args:{title:`Waiting for review`,dashed:!0,muted:!0,count:0,children:(0,u.jsx)(s,{children:`Nothing here.`})}},h={args:{title:`Overview`,layout:`prose`,collapsible:!0,collapseKey:`demo-overview`,children:(0,u.jsxs)(u.Fragment,{children:[(0,u.jsx)(`p`,{children:`A column of prose rather than a column of cards, and foldable. Its own margins do the spacing, and the edges get more room.`}),(0,u.jsx)(s,{boxed:!0,children:`A boxed empty, for a wide column.`})]})}},g={render:()=>(0,u.jsxs)(`div`,{style:{display:`grid`,gap:12},children:[(0,u.jsx)(c,{title:`To do`,titleAs:`h3`,count:1,dropState:`accept`,children:(0,u.jsx)(i,{accent:`var(--tenon-chart-1)`,title:`Accepts what is dragged over it`})}),(0,u.jsx)(c,{title:`Done`,titleAs:`h3`,count:0,dropState:`deny`,children:(0,u.jsx)(s,{boxed:!0,children:`Says no while the card is still in the air.`})})]})},_=[`OfCards`,`Running`,`DashedAndMuted`,`ProseAndCollapsible`,`DropTargets`],f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    count: 3,
    action: <Button size="sm" variant="ghost">sort</Button>,
    desc: 'What is actually next, as opposed to what exists.',
    footer: <ColumnAdd>Add a task</ColumnAdd>,
    children: <>
        <Card accent="var(--tenon-chart-1)" title="Ship the tokens" meta="People" />
        <Card accent="var(--tenon-chart-4)" title="Read the parity report" meta="Design System" />
        <Card title="No accent" meta="Queue" />
      </>
  }
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    title: 'Running',
    tone: 'running',
    count: 1,
    hint: 'worked by an agent',
    children: <Card accent="var(--tenon-chart-2)" title="Generating the ramps" summary="A tinted panel and a coloured head." />
  }
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    title: 'Waiting for review',
    dashed: true,
    muted: true,
    count: 0,
    children: <ColumnEmpty>Nothing here.</ColumnEmpty>
  }
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    title: 'Overview',
    layout: 'prose',
    collapsible: true,
    collapseKey: 'demo-overview',
    children: <>
        <p>A column of prose rather than a column of cards, and foldable. Its own margins do the spacing, and the edges get more room.</p>
        <ColumnEmpty boxed>A boxed empty, for a wide column.</ColumnEmpty>
      </>
  }
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: () => <div style={{
    display: 'grid',
    gap: 12
  }}>
      <Column title="To do" titleAs="h3" count={1} dropState="accept">
        <Card accent="var(--tenon-chart-1)" title="Accepts what is dragged over it" />
      </Column>
      <Column title="Done" titleAs="h3" count={0} dropState="deny">
        <ColumnEmpty boxed>Says no while the card is still in the air.</ColumnEmpty>
      </Column>
    </div>
}`,...g.parameters?.docs?.source}}}})))()}v();export{m as DashedAndMuted,g as DropTargets,f as OfCards,h as ProseAndCollapsible,p as Running,_ as __namedExportsOrder,d as default};