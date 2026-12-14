/* PHẦN MÃ của Bài 6. Thực hành đo tốc độ của vật chuyển động thẳng: phòng thí nghiệm, câu kiểm tra lại (đổi số), điều kiện chấm 3 nhiệm vụ.
   Không phải nội dung chữ: chữ nằm ở noi-dung/bai-06.js. Sửa file này cần biết lập trình. */
(function(){
var K=window.K,F=K.F,C=K.C;
function vv(s){return 10*s.d/s.dt} /* d (cm), dt (ms) -> m/s */
function dv(s){return 0.1/s.d+1/s.dt} /* sai số tương đối: thước 1 mm, đồng hồ 1 ms */
window.LESSON_TN={id:"VL10-06",
 lab:{sliders:[{k:"d",label:"Bề rộng tấm chắn d (cm)",min:1,max:10,step:1,val:4,fmt:function(x){return F(x,0)+' cm'}},{k:"dt",label:"Thời gian che tia Δt (ms)",min:10,max:200,step:5,val:20,fmt:function(x){return F(x,0)+' ms'}}],svg:function(s){
   var o=K.panel(6,6,628,388),gx=320;
   o+=K.rect(30,250,580,10,C.ground,null,4);
   o+=K.rect(gx-14,120,8,130,C.obj2,null,2)+K.rect(gx+6,120,8,130,C.obj2,null,2)+K.line(gx-6,170,gx+6,170,C.pink,3,'3 3')+K.T(gx,108,'cổng quang',{fs:12,fill:C.mute});
   var w=s.d*10,x0=gx-w/2;
   o+=K.rect(60,200,x0-60+w,40,C.obj,'#4F46E5',6)+K.circle(100,246,8,C.paper,'#4F46E5',2)+K.circle(x0+w-30,246,8,C.paper,'#4F46E5',2);
   o+=K.rect(x0,150,w,52,C.a,'#4F46E5',2)+K.T(x0+w/2,185,'d = '+F(s.d,0)+' cm',{fs:12,w:1,fill:'#2a1b00'}).replace('stroke-width:3.5px','stroke-width:0px');
   o+=K.arrow(60,288,150,288,C.v)+K.T(105,310,'chuyển động',{fs:12,fill:C.v});
   o+=K.T(36,60,'v = d/Δt = '+F(vv(s),2)+' m/s',{anchor:'start',fs:20,w:1,fill:C.v})+K.T(36,86,'Sai số tương đối của v ≈ '+F(dv(s)*100,1)+' %',{anchor:'start',fs:14,fill:dv(s)<=.05?C.ok:C.bad,w:1});
   o+=K.T(36,350,'Giả sử thước chia 1 mm và đồng hồ chia 1 ms',{anchor:'start',fs:12,fill:C.mute});
   return K.svg(o);},out:function(s){return K.out([['v = d/Δt',F(vv(s),2)+' m/s'],['δd = 1 mm / d',F(0.1/s.d*100,1)+' %'],['δt = 1 ms / Δt',F(1/s.dt*100,1)+' %'],['δv = δd + δt',F(dv(s)*100,1)+' %']])}},
 retest:function(){return K.rt(function(){
   var p=K.pick([[5,1,50],[4,.5,80],[3,1.5,20],[6,2,30],[10,1,100]]),d=p[0],v=p[1],dt=p[2];
   return {t:'Tấm chắn rộng '+d+' cm che tia sáng trong '+dt+' ms. Tốc độ của xe là bao nhiêu?',
    good:F(v,1)+' m/s',bad:[F(v/10,2)+' m/s',F(v*10,0)+' m/s',F(v*100,0)+' m/s'],tr:[1,1,1],
    h:'Đổi về m và s: '+d+' cm = '+F(d/100,2)+' m, '+dt+' ms = '+F(dt/1000,3)+' s.',e:'v = '+F(d/100,2)+'/'+F(dt/1000,3)+' = '+F(v,1)+' m/s.'}})},
 MS_OK:[function(s){return K.eq(vv(s),1)},
  function(s){return 1/s.dt<=.02+1e-9},
  function(s){return K.eq(vv(s),2)&&dv(s)<=.05+1e-9}]};
})();
