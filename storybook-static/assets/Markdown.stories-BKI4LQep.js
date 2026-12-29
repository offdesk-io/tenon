import{n as e,t}from"./Markdown-i_IvzCVs.js";import{n}from"./rolldown-runtime-DkW27tQK.js";var r,i,a,o,s;function c(){return(c=n((()=>{e(),r={title:`Components/Markdown`,component:t,tags:[`autodocs`],args:{children:"A **reply** with `code`, _italics_ and a link https://tenon.example/docs.\n\n- one\n- two\n\n```\nnpm run build\n```"},parameters:{docs:{description:{component:`Renders the subset a model's reply uses, as React elements rather than an HTML string. What falls outside the subset shows as written.`}}}},i={},a={args:{inline:!0,children:"Just **one line** with `code` in it."}},o={args:{children:`A [labelled link](https://tenon.example/docs) reads as prose, where a bare URL like https://tenon.example still becomes a link on its own. A bracket with nothing to fill it in yet, like [the missing piece], stays visible as a gap.`}},s=[`Default`,`Inline`,`LinksAndPlaceholders`],i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{}`,...i.parameters?.docs?.source}}},a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    inline: true,
    children: 'Just **one line** with \`code\` in it.'
  }
}`,...a.parameters?.docs?.source}}},o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    children: 'A [labelled link](https://tenon.example/docs) reads as prose, ' + 'where a bare URL like https://tenon.example still becomes a link on its own. ' + 'A bracket with nothing to fill it in yet, like [the missing piece], stays visible as a gap.'
  }
}`,...o.parameters?.docs?.source}}}})))()}c();export{i as Default,a as Inline,o as LinksAndPlaceholders,s as __namedExportsOrder,r as default};