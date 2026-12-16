window.baseGuia=conectarEnsayo('guia','guia-db:',values=>{
 if(values.lista){SEEN=values.lista;draw()}
 if(values.plan)window.dispatchEvent(new Event('planRecibido'));
});
baseGuia.sync(true);
