import{m as e}from"./iframe-CiMwjw2c.js";import{t}from"./jsx-runtime-DduzgRRO.js";import{r as n,t as r}from"./Button-CLgabVzY.js";import{n as i,t as a}from"./SegmentedControl-DEkEfjFC.js";import{n as o,t as s}from"./BottomSheet-Bo7OmKfx.js";import{n as c}from"./rolldown-runtime-DkW27tQK.js";function l(){let[e,t]=(0,u.useState)(!0),[n,i]=(0,u.useState)(`list`);return(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)(r,{onClick:()=>t(!0),children:`Open the sheet`}),(0,d.jsx)(s,{open:e,onClose:()=>t(!1),title:`Filters`,subtitle:`3 on`,footer:(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)(r,{variant:`ghost`,children:`Clear all`}),(0,d.jsx)(r,{onClick:()=>t(!1),children:`Done`})]}),children:(0,d.jsx)(a,{"aria-label":`View`,value:n,onChange:i,options:[{value:`list`,label:`List`},{value:`columns`,label:`Board`}]})})]})}var u,d,f,p,m,h;function g(){return(g=c((()=>{u=e(),o(),n(),i(),d=t(),f={title:`Components/BottomSheet`,component:s,tags:[`autodocs`],args:{open:!1,onClose:()=>{},title:`Filters`,children:null},parameters:{docs:{description:{component:`A Modal docked to the bottom edge, the task board's phone sheet: full width, rounded at the top, with a grip, and a swipe down on the body closes it unless the body has been scrolled. The focus trap, Escape, the scrim and aria-modal are Modal's. Footer buttons share the width at 44px.`}}}},p={render:()=>(0,d.jsx)(l,{})},m={globals:{viewport:{value:`mobile1`,isRotated:!1}},render:()=>(0,d.jsx)(l,{})},h=[`Sheet`,`Narrow`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: () => <Demo />
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  globals: {
    viewport: {
      value: 'mobile1',
      isRotated: false
    }
  },
  render: () => <Demo />
}`,...m.parameters?.docs?.source}}}})))()}g();export{m as Narrow,p as Sheet,h as __namedExportsOrder,f as default};