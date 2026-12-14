/* PHẦN MÃ của Bài 11. Một số lực trong thực tiễn: phòng thí nghiệm, câu kiểm tra lại (đổi số), điều kiện chấm 3 nhiệm vụ.
   Không phải nội dung chữ: chữ nằm ở noi-dung/bai-11.js. Sửa file này cần biết lập trình. */
(function(){
var K=window.K,F=K.F,C=K.C,G=10;
function st(s){var N=s.m*G,fmax=s.mu*N,slide=s.F>fmax+1e-9,fms=slide?fmax:s.F,a=slide?(s.F-fmax)/s.m:0;return {N:N,fmax:fmax,slide:slide,fms:fms,a:a}}
window.LESSON_TN={id:"VL10-11",
 lab:{sliders:[{k:"m",label:"Khối lượng m (kg)",min:1,max:10,step:1,val:5,fmt:function(x){return F(x,0)+' kg'}},{k:"mu",label:"Hệ số ma sát μ",min:0.1,max:0.8,step:0.1,val:0.3,fmt:function(x){return F(x,1)}},{k:"F",label:"Lực kéo ngang F (N)",min:0,max:80,step:5,val:10,fmt:function(x){return F(x,0)+' N'}}],svg:function(s){
   var r=st(s),o=K.panel(6,6,628,388),cx=290,gy=260,w=70+s.m*3;
   o+=K.line(30,gy,610,gy,C.ground,4);
   o+=K.rect(cx-w/2,gy-w,w,w,C.obj,'#4F46E5',6)+K.T(cx,gy-w/2+5,s.m+' kg',{fill:'#2a1b00'}).replace('stroke-width:3.5px','stroke-width:0px');
   o+=K.arrow(cx+w/2,gy-w/2,cx+w/2+s.F*2.5,gy-w/2,C.pink,5)+K.arrow(cx-w/2,gy-12,cx-w/2-r.fms*2.5,gy-12,C.a,5);
   o+=K.arrow(cx,gy-w,cx,gy-w-r.N*1.2,C.v,4)+K.arrow(cx,gy-w/2,cx,gy-w/2+r.N*1.2,C.ok,4);
   o+=K.T(cx+w/2+s.F*1.25,gy-w/2-14,'F = '+F(s.F,0)+' N',{fill:C.pink,w:1,fs:12})+K.T(cx-w/2-r.fms*1.25,gy-30,'F_ms = '+F(r.fms,1)+' N',{fill:C.a,w:1,fs:12})+K.T(cx+10,gy-w-r.N*1.2-8,'N = '+F(r.N,0)+' N',{fill:C.v,w:1,fs:12,anchor:'start'})+K.T(cx+10,gy-w/2+r.N*1.2+16,'P = '+F(r.N,0)+' N',{fill:C.ok,w:1,fs:12,anchor:'start'});
   o+=K.T(30,40,r.slide?'Vật TRƯỢT với a = '+F(r.a,2)+' m/s²':'Vật ĐỨNG YÊN (ma sát nghỉ = lực kéo)',{anchor:'start',fs:16,w:1,fill:r.slide?C.ok:C.acc});
   o+=K.T(30,64,'Ma sát cực đại μN = '+F(r.fmax,1)+' N',{anchor:'start',fs:13,fill:C.mute});
   return K.svg(o);},out:function(s){var r=st(s);return K.out([['P = N = m·g',F(r.N,0)+' N'],['Ma sát cực đại μN',F(r.fmax,1)+' N'],['Lực ma sát hiện tại',F(r.fms,1)+' N'],['Gia tốc',F(r.a,2)+' m/s²']])}},
 retest:function(){return K.rt(function(){
   var m=K.pick([2,4,5,10]),mu=K.pick([.2,.3,.5]),f=mu*m*G;
   return {t:'Vật '+m+' kg trượt trên sàn ngang, hệ số ma sát trượt '+F(mu,1)+' (g = 10 m/s²). Độ lớn lực ma sát trượt là bao nhiêu?',
    good:F(f,1)+' N',bad:[F(mu*m,2)+' N',F(m*G,0)+' N',F(G/mu,1)+' N'],tr:[0,0,-1],
    h:'F_ms = μ·N, với N = m·g trên mặt phẳng ngang.',e:'F_ms = '+F(mu,1)+' · '+m+' · 10 = '+F(f,1)+' N.'}})},
 MS_OK:[function(s){return s.m===5&&K.eq(s.mu,.4)&&s.F===15},
  function(s){return s.m===5&&K.eq(s.mu,.4)&&s.F===30},
  function(s){return K.eq(s.mu*s.m*G,10)&&s.F>10}]};
})();
