import{t as e}from"./jsx-runtime-DduzgRRO.js";import{n as t,r as n,t as r}from"./Button-CLgabVzY.js";import{n as i}from"./rolldown-runtime-DkW27tQK.js";var a,o,s,c,l,u,d,f,p,m,h,g;function _(){return(_=i((()=>{n(),a=e(),o=[`primary`,`secondary`,`outline`,`dashed`,`ghost`,`danger`,`confirm`,`destructive`],s=[`sm`,`md`,`lg`],c={title:`Components/Button`,component:r,tags:[`autodocs`],args:{children:`Button`}},l={args:{variant:`primary`}},u={render:()=>(0,a.jsx)(`div`,{className:`sb-row`,children:o.map(e=>(0,a.jsx)(r,{variant:e,children:e},e))})},d={render:()=>(0,a.jsx)(`div`,{className:`sb-row`,children:s.map(e=>(0,a.jsxs)(r,{variant:`primary`,size:e,children:[`size `,e]},e))})},f={render:()=>(0,a.jsx)(`div`,{className:`sb-row`,children:o.map(e=>(0,a.jsx)(r,{variant:e,disabled:!0,children:e},e))})},p={render:()=>(0,a.jsx)(`div`,{className:`sb-row`,children:s.map(e=>(0,a.jsx)(r,{variant:`secondary`,size:e,iconOnly:!0,"aria-label":`Add, ${e}`,children:`+`},e))})},m={name:`LinkButton`,render:()=>(0,a.jsx)(t,{variant:`ghost`,href:`https://claude.ai`,target:`_blank`,rel:`noopener`,children:`A link that looks like a button`})},h={render:()=>(0,a.jsxs)(`div`,{style:{display:`grid`,gap:8,width:280},children:[(0,a.jsxs)(`div`,{className:`sb-row`,children:[(0,a.jsx)(r,{pressed:!0,children:`Mine`}),(0,a.jsx)(r,{pressed:!1,children:`Everyone's`})]}),(0,a.jsx)(r,{variant:`dashed`,block:!0,children:`+ Add a task`})]})},g=[`Primary`,`Variants`,`Sizes`,`Disabled`,`IconOnly`,`AsLink`,`PressedAndBlock`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'primary'
  }
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  render: () => <div className="sb-row">
      {VARIANTS.map(v => <Button key={v} variant={v}>{v}</Button>)}
    </div>
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: () => <div className="sb-row">
      {SIZES.map(s => <Button key={s} variant="primary" size={s}>size {s}</Button>)}
    </div>
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  render: () => <div className="sb-row">
      {VARIANTS.map(v => <Button key={v} variant={v} disabled>{v}</Button>)}
    </div>
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: () => <div className="sb-row">
      {SIZES.map(s => <Button key={s} variant="secondary" size={s} iconOnly aria-label={\`Add, \${s}\`}>+</Button>)}
    </div>
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  name: 'LinkButton',
  render: () => <LinkButton variant="ghost" href="https://claude.ai" target="_blank" rel="noopener">
      A link that looks like a button
    </LinkButton>
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: () => <div style={{
    display: 'grid',
    gap: 8,
    width: 280
  }}>
      <div className="sb-row">
        <Button pressed>Mine</Button>
        <Button pressed={false}>Everyone's</Button>
      </div>
      <Button variant="dashed" block>+ Add a task</Button>
    </div>
}`,...h.parameters?.docs?.source}}}})))()}_();export{m as AsLink,f as Disabled,p as IconOnly,h as PressedAndBlock,l as Primary,d as Sizes,u as Variants,g as __namedExportsOrder,c as default};