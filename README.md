# Sistema de Boletim Escolar CLI (TypeScript + Node.js)

Aplicativo de **linha de comando (CLI)** para registrar notas de alunos em cinco matérias, calcular médias, verificar aprovação e salvar resultados em arquivos **TXT** e **CSV**.  
Ideal para aprendizado de **lógica de programação**, **manipulação de arquivos** e **tratamento de dados** com **TypeScript**.

---

## Recursos

- Entrada de dados: nome, série, faltas e notas (8 notas por matéria)  
- Cálculo das médias por matéria e média final  
- Avaliação de aprovação/reprovação com base em:
  - **Faltas:** limite de 50  
  - **Média mínima:** 7.0  
- Geração de **arquivo TXT individual** por aluno com resumo do boletim  
- Atualização de **arquivo CSV consolidado** com todos os boletins  
- Pergunta automática ao final para cadastro de novos boletins  

---

## Estrutura do projeto

```
boletim-escolar/
├─ boletim.ts         # Código-fonte TypeScript (.ts)
├─ boletim.js         # Código compilado JavaScript (.js)
├─ boletimCSV.csv     # Arquivo CSV com resumo de todos os alunos
├─ boletim[Nome].txt  # Arquivos TXT individuais (gerados dinamicamente)
├─ package.json
└─ tsconfig.json
```

---

## Pré-requisitos

- **Node.js 16+** (recomendado 18 ou 20)  
- **npm**

---

## Instalação

Na raiz do projeto (onde está o `package.json`), rode:

```bash
npm install -D typescript ts-node @types/node readline-sync
```

### Scripts recomendados no `package.json`

```json
{
  "devDependencies": {
    "@types/node": "^24.7.2",
    "@types/readline-sync": "^1.4.8",
    "ts-node": "^10.9.2",
    "typescript": "^5.9.3"
  },
  "dependencies": {
    "readline-sync": "^1.4.10"
  }
}
```

### Exemplo de `tsconfig.json` recomendado

```json
{
  "compilerOptions": {
    "module": "NodeNext",
    "target": "esnext",
    "types": ["node"],
    "moduleResolution": "NodeNext",
    "sourceMap": true,
    "declaration": true,
    "declarationMap": true,
    "noUncheckedIndexedAccess": true,
    "exactOptionalPropertyTypes": true,
    "strict": true,
    "jsx": "react-jsx",
    "isolatedModules": true,
    "noUncheckedSideEffectImports": true,
    "moduleDetection": "force",
    "skipLibCheck": true,
    "esModuleInterop": true
  }
}
```

---

## Como executar

### Modo desenvolvimento (executa direto o TypeScript)
```bash
tsc boletim.ts
```

### Transpilar e rodar o JS compilado
```bash
npx ts-node boletim.ts
```

---

## Uso (menu de console)

1. Informe **nome** e **série** do aluno  
2. Informe a **quantidade de faltas** no ano  
   - Caso tenha mais de **50 faltas**, o aluno é **automaticamente reprovado**
3. Caso contrário, informe **8 notas** para cada matéria:
   - Matemática  
   - Português  
   - Geografia  
   - História  
   - Química  
4. O sistema calcula:
   - Média de cada matéria  
   - Média final  
5. Exibe o resultado:
   - **Aprovação/Reprovação geral e por matéria**
6. Gera um arquivo **TXT individual** com o boletim do aluno  
7. Atualiza o **boletimCSV.csv** com os dados consolidados  
8. Pergunta se deseja adicionar outro boletim  

---

## Autores

- **Ekaterini Kotsis Milani** – RA: 2510337  
- **Isabeli Rosa de Medeiros** – RA: 2503388  
- **Raul dos Santos Machado** – RA: 2521975  

---

*Projeto desenvolvido para fins educacionais, com foco em prática de lógica, TypeScript e manipulação de dados.*
