// ==Get references to UI elements==
const inputEl = document.getElementById('input');
const previewEl = document.getElementById('preview');
const sampleBtn = document.getElementById('sampleBtn');
const clearBtn = document.getElementById('clearBtn');
const downloadBtn = document.getElementById('downloadBtn');

// ==Key for storing markdown content in localStorage==
const STORAGE_KEY = 'md-interpreter-content-v1';
// ==Load saved content from localStorage, or set default example==
const saved = localStorage.getItem(STORAGE_KEY);
if (saved) {
  inputEl.value = saved;
} else {
  inputEl.value = "# Exemple\\n\\nEcrivez du **Markdown** ici.\\n\\n- Liste\\n- Autre item\\n\\n> Citation\\n\\nconsole.log('hello')\\n";
}

/**
 * ==Render the markdown input to HTML preview==
 * - Parses markdown from inputEl
 * - Sanitizes HTML output
 * - Updates previewEl
 * - Saves raw markdown to localStorage
 */
function render(){
  const raw = inputEl.value || '';
  let html = '';
  try{
    html = marked.parse(raw, {mangle:false, headerIds:true});
  }catch(e){
    html = '<pre>Error rendering markdown</pre>';
    console.error('Marked parse error', e);
  }
  const clean = DOMPurify.sanitize(html);
  previewEl.innerHTML = clean;
  try{
    localStorage.setItem(STORAGE_KEY, raw);
  }catch(e){
    console.warn('Could not save to localStorage', e);
  }
}

// ==Update preview when input changes==
inputEl.addEventListener('input', render);

/**
 * ==Insert sample markdown content when sampleBtn is clicked==
 */
sampleBtn.addEventListener('click', ()=>{
  inputEl.value = "# Exemple de document\\n\\nVoici un paragraphe avec **gras**, *italique*, et un [lien](https://example.com).\\n\\n## Code\\n\\nfunction greet(){\\n  console.log('Salut');\\n}\\n\\n- Item 1\\n- Item 2";
  render();
});

/**
 * ==Clear the input when clearBtn is clicked, after confirmation==
 */
clearBtn.addEventListener('click', ()=>{
  if(confirm('Effacer tout le contenu ?')){
    inputEl.value = '';
    render();
  }
});

/**
 * ==Download the current markdown as a .md file when downloadBtn is clicked==
 */
downloadBtn.addEventListener('click', ()=>{
  try{
    const blob = new Blob([inputEl.value], {type:'text/markdown;charset=utf-8'});
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = 'document.md'; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(()=>URL.revokeObjectURL(url), 1000);
  }catch(e){
    console.error('Download failed', e);
    alert('Impossible de télécharger le fichier');
  }
});

// ==Initial render on page load==
render();
