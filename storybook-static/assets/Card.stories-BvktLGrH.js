import{m as e}from"./iframe-CiMwjw2c.js";import{t}from"./jsx-runtime-DduzgRRO.js";import{n,t as r}from"./Card-BSK1wfe2.js";import{n as i,t as a}from"./Badge-CpnroagP.js";import{n as o,t as s}from"./Tag-CqIgS1nV.js";import{n as c,t as l}from"./Progress-OCvSFd7m.js";import{n as u}from"./rolldown-runtime-DkW27tQK.js";function d(){let[e,t]=(0,p.useState)(!1);return(0,m.jsxs)(`div`,{style:{display:`grid`,gap:8,maxWidth:320},children:[(0,m.jsx)(r,{accent:`var(--tenon-chart-4)`,title:`Book the van`,meta:`Garden · this week`,done:e,onDoneChange:t}),(0,m.jsx)(r,{accent:`var(--tenon-chart-2)`,title:`Already done, dimmed until hovered`,meta:`Shed`,done:!0,onDoneChange:()=>{}})]})}function f(){let[e,t]=(0,p.useState)({c:!0}),[n,i]=(0,p.useState)({});return(0,m.jsx)(`div`,{style:{display:`grid`,gap:8,maxWidth:340},children:[{id:`a`,title:`Oil the gate hinges`,meta:`Yard · quick win`},{id:`b`,title:`Sort the seed tins`,meta:`Shed · quick win`,label:`Not this week`},{id:`c`,title:`Sweep the porch`,meta:`Yard · quick win`}].map(a=>(0,m.jsx)(r,{accent:`var(--tenon-chart-6)`,title:a.title,meta:a.meta,done:n[a.id],onDoneChange:e=>i(t=>({...t,[a.id]:e})),onDismiss:()=>t(e=>({...e,[a.id]:!0})),dismissLabel:a.label,dismissed:e[a.id],onRestore:()=>t(e=>({...e,[a.id]:!1}))},a.id))})}var p,m,h,g,_,v,y,b,x,S;function C(){return(C=u((()=>{p=e(),i(),n(),c(),o(),m=t(),h={title:`Components/Card`,component:r,tags:[`autodocs`],args:{title:`Write the Tenon migration note`},parameters:{docs:{description:{component:`A task board's card, renamed. Every row is optional except the title.`}}}},g={args:{accent:`var(--tenon-chart-3)`,eyebrow:`design system`,eyebrowEnd:(0,m.jsx)(s,{tone:`info`,children:`needs you`}),titleAs:`h3`,lead:`12`,action:(0,m.jsx)(a,{count:2,label:`notes`}),tags:(0,m.jsxs)(m.Fragment,{children:[(0,m.jsx)(s,{tone:`warning`,children:`due Friday`}),(0,m.jsx)(s,{tone:`neutral`,children:`2 steps`})]}),meta:`Design System · added 14 Sep`,summary:`Every row here is optional. Leave the accent off and no mark is drawn, which is not the same as drawing a grey one.`,footer:`2 notes`,draggable:!0}},_={args:{accent:`var(--tenon-chart-9)`,eyebrow:`blocked`,title:`Waiting on the API key`,summary:`An accent and an eyebrow, and nothing else.`}},v={args:{title:`No accent at all`,summary:`Nothing to mark, so nothing is marked.`,meta:`Queue`}},y={args:{elevation:`raised`,interactive:!0,tabIndex:0,title:`Raised and interactive`,summary:`Hover it, then tab to it.`,body:(0,m.jsx)(l,{value:5,max:8,label:`5/8 steps`})}},b={name:`Tick box and done`,render:()=>(0,m.jsx)(d,{})},x={name:`Dismiss and restore`,render:()=>(0,m.jsx)(f,{})},S=[`Full`,`AccentAndEyebrow`,`NoAccent`,`RaisedAndInteractive`,`TickAndDone`,`DismissAndRestore`],g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    accent: 'var(--tenon-chart-3)',
    eyebrow: 'design system',
    eyebrowEnd: <Tag tone="info">needs you</Tag>,
    titleAs: 'h3',
    lead: '12',
    action: <Badge count={2} label="notes" />,
    tags: <><Tag tone="warning">due Friday</Tag><Tag tone="neutral">2 steps</Tag></>,
    meta: 'Design System · added 14 Sep',
    summary: 'Every row here is optional. Leave the accent off and no mark is drawn, which is not the same as drawing a grey one.',
    footer: '2 notes',
    draggable: true
  }
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    accent: 'var(--tenon-chart-9)',
    eyebrow: 'blocked',
    title: 'Waiting on the API key',
    summary: 'An accent and an eyebrow, and nothing else.'
  }
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    title: 'No accent at all',
    summary: 'Nothing to mark, so nothing is marked.',
    meta: 'Queue'
  }
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    elevation: 'raised',
    interactive: true,
    tabIndex: 0,
    title: 'Raised and interactive',
    summary: 'Hover it, then tab to it.',
    body: <Progress value={5} max={8} label="5/8 steps" />
  }
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  name: 'Tick box and done',
  render: () => <Ticking />
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  name: 'Dismiss and restore',
  render: () => <Dismissing />
}`,...x.parameters?.docs?.source}}}})))()}C();export{_ as AccentAndEyebrow,x as DismissAndRestore,g as Full,v as NoAccent,y as RaisedAndInteractive,b as TickAndDone,S as __namedExportsOrder,h as default};