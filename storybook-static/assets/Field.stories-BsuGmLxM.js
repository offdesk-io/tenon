import{t as e}from"./jsx-runtime-DduzgRRO.js";import{n as t,t as n}from"./Field-BDnXbTjf.js";import{n as r}from"./rolldown-runtime-DkW27tQK.js";var i,a,o,s,c,l,u,d,f;function p(){return(p=r((()=>{t(),i=e(),a={title:`Components/Field`,component:n,tags:[`autodocs`],args:{label:`Task`,placeholder:`What needs doing?`},parameters:{docs:{description:{component:"Owns its label, hint and error together. `aria-describedby` points at whichever note is actually rendered."}}}},o={args:{hint:`Shown under the control.`}},s={args:{label:`Owner`,placeholder:`A name`,required:!0}},c={args:{label:`Due`,type:`date`,error:`Pick a date that is not in the past.`,defaultValue:`2020-01-01`}},l={args:{label:`Notes`,multiline:!0,rows:3,placeholder:`Anything worth remembering`}},u={args:{label:`Model`,select:!0,hint:`Used for every new chat.`,defaultValue:`sonnet`,children:(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(`option`,{value:`haiku`,children:`Quick (Haiku)`}),(0,i.jsx)(`option`,{value:`sonnet`,children:`Everyday (Sonnet)`}),(0,i.jsx)(`option`,{value:`opus`,children:`Deep (Opus)`})]})}},d={args:{label:`Locked`,disabled:!0,defaultValue:`Cannot be edited`}},f=[`WithHint`,`Required`,`WithError`,`Multiline`,`Select`,`Disabled`],o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    hint: 'Shown under the control.'
  }
}`,...o.parameters?.docs?.source}}},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Owner',
    placeholder: 'A name',
    required: true
  }
}`,...s.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Due',
    type: 'date',
    error: 'Pick a date that is not in the past.',
    defaultValue: '2020-01-01'
  }
}`,...c.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Notes',
    multiline: true,
    rows: 3,
    placeholder: 'Anything worth remembering'
  }
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Model',
    select: true,
    hint: 'Used for every new chat.',
    defaultValue: 'sonnet',
    children: <>
        <option value="haiku">Quick (Haiku)</option>
        <option value="sonnet">Everyday (Sonnet)</option>
        <option value="opus">Deep (Opus)</option>
      </>
  }
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Locked',
    disabled: true,
    defaultValue: 'Cannot be edited'
  }
}`,...d.parameters?.docs?.source}}}})))()}p();export{d as Disabled,l as Multiline,s as Required,u as Select,c as WithError,o as WithHint,f as __namedExportsOrder,a as default};