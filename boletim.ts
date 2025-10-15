/*
Ekaterini Kotsis Milani - RA: 2510337
Isabeli Rosa de Medeiros - RA: 2503388
Raul dos Santos Machado - RA: 2521975
*/

import * as readlineSync from 'readline-sync';
import * as fs from "fs";
import * as path from "path";

// definindo a variavel que vai comandar o loop
let opcao = 0;
do{
    //pegar nome e serie
    const nome: string = readlineSync.question("Nome: ");
    const serie = readlineSync.question("Serie: ");

    // pegar as faltas
    const faltas: number = Number(readlineSync.question("Quantidade de faltas no ano: "));
    console.log("");

    //qtd maxima de aulas por ano
    const qtdAulas: number = 200;

    let somaMat: number = 0;
    let somaPt: number = 0;
    let somaGeo: number = 0;
    let somaHist: number = 0;
    let somaQui: number = 0;

    // se as faltas forem maior ou igual a 50
    if(faltas >= 50){
        console.log("Reprovado!");
    }  
        //caso forem menor
        else{

        /*
        cada materia vai criar um loop que irá pedir 8 notas
        cada volta no loop adiciona +1 no incrementador
        quando o i chegar em 8 ele para

        dentro do laço vai fazer a soma de cada nota da materia 
        e no final irá fazer a média da matéria
        */
        //mat
        console.log("Matematica");
        for(let i = 1; i <= 8; i++){
            let notaMat = Number(readlineSync.question(`Digite a n${i}: `));
            somaMat = somaMat + notaMat;
        }
        const mediaMat: number = somaMat / 8;
        console.log("");

        //pt
        console.log("Portugues");
        for(let i = 1; i <= 8; i++){
            let notaPt = Number(readlineSync.question(`Digite a n${i}: `));
            somaPt = somaPt + notaPt;
        }
        const mediaPt: number = somaPt / 8;
        console.log("");

        //geo
        console.log("Geografia");
        for(let i = 1; i <= 8; i++){
            let notaGeo = Number(readlineSync.question(`Digite a n${i}: `));
            somaGeo = somaGeo + notaGeo;
        }
        const mediaGeo: number = somaGeo / 8;
        console.log("");

        //hit
        console.log("Historia");
        for(let i = 1; i <= 8; i++){
            let notaHist = Number(readlineSync.question(`Digite a n${i}: `));
            somaHist = somaHist + notaHist;
        }
        const mediaHist: number = somaHist / 8;
        console.log("");

        //Qui
        console.log("Quimica");
        for(let i = 1; i <= 8; i++){
            let notaQui = Number(readlineSync.question(`Digite a n${i}: `));
            somaQui = somaQui + notaQui;
        }
        const mediaQui: number = somaQui / 8;
        console.log("");


        // fazendo a media final 
        console.log("Calculando a media final....");
        console.log("");
        const mediaTotal: number = (mediaMat + mediaPt + mediaGeo + mediaHist + mediaQui) / 5;

        //definindo a var de situacao 
        let situacao: string = "";

        /*se a media final for maior ou igual que 7 será aprovado
         caso não, será reprovado
        no fim a situção irá armazenar se foi reprovado ou aprovado
         */
        if(mediaTotal >= 7.0){
            console.log("APROVADO!");
            situacao = "APROVADO";
            console.log(`Nota final = ${mediaTotal.toFixed(2)}`);
        } else{
            console.log("REPROVADO!");
            situacao = "REPROVADO";
            console.log(`Nota final = ${mediaTotal.toFixed(2)}`);
        }

        console.log("");

        // mostra as medias finais de cada matéria
        if(mediaMat >= 7.0){
            console.log("Aprovado em Matemática!");
            console.log(`Media: ${mediaMat.toFixed(2)}`);
        } else {
            console.log("Reprovado em Matemática!");
            console.log(`Media: ${mediaMat.toFixed(2)}`);
        }
        console.log("");

        if(mediaPt >= 7.0){
            console.log("Aprovado em Portugues!");
            console.log(`Media: ${mediaPt.toFixed(2)}`);
        } else {
            console.log("Reprovado em Portugues!");
            console.log(`Media: ${mediaPt.toFixed(2)}`);
        }
        console.log("");

        if(mediaGeo >= 7.0){
            console.log("Aprovado em Geografia!");
            console.log(`Media: ${mediaGeo.toFixed(2)}`);
        } else {
            console.log("Reprovado em Geografia!");
            console.log(`Media: ${mediaGeo.toFixed(2)}`);
        }
        console.log("");

        if(mediaHist >= 7.0){
            console.log("Aprovado em Historia!");
            console.log(`Media: ${mediaHist.toFixed(2)}`);
        } else {
            console.log("Reprovado em Historia!");
            console.log(`Media: ${mediaHist.toFixed(2)}`);
        }
        console.log("");

        if(mediaQui >= 7.0){
            console.log("Aprovado em Quimica!");
            console.log(`Media: ${mediaQui.toFixed(2)}`);
        } else {
            console.log("Reprovado em Quimica!");
            console.log(`Media: ${mediaQui.toFixed(2)}`);
        }

        //salvando txt
        //cada boletim será salvo com o nome do aluno
        const filePath = path.join(__dirname, `boletim${nome}.txt`);

    const texto =  `
Nome: ${nome}
Serie: ${serie}

Matematica: ${mediaMat.toFixed(2)} 
Portugues: ${mediaPt.toFixed(2)}
Geografia: ${mediaGeo.toFixed(2)}
Historia: ${mediaHist.toFixed(2)}
Quimica: ${mediaQui.toFixed(2)}

Media Final: ${mediaTotal}
Situação: ${situacao}    
`
        fs.writeFileSync(filePath, texto ,"utf-8");

        // salvando em csv 
        const csvPath = path.join(__dirname, "boletimCSV.csv");

        const header = "Nome;Serie;Matematica;Portugues;Geografia;Historia;Quimica;Media Final;Situação\n";

        const linhas = [
            `${nome};${serie};${mediaMat.toFixed(2)};${mediaPt.toFixed(2)};${mediaGeo.toFixed(2)};${mediaHist.toFixed(2)};${mediaQui.toFixed(2)};${mediaTotal.toFixed(2)};${situacao}`].join("\n");

        const conteudo = header + linhas;
        
        //cada boletim sera salvo no mesmo csv
        fs.appendFileSync(csvPath, conteudo ,"utf-8");

        }

        //pergunta para ver se quer continuar no looping
        opcao = Number(readlineSync.question("Quer adicionar mais um boletim? (1 - Sim | 2 - Nao )"));

} while(opcao == 1) // se a opcao for igual a 1 continua no loop
                    // se for diferente encerra o loop

