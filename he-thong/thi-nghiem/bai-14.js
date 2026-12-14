/* PHẦN MÃ của Bài 14. Momen lực. Điều kiện cân bằng của vật: phòng thí nghiệm, câu kiểm tra lại (đổi số), điều kiện chấm 3 nhiệm vụ.
   Không phải nội dung chữ: chữ nằm ở noi-dung/bai-14.js. Sửa file này cần biết lập trình. */
(function(){
var K=window.K,F=K.F,C=K.C,G=10;
function mo(s){return {l:s.m1*G*s.d1,r:s.m2*G*s.d2}}
window.LESSON_TN={id:"VL10-14",
 lab:{sliders:[{k:"m1",label:"Vật trái m_1 (kg)",min:1,max:10,step:1,val:4,fmt:function(x){return F(x,0)+' kg'}},{k:"d1",label:"Cách trục d_1 (m)",min:0.5,max:3,step:0.5,val:2,fmt:function(x){return F(x,1)+' m'}},{k:"m2",label:"Vật phải m_2 (kg)",min:1,max:10,step:1,val:4,fmt:function(x){return F(x,0)+' kg'}},{k:"d2",label:"Cách trục d_2 (m)",min:0.5,max:3,step:0.5,val:1,fmt:function(x){return F(x,1)+' m'}}],svg:function(s){
   var q=mo(s),tilt=Math.max(-14,Math.min(14,(q.r-q.l)/Math.max(q.l,q.r,1)*20)),th=tilt*Math.PI/180,cx=320,cy=250,k=80;
   var o=K.panel(6,6,628,388);
   o+='<polygon points="'+cx+','+cy+' '+(cx-30)+','+(cy+80)+' '+(cx+30)+','+(cy+80)+'" fill="'+C.obj2+'" stroke="#fff"/>';
   var L=[cx-3*k*Math.cos(th),cy+3*k*Math.sin(th)],R=[cx+3*k*Math.cos(th),cy-3*k*Math.sin(th)];
   o+=K.line(L[0],L[1],R[0],R[1],C.obj,8);
   var pl=[cx-s.d1*k*Math.cos(th),cy+s.d1*k*Math.sin(th)],pr=[cx+s.d2*k*Math.cos(th),cy-s.d2*k*Math.sin(th)];
   var wl=16+s.m1*3,wr=16+s.m2*3;
   o+=K.rect(pl[0]-wl/2,pl[1]-wl-4,wl,wl,C.v,'#4F46E5',4)+K.rect(pr[0]-wr/2,pr[1]-wr-4,wr,wr,C.a,'#4F46E5',4);
   o+=K.T(pl[0],pl[1]-wl-12,s.m1+' kg',{fs:12,w:1})+K.T(pr[0],pr[1]-wr-12,s.m2+' kg',{fs:12,w:1});
   o+=K.circle(cx,cy,6,'#4F46E5')+K.T(cx,cy+100,'trục quay',{fs:12,fill:C.mute});
   o+=K.T(36,44,'M_trái = m₁·g·d₁ = '+F(q.l,0)+' N·m',{anchor:'start',fs:15,fill:C.v,w:1})+K.T(36,68,'M_phải = m₂·g·d₂ = '+F(q.r,0)+' N·m',{anchor:'start',fs:15,fill:C.a,w:1});
   o+=K.T(36,96,Math.abs(q.l-q.r)<1e-9?'CÂN BẰNG':(q.r>q.l?'Quay xuống bên phải':'Quay xuống bên trái'),{anchor:'start',fs:17,w:1,fill:Math.abs(q.l-q.r)<1e-9?C.ok:C.acc});
   return K.svg(o);},out:function(s){var q=mo(s);return K.out([['M trái = m₁gd₁',F(q.l,0)+' N·m'],['M phải = m₂gd₂',F(q.r,0)+' N·m'],['Chênh lệch',F(q.r-q.l,0)+' N·m'],['Trạng thái',Math.abs(q.l-q.r)<1e-9?'cân bằng':(q.r>q.l?'nghiêng phải':'nghiêng trái')]])}},
 retest:function(){return K.rt(function(){
   var p=K.pick([[4,3,6],[2,3,3],[6,2,4],[5,2,10],[3,2,2]]),m1=p[0],d1=p[1],m2=p[2],d2=m1*d1/m2;
   return {t:'Bập bênh cân bằng. Bên trái có vật '+m1+' kg cách trục '+d1+' m, bên phải có vật '+m2+' kg. Vật bên phải cách trục bao nhiêu mét?',
    good:F(d2,2)+' m',bad:[F(d1,2)+' m',F(m2*d1/m1,2)+' m',F(m1*d1,2)+' m'],tr:[1,1,-1],
    h:'m₁d₁ = m₂d₂.',e:'d₂ = '+m1+'·'+d1+'/'+m2+' = '+F(d2,2)+' m.'}})},
 MS_OK:[function(s){var q=mo(s);return Math.abs(q.l-q.r)<1e-6&&s.m1!==s.m2},
  function(s){var q=mo(s);return s.m2===3*s.m1&&Math.abs(q.l-q.r)<1e-6},
  function(s){var q=mo(s);return K.eq(q.r-q.l,20)}]};
})();
