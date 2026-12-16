function a(e,t){let o=new Blob([JSON.stringify(t,null,2)],{type:"application/json"}),s=URL.createObjectURL(o),n=document.createElement("a");n.href=s,n.download=e,document.body.append(n),n.click(),n.remove(),setTimeout(()=>URL.revokeObjectURL(s),1e3)}function r(e){return`${e.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")||"student"}-data-${new Date().toISOString().slice(0,10)}.json`}function i(e){let t=e.trim().split(/\s+/)[0],o=prompt(`Delete ${e}'s account and ALL their data: answers, progress, pets, assignments and messages about them?

This cannot be undone. Download the data first if you want to keep it.

Type \u201C${t}\u201D to delete:`);return o!==null&&o.trim().toLowerCase()===t.toLowerCase()}export{a,r as b,i as c};
