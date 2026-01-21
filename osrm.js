let routeLine=null;

function drawOSRMRoute(from,to){
  if(routeLine) map.removeLayer(routeLine);

  const url=
  `https://router.project-osrm.org/route/v1/driving/${from[1]},${from[0]};${to[1]},${to[0]}?overview=full&geometries=geojson&steps=true`;

  fetch(url).then(r=>r.json()).then(d=>{
    const geo=d.routes[0].geometry;
    routeLine=L.geoJSON(geo,{style:{color:'#1976d2',weight:6}}).addTo(map);

    const steps=d.routes[0].legs[0].steps;
    if(steps.length){
      showNavigation(steps[0].maneuver);
    }
  });
}

function showNavigation(m){
  const box=document.getElementById('navBox');
  let text='';

  if(m.type==='turn'){
    text=m.modifier==='left'?'⬅️ Rẽ trái':'➡️ Rẽ phải';
  }else if(m.type==='roundabout'){
    text='🔄 Vào vòng xoay';
  }else if(m.type==='arrive'){
    text='🎯 Sắp đến nơi';
  }else{
    text='⬆️ Đi thẳng';
  }

  box.innerText=text;
  box.style.display='block';
}
