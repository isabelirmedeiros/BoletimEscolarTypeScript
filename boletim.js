"use strict";
/*
Ekaterini Kotsis Milani - RA: 2510337
Isabeli Rosa de Medeiros - RA: 2503388
Raul dos Santos Machado - RA: 2521975
*/
Object.defineProperty(exports, "__esModule", { value: true });
var readlineSync = require("readline-sync");
var fs = require("fs");
var path = require("path");
// definindo a variavel que vai comandar o loop
var opcao = 0;
do {
    //pegar nome e serie
    var nome = readlineSync.question("Nome: ");
    var serie = readlineSync.question("Serie: ");
    // pegar as faltas
    var faltas = Number(readlineSync.question("Quantidade de faltas no ano: "));
    console.log("");
    //qtd maxima de aulas por ano
    var qtdAulas = 200;
    var somaMat = 0;
    var somaPt = 0;
    var somaGeo = 0;
    var somaHist = 0;
    var somaQui = 0;
    // se as faltas forem maior ou igual a 50
    if (faltas >= 50) {
        console.log("Reprovado!");
    }
    //caso forem menor
    else {
        /*
        cada materia vai criar um loop que irá pedir 8 notas
        cada volta no loop adiciona +1 no incrementador
        quando o i chegar em 8 ele para

        dentro do laço vai fazer a soma de cada nota da materia
        e no final irá fazer a média da matéria
        */
        //mat
        console.log("Matematica");
        for (var i = 1; i <= 8; i++) {
            var notaMat = Number(readlineSync.question("Digite a n".concat(i, ": ")));
            somaMat = somaMat + notaMat;
        }
        var mediaMat = somaMat / 8;
        console.log("");
        //pt
        console.log("Portugues");
        for (var i = 1; i <= 8; i++) {
            var notaPt = Number(readlineSync.question("Digite a n".concat(i, ": ")));
            somaPt = somaPt + notaPt;
        }
        var mediaPt = somaPt / 8;
        console.log("");
        //geo
        console.log("Geografia");
        for (var i = 1; i <= 8; i++) {
            var notaGeo = Number(readlineSync.question("Digite a n".concat(i, ": ")));
            somaGeo = somaGeo + notaGeo;
        }
        var mediaGeo = somaGeo / 8;
        console.log("");
        //hit
        console.log("Historia");
        for (var i = 1; i <= 8; i++) {
            var notaHist = Number(readlineSync.question("Digite a n".concat(i, ": ")));
            somaHist = somaHist + notaHist;
        }
        var mediaHist = somaHist / 8;
        console.log("");
        //Qui
        console.log("Quimica");
        for (var i = 1; i <= 8; i++) {
            var notaQui = Number(readlineSync.question("Digite a n".concat(i, ": ")));
            somaQui = somaQui + notaQui;
        }
        var mediaQui = somaQui / 8;
        console.log("");
        // fazendo a media final 
        console.log("Calculando a media final....");
        console.log("");
        var mediaTotal = (mediaMat + mediaPt + mediaGeo + mediaHist + mediaQui) / 5;
        //definindo a var de situacao 
        var situacao = "";
        /*se a media final for maior ou igual que 7 será aprovado
         caso não, será reprovado
        no fim a situção irá armazenar se foi reprovado ou aprovado
         */
        if (mediaTotal >= 7.0) {
            console.log("APROVADO!");
            situacao = "APROVADO";
            console.log("Nota final = ".concat(mediaTotal.toFixed(2)));
        }
        else {
            console.log("REPROVADO!");
            situacao = "REPROVADO";
            console.log("Nota final = ".concat(mediaTotal.toFixed(2)));
        }
        console.log("");
        // mostra as medias finais de cada matéria
        if (mediaMat >= 7.0) {
            console.log("Aprovado em Matemática!");
            console.log("Media: ".concat(mediaMat.toFixed(2)));
        }
        else {
            console.log("Reprovado em Matemática!");
            console.log("Media: ".concat(mediaMat.toFixed(2)));
        }
        console.log("");
        if (mediaPt >= 7.0) {
            console.log("Aprovado em Portugues!");
            console.log("Media: ".concat(mediaPt.toFixed(2)));
        }
        else {
            console.log("Reprovado em Portugues!");
            console.log("Media: ".concat(mediaPt.toFixed(2)));
        }
        console.log("");
        if (mediaGeo >= 7.0) {
            console.log("Aprovado em Geografia!");
            console.log("Media: ".concat(mediaGeo.toFixed(2)));
        }
        else {
            console.log("Reprovado em Geografia!");
            console.log("Media: ".concat(mediaGeo.toFixed(2)));
        }
        console.log("");
        if (mediaHist >= 7.0) {
            console.log("Aprovado em Historia!");
            console.log("Media: ".concat(mediaHist.toFixed(2)));
        }
        else {
            console.log("Reprovado em Historia!");
            console.log("Media: ".concat(mediaHist.toFixed(2)));
        }
        console.log("");
        if (mediaQui >= 7.0) {
            console.log("Aprovado em Quimica!");
            console.log("Media: ".concat(mediaQui.toFixed(2)));
        }
        else {
            console.log("Reprovado em Quimica!");
            console.log("Media: ".concat(mediaQui.toFixed(2)));
        }
        //salvando txt
        //cada boletim será salvo com o nome do aluno
        var filePath = path.join(__dirname, "boletim".concat(nome, ".txt"));
        var texto = "\nNome: ".concat(nome, "\nSerie: ").concat(serie, "\n\nMatematica: ").concat(mediaMat.toFixed(2), " \nPortugues: ").concat(mediaPt.toFixed(2), "\nGeografia: ").concat(mediaGeo.toFixed(2), "\nHistoria: ").concat(mediaHist.toFixed(2), "\nQuimica: ").concat(mediaQui.toFixed(2), "\n\nMedia Final: ").concat(mediaTotal, "\nSitua\u00E7\u00E3o: ").concat(situacao, "    \n");
        fs.writeFileSync(filePath, texto, "utf-8");
        // salvando em csv 
        var csvPath = path.join(__dirname, "boletimCSV.csv");
        var header = "Nome;Serie;Matematica;Portugues;Geografia;Historia;Quimica;Media Final;Situação\n";
        var linhas = [
            "".concat(nome, ";").concat(serie, ";").concat(mediaMat.toFixed(2), ";").concat(mediaPt.toFixed(2), ";").concat(mediaGeo.toFixed(2), ";").concat(mediaHist.toFixed(2), ";").concat(mediaQui.toFixed(2), ";").concat(mediaTotal.toFixed(2), ";").concat(situacao)
        ].join("\n");
        var conteudo = header + linhas;
        //cada boletim sera salvo no mesmo csv
        fs.appendFileSync(csvPath, conteudo, "utf-8");
    }
    //pergunta para ver se quer continuar no looping
    opcao = Number(readlineSync.question("Quer adicionar mais um boletim? (1 - Sim | 2 - Nao )"));
} while (opcao == 1); // se a opcao for igual a 1 continua no loop
// se for diferente encerra o loop
