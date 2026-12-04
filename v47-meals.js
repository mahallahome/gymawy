/* v47-meals.js — more Egyptian meals for the plan builder. Values per 100 g (cooked/ready). */
(function(){
  'use strict';
  if(typeof F==='undefined'||typeof S==='undefined'||typeof add!=='function')return;
  var A=[
    // [key,name,cal,protein,carb,fat,unit,unitGrams]
    ['rice_chk','فراخ بالأرز (صينية)',185,13,19,6],
    ['chk_bamia','فراخ بالبامية',120,12,6,5],
    ['fatta_lite','فتة لحمة خفيفة',210,11,26,7],
    ['kofta_oven','كفتة في الفرن',190,17,3,12],
    ['tagen_veg','طاجن خضار باللحمة',115,9,8,5],
    ['shakshouka','شكشوكة بيض بالطماطم',110,8,5,7],
    ['egg_fried','بيض عيون (بزيت قليل)',196,13.6,1,15,'بيضة',46],
    ['foul_egg','فول بالبيض',150,10,14,6],
    ['falafel_bk','طعمية مخبوزة',190,9,22,7],
    ['cheese_feta','جبنة فيتا',264,14,4,21],
    ['labneh','لبنة',150,8,5,11],
    ['mashed_sw','بطاطا مهروسة',90,2,21,0.2],
    ['turkey_pastrami','بسطرمة ديك رومي',110,18,2,3],
    ['sayadeya','سمك صيادية (أرز بالسمك)',170,14,19,4],
    ['grilled_calamari','كاليماري مشوي',110,17,3,3],
    ['liver_alex','كبدة اسكندراني خفيفة',170,22,4,7],
    ['bean_stew','فاصوليا بيضا بالصلصة',110,6,18,1.5],
    ['chickpea_boiled','حمص مسلوق',165,9,27,2.6],
    ['koshari_lite','كشري خفيف (أرز وعدس)',150,6,28,2],
    ['mahshi_wara','محشي ورق عنب',150,3,22,6],
    ['baba_lite','بابا غنوج',105,2,8,8],
    ['tuna_salad','سلطة تونة بالخضار',95,13,3,3],
    ['chicken_wrap','ساندويتش فراخ بلدي',190,14,22,5],
    ['fruit_salad','فروت سلاد',55,0.7,14,0.2],
    ['watermelon','بطيخ',30,0.6,8,0.2],
    ['dates_milk','لبن بالتمر',95,4,15,2],
    ['cottage_cuc','قريش بالخيار',70,8,4,2],
    ['rice_milk','أرز باللبن (خفيف)',120,3.5,22,2],
    ['nuts_mix','مكسرات مشكلة',607,18,21,50]
  ];
  A.forEach(function(a){ if(!F[a[0]]) add(a[0],a[1],a[2],a[3],a[4],a[5],a[6],a[7]); });
  function push(m,type,keys){ keys.forEach(function(k){ if(F[k]&&S[m][type].indexOf(k)<0) S[m][type].push(k); }); }
  push('b','P',['shakshouka','egg_fried','cheese_feta','labneh','turkey_pastrami','cottage_cuc']);
  push('b','C',['foul_egg','falafel_bk','mashed_sw']);
  push('l','P',['rice_chk','chk_bamia','fatta_lite','kofta_oven','tagen_veg','sayadeya','grilled_calamari','liver_alex']);
  push('l','C',['koshari_lite','bean_stew','chickpea_boiled','mahshi_wara','mashed_sw']);
  push('d','P',['tuna_salad','turkey_pastrami','shakshouka','grilled_calamari','cottage_cuc','chicken_wrap']);
  push('d','C',['bean_stew','chickpea_boiled','mashed_sw','baba_lite']);
  push('s','P',['cottage_cuc','labneh','dates_milk']);
  push('s','C',['fruit_salad','watermelon','rice_milk','nuts_mix']);
})();
