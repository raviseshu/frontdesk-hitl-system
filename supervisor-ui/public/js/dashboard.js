document.addEventListener('DOMContentLoaded', ()=> {
  loadAll(); setInterval(loadAll,10000);
});
async function loadAll(){
  await Promise.all([loadPending(),loadResolved(),loadKB()]);
}
async function loadPending(){
  const c=document.getElementById('pending-requests');
  c.innerHTML=''; let data=await api.getPending();
  document.getElementById('pending-count').textContent=`${data.length} Pending`;
  if(!data.length){
    c.innerHTML='<div class="empty-state"><div class="empty-state-icon">✅</div><p>No pending requests</p></div>';
    return;
  }
  data.forEach(r=>{
    let card=document.createElement('div');
    card.className='card request-card mb-3';
    card.innerHTML=`
      <div class="card-body">
        <div class="d-flex justify-content-between">
          <h6>👤 ${r.caller_id}</h6>
          <small>${new Date(r.created_at).toLocaleString()}</small>
        </div>
        <div class="alert alert-light mt-2">${r.question}</div>
        <textarea id="ans-${r.id}" class="answer-textarea form-control" placeholder="Answer..."></textarea>
        <button class="btn btn-resolve w-100 mt-2" onclick="doResolve('${r.id}')">Send & Learn</button>
      </div>
    `;
    c.appendChild(card);
  });
}
async function doResolve(id){
  let ans=document.getElementById(`ans-${id}`).value.trim();
  if(!ans) return alert('Provide answer');
  await api.resolve(id,ans);
  loadAll();
  showSuccess('Answered and learned!');
}
async function loadResolved(){
  const c=document.getElementById('resolved-requests');
  c.innerHTML=''; let data=await api.getResolved();
  if(!data.length){
    c.innerHTML='<div class="text-center text-muted py-3">No resolved</div>';
    return;
  }
  data.slice(0,10).forEach(r=>{
    let div=document.createElement('div');
    div.className='card resolved-card mb-2';
    div.innerHTML=`
      <div class="card-body d-flex justify-content-between">
        <div><strong>${r.question}</strong><br><small>${r.supervisor_answer}</small></div>
        <small>${new Date(r.resolved_at).toLocaleString()}</small>
      </div>
    `;
    c.appendChild(div);
  });
}
async function loadKB(){
  const c=document.getElementById('knowledge-base');
  c.innerHTML=''; let data=await api.getKB();
  if(!data.length){
    c.innerHTML='<div class="empty-state"><div class="empty-state-icon">📚</div><p>No learned answers</p></div>';
    return;
  }
  data.forEach(e=>{
    let div=document.createElement('div');
    div.className='kb-item';
    div.innerHTML=`
      <div class="kb-question"><strong>${e.question}</strong></div>
      <div class="kb-answer">${e.answer}</div>
      <div class="kb-meta">Used ${e.usage_count} times • ${new Date(e.created_at).toLocaleString()}</div>
    `;
    c.appendChild(div);
  });
}
function showSuccess(msg){
  document.getElementById('success-message').textContent=msg;
  new bootstrap.Modal(document.getElementById('successModal')).show();
}
