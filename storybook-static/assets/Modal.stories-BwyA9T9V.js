import{m as e}from"./iframe-CiMwjw2c.js";import{t}from"./jsx-runtime-DduzgRRO.js";import{r as n,t as r}from"./Button-CLgabVzY.js";import{n as i,t as a}from"./Field-BDnXbTjf.js";import{n as o,r as s,t as c}from"./Modal-BrVX-2aX.js";import{n as l,t as u}from"./Textarea-CDclsDhA.js";import{n as d}from"./rolldown-runtime-DkW27tQK.js";function f({label:e,variant:t=`secondary`,children:n}){let[i,a]=(0,p.useState)(!1);return(0,m.jsxs)(m.Fragment,{children:[(0,m.jsx)(r,{variant:t,onClick:()=>a(!0),children:e}),n(i,()=>a(!1))]})}var p,m,h,g,_,v,y;function b(){return(b=d((()=>{p=e(),n(),i(),s(),l(),m=t(),h={title:`Components/Modal`,component:c,tags:[`autodocs`],args:{open:!1,onClose:()=>{},title:`Title`,children:null},parameters:{docs:{story:{inline:!1,iframeHeight:420},description:{component:`Escape, the X and the scrim close it. Tab stays inside, and focus goes back to the button. The document one keeps the size you drag it to.`}}}},g={render:()=>(0,m.jsx)(f,{label:`Chat window`,variant:`primary`,children:(e,t)=>(0,m.jsxs)(c,{open:e,onClose:t,title:`Nightly job`,subtitle:`scheduler · 06:00`,size:`lg`,footer:(0,m.jsxs)(m.Fragment,{children:[(0,m.jsx)(u,{autoGrow:!0,placeholder:`Reply…`,style:{flex:1}}),(0,m.jsx)(r,{variant:`primary`,children:`Send`})]}),children:[(0,m.jsx)(`p`,{className:`tenon-body`,children:`The body scrolls and the head and footer stay where they are.`}),Array.from({length:14},(e,t)=>(0,m.jsxs)(`p`,{className:`tenon-body-sm`,children:[`Line `,t+1,`. Something the agent did.`]},t))]})})},_={render:()=>(0,m.jsx)(f,{label:`Document, split and resizable`,children:(e,t)=>(0,m.jsxs)(c,{open:e,onClose:t,title:`Write the Tenon migration note`,subtitle:`In Waiting for review · Design System · Doing · 14 Sep, 02:14 · planning agent`,size:`xl`,layout:`split`,resizable:!0,resizeKey:`tenon-storybook-doc-size`,footer:(0,m.jsxs)(m.Fragment,{children:[(0,m.jsx)(r,{variant:`secondary`,children:`Turn it down`}),(0,m.jsx)(r,{variant:`confirm`,children:`Accept`})]}),children:[(0,m.jsxs)(o,{aside:!0,children:[(0,m.jsx)(`h3`,{className:`tenon-heading-6`,children:`History`}),Array.from({length:12},(e,t)=>(0,m.jsxs)(`p`,{className:`tenon-body-sm`,children:[`Night `,t+1,`: replanned.`]},t))]}),(0,m.jsxs)(o,{children:[(0,m.jsx)(`h3`,{className:`tenon-heading-4`,children:`Plan`}),Array.from({length:24},(e,t)=>(0,m.jsxs)(`p`,{className:`tenon-body-sm`,children:[`Step `,t+1,`. Each column scrolls on its own. Drag the corner; the size is kept.`]},t))]})]})})},v={render:()=>(0,m.jsx)(f,{label:`Confirmation`,children:(e,t)=>(0,m.jsx)(c,{open:e,onClose:t,title:`Turn this one down?`,subtitle:`Write the Tenon migration note`,size:`sm`,initialFocus:`footer`,onSubmit:t,footer:(0,m.jsxs)(m.Fragment,{children:[(0,m.jsx)(r,{variant:`secondary`,onClick:t,children:`Keep it`}),(0,m.jsx)(r,{variant:`destructive`,onClick:t,children:`Turn it down`})]}),children:(0,m.jsx)(a,{label:`Why`,multiline:!0,rows:3,placeholder:`⌘↵ sends it from here`})})})},y=[`ChatWindow`,`DocumentSplitAndResizable`,`Confirmation`],g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: () => <Opener label="Chat window" variant="primary">
      {(open, close) => <Modal open={open} onClose={close} title="Nightly job" subtitle="scheduler · 06:00" size="lg" footer={<><Textarea autoGrow placeholder="Reply…" style={{
        flex: 1
      }} /><Button variant="primary">Send</Button></>}>
          <p className="tenon-body">The body scrolls and the head and footer stay where they are.</p>
          {Array.from({
        length: 14
      }, (_, i) => <p key={i} className="tenon-body-sm">Line {i + 1}. Something the agent did.</p>)}
        </Modal>}
    </Opener>
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: () => <Opener label="Document, split and resizable">
      {(open, close) => <Modal open={open} onClose={close} title="Write the Tenon migration note" subtitle="In Waiting for review · Design System · Doing · 14 Sep, 02:14 · planning agent" size="xl" layout="split" resizable resizeKey="tenon-storybook-doc-size" footer={<><Button variant="secondary">Turn it down</Button><Button variant="confirm">Accept</Button></>}>
          <ModalPane aside>
            <h3 className="tenon-heading-6">History</h3>
            {Array.from({
          length: 12
        }, (_, i) => <p key={i} className="tenon-body-sm">Night {i + 1}: replanned.</p>)}
          </ModalPane>
          <ModalPane>
            <h3 className="tenon-heading-4">Plan</h3>
            {Array.from({
          length: 24
        }, (_, i) => <p key={i} className="tenon-body-sm">Step {i + 1}. Each column scrolls on its own. Drag the corner; the size is kept.</p>)}
          </ModalPane>
        </Modal>}
    </Opener>
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: () => <Opener label="Confirmation">
      {(open, close) => <Modal open={open} onClose={close} title="Turn this one down?" subtitle="Write the Tenon migration note" size="sm" initialFocus="footer" onSubmit={close} footer={<><Button variant="secondary" onClick={close}>Keep it</Button><Button variant="destructive" onClick={close}>Turn it down</Button></>}>
          <Field label="Why" multiline rows={3} placeholder="⌘↵ sends it from here" />
        </Modal>}
    </Opener>
}`,...v.parameters?.docs?.source}}}})))()}b();export{g as ChatWindow,v as Confirmation,_ as DocumentSplitAndResizable,y as __namedExportsOrder,h as default};