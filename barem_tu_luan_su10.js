/* Barem TỰ ÔN TẬP cho 4 câu tự luận cuối (câu 3-6), KHÔNG phải barem giáo viên.
Chỉ người học tự đánh dấu ý đã làm đúng; không chấm tự động bằng AI. */
(()=>{'use strict';
const R={"3": [["Nêu thành tựu chữ viết Trung Hoa (giáp cốt, chữ Hán...)", 0.35], ["Nêu tư tưởng, tôn giáo tiêu biểu (Nho giáo, Đạo giáo...)", 0.3], ["Nêu văn học, sử học và dẫn chứng", 0.45], ["Nêu bốn phát minh lớn và ít nhất một công trình kiến trúc", 0.6], ["Phân tích ý nghĩa, ảnh hưởng của các thành tựu", 0.8]], "4": [["Kể được các lĩnh vực thành tựu Hy Lạp – La Mã", 0.5], ["Trình bày thành tựu yêu thích thứ nhất kèm ví dụ", 0.5], ["Trình bày thành tựu yêu thích thứ hai kèm ví dụ", 0.5], ["Trình bày thành tựu yêu thích thứ ba kèm ví dụ", 0.5], ["Giải thích ý nghĩa/ảnh hưởng của ba thành tựu đã chọn", 0.5]], "5": [["Nêu thành tựu văn học kèm tác giả/tác phẩm", 0.6], ["Nêu hội họa, điêu khắc, kiến trúc kèm dẫn chứng", 0.55], ["Nêu tiến bộ khoa học, kĩ thuật", 0.35], ["Nêu tư tưởng nhân văn, phê phán trật tự phong kiến", 0.6], ["Khái quát ý nghĩa của phong trào Phục hưng", 0.4]], "6": [["Nêu thành tựu chữ viết và văn học Ấn Độ", 0.45], ["Nêu các tôn giáo lớn và vai trò", 0.45], ["Nêu kiến trúc, điêu khắc kèm ví dụ", 0.5], ["Nêu toán học, số 0 và khoa học/y học", 0.55], ["Nêu ý nghĩa và ảnh hưởng đến khu vực, thế giới", 0.55]]};
function render(){
 const results=document.getElementById('results');if(!results||getComputedStyle(results).display==='none')return;
 if(typeof active==='undefined'||!Array.isArray(active))return;
 const cards=results.querySelectorAll('#review > .question');if(cards.length!==active.length)return;
 const essayCount=active.filter(q=>q.type==='essay').length;
 const isMock=active.some(q=>q.type==='mc')&&active.some(q=>q.type==='tf');
 active.forEach((q,i)=>{if(q.type!=='essay'||!R[q.id]||cards[i].querySelector('.rubric-su10'))return;
 const max=isMock?1.5:essayCount===4?2.5:10/Math.max(1,essayCount);const scale=max/2.5;
 const box=document.createElement('details');box.className='rubric-su10';box.style.cssText='padding:14px;margin-top:14px;background:#fff8e8;border:1px solid #e4c985;border-radius:10px';
 const title=document.createElement('summary');title.textContent='📝 Barem tự đối chiếu (tham khảo) – tối đa '+max.toFixed(2)+' điểm';box.append(title);
 const info=document.createElement('p');info.textContent='Chỉ đánh dấu khi bài làm có ý đúng và đủ dẫn chứng. Ý chưa chắc đúng thì không đánh dấu. Đây không phải điểm giáo viên.';box.append(info);
 const list=document.createElement('div');box.append(list);
 R[q.id].forEach(([label,point],j)=>{const line=document.createElement('label');line.style.cssText='display:block;padding:7px;border-bottom:1px solid #ebdfc6';const cb=document.createElement('input');cb.type='checkbox';cb.dataset.points=String(point*scale);line.append(cb,document.createTextNode(' '+label+' ('+(point*scale).toFixed(2)+' điểm tối đa)'));list.append(line)});
 const score=document.createElement('p');score.style.fontWeight='bold';box.append(score);
 const update=()=>{let total=0;list.querySelectorAll('input:checked').forEach(x=>total+=Number(x.dataset.points));score.textContent='Điểm tự đối chiếu: '+total.toFixed(2)+' / '+max.toFixed(2)+' (chưa được giáo viên xác nhận)'};
 list.addEventListener('change',update);update();cards[i].append(box);
 });
}
let pending=false;const observer=new MutationObserver(()=>{if(pending)return;pending=true;setTimeout(()=>{pending=false;render()},50)});
const boot=()=>observer.observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['style']});
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();
