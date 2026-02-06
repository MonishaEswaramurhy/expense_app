// scripts.js - handles upload UX and chart rendering

// Upload UX
const dropZone = document.getElementById('dropZone');
const fileInput = document.getElementById('fileInput');
const chooseBtn = document.getElementById('chooseBtn');
const fileName = document.getElementById('fileName');
const errorMsg = document.getElementById('errorMsg');
const uploadForm = document.getElementById('uploadForm');

if(dropZone){
  ['dragenter','dragover'].forEach(e=>dropZone.addEventListener(e, ev=>{ ev.preventDefault(); ev.stopPropagation(); dropZone.classList.add('dragover'); }));
  ['dragleave','drop'].forEach(e=>dropZone.addEventListener(e, ev=>{ ev.preventDefault(); ev.stopPropagation(); dropZone.classList.remove('dragover'); }));
  dropZone.addEventListener('drop', ev=>{
    const f = ev.dataTransfer.files[0];
    if(f) setFile(f);
  });
  chooseBtn.addEventListener('click', ()=>fileInput.click());
  fileInput.addEventListener('change', ()=>{
    if(fileInput.files.length) setFile(fileInput.files[0]);
  });
  function setFile(f){
    errorMsg.textContent = '';
    if(!f.name.toLowerCase().endsWith('.csv')){ errorMsg.textContent = 'Please select a CSV file.'; fileInput.value = ''; fileName.textContent = ''; return; }
    fileName.textContent = f.name;
    // if the form has a native file input, nothing else needed
  }
  uploadForm.addEventListener('submit', ev=>{
    if(!fileInput.files.length){ ev.preventDefault(); errorMsg.textContent='Please choose a CSV file first.'; }
  });
}

// Chart rendering (if canvas exists)
function renderCategoryChart(){
  const canvas = document.getElementById('categoryChart');
  if(!canvas || typeof CATEGORY_DATA === 'undefined') return;
  const ctx = canvas.getContext('2d');
  const colors = CATEGORY_LABELS.map((_,i)=>`hsl(${(i*47)%360} 70% 60%)`);
  new Chart(ctx, {
    type: 'pie',
    data: {
      labels: CATEGORY_LABELS,
      datasets: [{ data: CATEGORY_DATA, backgroundColor: colors }]
    },
    options: {
      plugins: { legend: { labels: { color: '#fff' } } }
    }
  });
}

if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', renderCategoryChart);
else renderCategoryChart();
