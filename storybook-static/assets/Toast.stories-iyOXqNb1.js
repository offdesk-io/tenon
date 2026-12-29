import{m as e}from"./iframe-CiMwjw2c.js";import{t}from"./jsx-runtime-DduzgRRO.js";import{n,t as r}from"./utils-B_Pxm0Km.js";import{r as i,t as a}from"./Button-CLgabVzY.js";import{n as o}from"./rolldown-runtime-DkW27tQK.js";function s(e,{tone:t=`default`,duration:n=4e3}={}){let r=f++;h([...d,{id:r,text:e,tone:t,leaving:!1}]);let i=()=>{d.some(e=>e.id===r&&!e.leaving)&&(h(d.map(e=>e.id===r?{...e,leaving:!0}:e)),setTimeout(()=>h(d.filter(e=>e.id!==r)),150))};return setTimeout(i,n),i}function c({className:e,...t}){let n=(0,l.useSyncExternalStore)(g,_,_);return(0,u.jsx)(`div`,{className:r(`tenon-toaster`,e),...t,children:n.map(e=>(0,u.jsx)(`div`,{role:e.tone===`error`?`alert`:`status`,className:r(`tenon-toast`,e.tone!=="default"&&`tenon-toast--${e.tone}`,e.leaving&&`tenon-toast--leaving`),children:e.text},e.id))})}var l,u,d,f,p,m,h,g,_;function v(){return(v=o((()=>{l=e(),n(),u=t(),d=[],f=1,p=new Set,m=()=>{for(let e of p)e()},h=e=>{d=e,m()},g=e=>(p.add(e),()=>{p.delete(e)}),_=()=>d,c.__docgenInfo={description:`Where toasts appear. Render one, once, near the root of the app.`,methods:[],displayName:`Toaster`}})))()}var y,b,x,S;function C(){return(C=o((()=>{i(),v(),y=t(),b={title:`Components/Toast`,component:c,tags:[`autodocs`]},x={render:()=>(0,y.jsxs)(`div`,{className:`sb-grid`,children:[(0,y.jsx)(a,{onClick:()=>s(`Saved`),children:`Default`}),(0,y.jsx)(a,{onClick:()=>s(`Done takes tasks only`,{tone:`warning`}),children:`Warning`}),(0,y.jsx)(a,{onClick:()=>s(`Could not save the list`,{tone:`error`}),children:`Error`}),(0,y.jsx)(a,{onClick:()=>s(`Plan agreed`,{tone:`success`}),children:`Success`}),(0,y.jsx)(c,{})]})},S=[`Tones`],x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: () => <div className="sb-grid">
      <Button onClick={() => toast('Saved')}>Default</Button>
      <Button onClick={() => toast('Done takes tasks only', {
      tone: 'warning'
    })}>Warning</Button>
      <Button onClick={() => toast('Could not save the list', {
      tone: 'error'
    })}>Error</Button>
      <Button onClick={() => toast('Plan agreed', {
      tone: 'success'
    })}>Success</Button>
      <Toaster />
    </div>
}`,...x.parameters?.docs?.source}}}})))()}C();export{x as Tones,S as __namedExportsOrder,b as default};