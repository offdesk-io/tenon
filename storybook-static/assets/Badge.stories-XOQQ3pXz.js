import{t as e}from"./jsx-runtime-DduzgRRO.js";import{n as t,t as n}from"./Badge-CpnroagP.js";import{n as r}from"./rolldown-runtime-DkW27tQK.js";var i,a,o,s,c,l,u;function d(){return(d=r((()=>{t(),i=e(),a={title:`Components/Badge`,component:n,tags:[`autodocs`],args:{count:3,label:`waiting on you`}},o={},s={render:()=>(0,i.jsx)(`div`,{className:`sb-row`,children:[1,7,42,128].map(e=>(0,i.jsx)(n,{count:e,label:`waiting on you`},e))})},c={render:()=>(0,i.jsx)(`div`,{className:`sb-row`,children:[`accent`,`neutral`,`success`,`warning`,`error`,`running`].map(e=>(0,i.jsx)(n,{count:3,tone:e},e))})},l={render:()=>(0,i.jsxs)(`div`,{className:`sb-row`,children:[(0,i.jsx)(n,{count:0}),(0,i.jsx)(`span`,{className:`tenon-caption`,children:`(nothing between these)`})]})},u=[`Default`,`Counts`,`Tones`,`ZeroDrawsNothing`],o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{}`,...o.parameters?.docs?.source}}},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  render: () => <div className="sb-row">
      {[1, 7, 42, 128].map(n => <Badge key={n} count={n} label="waiting on you" />)}
    </div>
}`,...s.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  render: () => <div className="sb-row">
      {(['accent', 'neutral', 'success', 'warning', 'error', 'running'] as const).map(t => <Badge key={t} count={3} tone={t} />)}
    </div>
}`,...c.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <div className="sb-row">
      <Badge count={0} />
      <span className="tenon-caption">(nothing between these)</span>
    </div>
}`,...l.parameters?.docs?.source}}}})))()}d();export{s as Counts,o as Default,c as Tones,l as ZeroDrawsNothing,u as __namedExportsOrder,a as default};