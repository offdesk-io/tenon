import{t as e}from"./jsx-runtime-DduzgRRO.js";import{n as t,t as n}from"./utils-B_Pxm0Km.js";import{r,t as i}from"./Button-CLgabVzY.js";import{n as a}from"./rolldown-runtime-DkW27tQK.js";function o({tone:e=`neutral`,title:t,actions:r,className:i,children:a,...o}){return(0,s.jsxs)(`div`,{role:c[e],className:n(`tenon-alert`,`tenon-alert--${e}`,i),...o,children:[t&&(0,s.jsx)(`div`,{className:`tenon-alert__title`,children:t}),a&&(0,s.jsx)(`div`,{className:`tenon-alert__body`,children:a}),r&&(0,s.jsx)(`div`,{className:`tenon-alert__actions`,children:r})]})}var s,c;function l(){return(l=a((()=>{t(),s=e(),c={neutral:`status`,info:`status`,success:`status`,warning:`alert`,error:`alert`},o.__docgenInfo={description:``,methods:[],displayName:`Alert`,props:{tone:{required:!1,tsType:{name:`union`,raw:`'neutral' | 'info' | 'success' | 'warning' | 'error'`,elements:[{name:`literal`,value:`'neutral'`},{name:`literal`,value:`'info'`},{name:`literal`,value:`'success'`},{name:`literal`,value:`'warning'`},{name:`literal`,value:`'error'`}]},description:``,defaultValue:{value:`'neutral'`,computed:!1}},title:{required:!1,tsType:{name:`ReactNode`},description:``},actions:{required:!1,tsType:{name:`ReactNode`},description:`Buttons that answer it. Sit under the text.`}},composes:[`Omit`]}})))()}var u,d,f,p,m,h,g,_;function v(){return(v=a((()=>{l(),r(),u=e(),d={title:`Components/Alert`,component:o,tags:[`autodocs`],args:{title:`Run finished`,children:`Nothing changed on disk.`}},f={},p={args:{tone:`info`,title:`Claude wants to run a command`,children:`git status in ~/projects/my-app`}},m={args:{tone:`success`,title:`Merged`,children:`Both commits are on main.`}},h={args:{tone:`warning`,title:`Allow this edit?`,children:`It rewrites a stylesheet in place.`,actions:(0,u.jsxs)(u.Fragment,{children:[(0,u.jsx)(i,{size:`sm`,variant:`confirm`,children:`Allow`}),(0,u.jsx)(i,{size:`sm`,variant:`secondary`,children:`Deny`})]})}},g={args:{tone:`error`,title:`The run stopped`,children:`The server did not answer.`}},_=[`Neutral`,`Info`,`Success`,`WithActions`,`Error`],f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    tone: 'info',
    title: 'Claude wants to run a command',
    children: 'git status in ~/projects/my-app'
  }
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    tone: 'success',
    title: 'Merged',
    children: 'Both commits are on main.'
  }
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    tone: 'warning',
    title: 'Allow this edit?',
    children: 'It rewrites a stylesheet in place.',
    actions: <>
        <Button size="sm" variant="confirm">Allow</Button>
        <Button size="sm" variant="secondary">Deny</Button>
      </>
  }
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    tone: 'error',
    title: 'The run stopped',
    children: 'The server did not answer.'
  }
}`,...g.parameters?.docs?.source}}}})))()}v();export{g as Error,p as Info,f as Neutral,m as Success,h as WithActions,_ as __namedExportsOrder,d as default};