/* Phòng luyện thi Sử 10 - tiện ích giải thích và luyện lại câu sai.
 * Tích hợp: thêm <script src="giai_thich_loi_sai.js"></script> ngay trước </body>
 * sau script chính. Không sửa đáp án gốc, không tự tạo giải thích lịch sử.
 */
(()=>{'use strict';
 const KEY='su10_wrong_review_v1';
 const escapeHTML=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;','"':'&quot;',"'":'&#39;'}[c]));
 const el=(tag,txt)=>{const n=document.createElement(tag);if(txt!==undefined)n.textContent=txt;return n};
 const getSaved=()=>{try{const a=JSON.parse(localStorage.getItem(KEY)||'[]');return Array.isArray(a)?a:[]}catch{return []}};
 const save=a=>{try{localStorage.setItem(KEY,JSON.stringify(a.slice(-200)))}catch{}};
 let lastSignature='',lastMisses=[];
 function explain(q,j){const raw=j==null?q.explanation:q.statements?.[j]?.explanation;
   const status=j==null?q.verificationStatus:q.statements?.[j]?.verificationStatus;
   const src=j==null?q.explanationSource:q.statements?.[j]?.explanationSource;
   return {text:typeof raw==='string'&&raw.trim()?raw.trim():'Chưa có giải thích được xác minh. Hãy bổ sung tài liệu hoặc đáp án có lập luận của giáo viên.',verified:status==='verified',source:src||''};
 }
 function addInfo(card,q,i,misses){const box=el('details');box.style.cssText='margin-top:14px;padding:13px;background:#f1f5ff;border:1px solid #cbd7f5;border-radius:10px';
  const title=el('summary','📖 Giải thích và sửa lỗi sai');title.style.cursor='pointer';box.append(title);
  const body=el('div');body.style.marginTop='12px';
  if(q.type==='mc'){
   const picked=document.querySelector(`input[name="q${i}"]:checked`)?.value;
   const correct=q.answer;
   if(picked!==correct){misses.push({type:'mc',id:q.id});body.append(el('p',`Bạn chọn: ${picked||'Bỏ trống'}. Đáp án theo đề cương: ${correct}.`));}
   else body.append(el('p','Bạn đã chọn đúng theo đáp án đề cương.'));
   const x=explain(q,null);body.append(el('p',x.text));if(x.source)body.append(el('small','Nguồn giải thích: '+x.source));
   if(q.keyKnowledge)body.append(el('p','Cần nhớ: '+q.keyKnowledge));
   if(!x.verified){const w=el('p','⚠️ Chưa được xác minh độc lập; không suy diễn lý do các phương án khác sai.');w.style.color='#8a5600';body.append(w)}
  }else if(q.type==='tf'){
   q.statements.forEach((s,j)=>{const picked=document.querySelector(`input[name="q${i}_${j}"]:checked`)?.value;
    const right=String(s.answer),wrong=picked!==right;if(wrong)misses.push({type:'tf',id:q.id,part:j});
    const row=el('div');row.style.cssText='border-top:1px solid #dbe3f4;padding:9px 0';
    row.append(el('strong',`${'abcd'[j]}. ${wrong?'❌':'✅'} ${s.text}`));
    row.append(el('p',`Bạn chọn: ${picked===undefined?'Bỏ trống':picked==='true'?'Đúng':'Sai'} · Đáp án đề cương: ${s.answer?'Đúng':'Sai'}`));
    const x=explain(q,j);row.append(el('p',x.text));if(x.source)row.append(el('small','Nguồn: '+x.source));if(!x.verified)row.append(el('small',' ⚠️ Giải thích chưa xác minh.'));
    body.append(row);
   });
  }else{body.append(el('p','Tự luận chưa có đáp án và barem chính thức. Không tự động kết luận bài làm đúng hoặc sai.'))}
  box.append(body);card.append(box);
 }
 function questionFor(m){return (window.QUIZ_DATA?.[m.type]||[]).find(q=>q.id===m.id)}
 function renderRetry(host,misses){const area=el('section');area.style.cssText='margin:18px 0;padding:18px;background:white;border-radius:14px;border:1px solid #dce3ee';
  const heading=el('h2','🔁 Luyện lại câu sai');area.append(heading);
  const stats=el('p',`Có ${misses.length} mục cần ôn. Chỉ lưu trên trình duyệt này.`);area.append(stats);
  if(!misses.length){area.append(el('p','Không có câu trắc nghiệm hoặc ý đúng/sai nào cần làm lại.'));host.prepend(area);return}
  const button=el('button','Bắt đầu luyện lại');button.type='button';button.style.cssText='padding:10px 15px;background:#3158c8;color:white;border:0;border-radius:9px;cursor:pointer';area.append(button);
  const form=el('div');area.append(form);button.addEventListener('click',()=>{button.hidden=true;form.replaceChildren();
   misses.forEach((m,i)=>{const q=questionFor(m);if(!q)return;const item=el('div');item.style.cssText='margin:12px 0;padding:12px;border:1px solid #e2e8f0;border-radius:10px';
    item.append(el('p',`${i+1}. ${m.type==='mc'?q.q:q.statements[m.part].text}`));
    const opts=m.type==='mc'?Object.entries(q.options).map(([k,v])=>[k,`${k}. ${v}`]):[['true','Đúng'],['false','Sai']];
    opts.forEach(([value,label])=>{const l=el('label');l.style.cssText='display:block;padding:7px';const inp=document.createElement('input');inp.type='radio';inp.name='retry_'+i;inp.value=value;l.append(inp,document.createTextNode(' '+label));item.append(l)});form.append(item)
   });
   const check=el('button','Chấm lượt ôn lại');check.type='button';check.style.cssText=button.style.cssText;form.append(check);
   check.addEventListener('click',()=>{let ok=0;let total=0;misses.forEach((m,i)=>{const q=questionFor(m);if(!q)return;total++;const val=form.querySelector(`input[name="retry_${i}"]:checked`)?.value;const right=m.type==='mc'?q.answer:String(q.statements[m.part].answer);if(val===right)ok++});const result=el('p',`Đã sửa đúng ${ok}/${total} mục. Đây là kết quả luyện lại, không cộng vào điểm bài thi.`);result.style.fontWeight='bold';form.append(result);check.disabled=true;});
  });host.prepend(area);
 }
 function apply(){const results=document.getElementById('results');if(!results||getComputedStyle(results).display==='none')return;
  if(typeof active==='undefined'||!Array.isArray(active))return;
  const cards=results.querySelectorAll('#review > .question');if(!cards.length||cards.length!==active.length)return;
  const signature=active.map(q=>q.type+q.id).join(',')+'|'+cards.length;
  if(signature===lastSignature&&cards[0].querySelector('details'))return;
  lastSignature=signature;const misses=[];
  active.forEach((q,i)=>addInfo(cards[i],q,i,misses));lastMisses=misses;
  save(misses);results.querySelector('#su10_retry')?.remove();const holder=el('div');holder.id='su10_retry';renderRetry(holder,misses);results.querySelector('#review')?.before(holder);
 }
 const obs=new MutationObserver(()=>{if(document.getElementById('results')?.style.display==='block')setTimeout(apply,0)});
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>obs.observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['style']}));
 else obs.observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['style']});
})();
