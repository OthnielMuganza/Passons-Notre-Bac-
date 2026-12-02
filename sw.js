const CACHE_NAME="pnb-shell-v5";
const APP_SHELL=["/","/index.html","/manifest.webmanifest","/assets/blason-officiel.jpg"];
self.addEventListener("install",event=>{
  event.waitUntil(caches.open(CACHE_NAME).then(cache=>cache.addAll(APP_SHELL)).catch(()=>{}).then(()=>self.skipWaiting()));
});
self.addEventListener("activate",event=>{
  event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key!==CACHE_NAME).map(key=>caches.delete(key)))).then(()=>self.clients.claim()));
});
self.addEventListener("fetch",event=>{
  const request=event.request;
  if(request.method!=="GET")return;
  const url=new URL(request.url);
  if(url.origin!==self.location.origin)return;
  if(request.mode==="navigate"){
    event.respondWith(fetch(request).then(response=>{
      if(response.ok){const copy=response.clone();caches.open(CACHE_NAME).then(cache=>cache.put("/",copy));}
      return response;
    }).catch(()=>caches.match("/").then(cached=>cached||caches.match("/index.html"))));
  }
});
self.addEventListener("push",event=>{
  let data={title:"Passons Notre Bac",body:"Tu as une nouvelle notification.",url:"/?open=notifications"};
  try{if(event.data)data={...data,...event.data.json()};}
  catch(_e){if(event.data)data.body=event.data.text();}
  const options={
    body:data.body||"Tu as une nouvelle notification.",
    icon:"/assets/blason-officiel.jpg?v=10",
    badge:"/assets/blason-officiel.jpg?v=10",
    tag:data.notification_id||"pnb-notification",
    renotify:false,
    data:{url:data.url||"/?open=notifications"},
    vibrate:[120,60,120]
  };
  event.waitUntil(self.registration.showNotification(data.title||"Passons Notre Bac",options));
});
self.addEventListener("notificationclick",event=>{
  event.notification.close();
  const target=event.notification.data?.url||"/?open=notifications";
  event.waitUntil(self.clients.matchAll({type:"window",includeUncontrolled:true}).then(list=>{
    for(const client of list){if("focus" in client){client.navigate(target);return client.focus();}}
    return self.clients.openWindow(target);
  }));
});
