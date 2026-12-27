#!/usr/bin/env node
import {readFileSync} from 'node:fs';
import {resolver,prepararContexto} from './roteador.mjs';
const ler=caminho=>JSON.parse(readFileSync(new URL(caminho,import.meta.url),'utf8'));
const args=process.argv.slice(2);
const formatos=args.filter(a=>a.startsWith('--'));
if(!args.length||formatos.includes('--help')||formatos.includes('--ajuda')){
  console.log('Uso: node idle/buscar.mjs "quero um idle de restaurante" [--contexto | --json | --ficha]\nTambém aceita o ID 45 ou o código H. Não grava arquivos.');
}else if(formatos.length>1||formatos.some(a=>!['--contexto','--json','--ficha'].includes(a))){
  console.error('Use um formato por vez. Consulte --ajuda.');process.exitCode=2;
}else{
  const pedido=args.filter(a=>!a.startsWith('--')).join(' ');
  const indice=ler('INDICE-TEMAS.json');
  const fichas=indice.temas;
  const res=resolver(pedido,fichas);
  const lista=res.opcoes.map(id=>fichas.find(x=>x.id===id));
  if (formatos[0]==='--json')console.log(JSON.stringify({...res,opcoesDetalhadas:lista},null,2));
  else if(formatos[0]==='--contexto'){
    const sementes=ler('catalogo/temas.json');
    const todas=[...ler('dados/operacoes.json').map(f=>({...sementes.find(x=>x.id===f.id),...f})),ler('dados/hospital.json')];
    console.log(prepararContexto(res,todas,ler('dados/modelos.json')));
  }else if(formatos[0]==='--ficha'&&res.tipo==='tema'){
    console.log(readFileSync(new URL('../'+res.caminho,import.meta.url),'utf8'));
  }else{
    console.log(res.tipo.toUpperCase()+' · '+res.motivo);
    for (const f of lista) console.log(f.id+' · '+f.tema+' · '+f.nome+' → '+f.arquivo);
    console.log('Leia em seguida '+res.arquivos.join(' → '));
    if(formatos[0]==='--ficha')console.log('Para uma ficha única, escolha o tema por ID. Para variantes, use --contexto.');
  }
}
