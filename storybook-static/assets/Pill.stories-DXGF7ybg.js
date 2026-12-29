import{t as e}from"./jsx-runtime-DduzgRRO.js";import{n as t,t as n}from"./Pill-CXFIqRg3.js";import{n as r}from"./rolldown-runtime-DkW27tQK.js";var i,a,o,s,c,l,u;function d(){return(d=r((()=>{t(),i=e(),a={title:`Components/Pill`,component:n,tags:[`autodocs`],args:{children:`Read file`},parameters:{docs:{description:{component:`Tag's outlined counterpart, for a thing that happened or a state something is in.`}}}},o={},s={render:()=>(0,i.jsx)(`div`,{className:`sb-row`,children:[`neutral`,`accent`,`success`,`warning`,`error`].map(e=>(0,i.jsx)(n,{tone:e,children:e},e))})},c={render:()=>(0,i.jsx)(`div`,{className:`sb-row`,children:[`neutral`,`accent`,`success`].map(e=>(0,i.jsx)(n,{tone:e,dot:!0,children:`Read file`},e))})},l={render:()=>(0,i.jsxs)(`div`,{className:`sb-row`,children:[(0,i.jsx)(n,{caps:!0,children:`off`}),(0,i.jsx)(n,{caps:!0,tone:`accent`,children:`built`}),(0,i.jsx)(n,{caps:!0,tone:`warning`,children:`3 tonight`})]})},u=[`Default`,`Tones`,`WithDot`,`Caps`],o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{}`,...o.parameters?.docs?.source}}},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  render: () => <div className="sb-row">
      {(['neutral', 'accent', 'success', 'warning', 'error'] as const).map(t => <Pill key={t} tone={t}>{t}</Pill>)}
    </div>
}`,...s.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  render: () => <div className="sb-row">
      {(['neutral', 'accent', 'success'] as const).map(t => <Pill key={t} tone={t} dot>Read file</Pill>)}
    </div>
}`,...c.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <div className="sb-row">
      <Pill caps>off</Pill>
      <Pill caps tone="accent">built</Pill>
      <Pill caps tone="warning">3 tonight</Pill>
    </div>
}`,...l.parameters?.docs?.source}}}})))()}d();export{l as Caps,o as Default,s as Tones,c as WithDot,u as __namedExportsOrder,a as default};