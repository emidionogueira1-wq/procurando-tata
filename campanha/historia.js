'use strict';
const Busca = (() => {
  const chapters = [
    {id:'teatro', title:'O Teatro do Fio', clue:'O lenço vermelho', task:'Siga pela calçada ou pelos toldos. No teatro, empurre o novelo até a cortina abrir.', memory:'No avesso do lenço havia uma etiqueta da Casa do Bigode.', file:'percurso.html'},
    {id:'loja', title:'Casa do Bigode', clue:'Um sachê rasgado', task:'Atenda os quatro clientes. A última encomenda veio do depósito do jardim.', memory:'A última sacola trazia um furo do tamanho de um focinho. Os ratos seguiram pelo jardim.', file:'index.html'},
    {id:'ratos', title:'O rastro dos ratos', clue:'Pólen roxo', task:'Recolha os sachês e atravesse os três labirintos e acenda os lampiões do sótão.', memory:'Do outro lado da grade, o pólen roxo desenhava pegadas até a floresta.', file:'index.html'},
    {id:'floresta', title:'O reencontro', clue:'A foto de Tatá', task:'Explore a floresta, encontre os poderes nos baús e passe pelo guardião para chegar até Tatá.', memory:'Quando ouviu os miados, Tatá abriu os braços. Desta vez, os três fizeram juntos o caminho de casa.', file:'index.html'}
  ];
  const params=new URLSearchParams(location.search);
  const current=chapters.find(c=>c.id===params.get('historia'));
  function read(k){try{return localStorage.getItem('tata_diario_v1_'+k)}catch{return null}}
  function write(k,v){try{localStorage.setItem('tata_diario_v1_'+k,v)}catch{}}
  function mark(id){if(current?.id===id)write(id,'1')}
  function cat(){return params.get('gato')==='alceu'||(!params.has('gato')&&read('gato')==='alceu')?'alceu':'anakin'}
  function journal(){location.assign('historia.html?gato='+(read('gato')||cat()))}
  return {chapters,current,read,write,mark,cat,journal};
})();
