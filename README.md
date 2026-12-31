## Testing 

Este proyecto usa Typescript 7 por lo tanto trae algunos cambios que se explican en la documentacion: https://kulshekhar.github.io/ts-jest/docs/next/guides/typescript-7

Para configurar jest con typescript 7 ejecuta:


```bash
npm install --save-dev '@typescript/native@npm:typescript@^7.0.2' 'typescript@npm:@typescript/typescript6@^6.0.2'
```

Luego los comandos:

```
npm install -D jest @types/jest ts-jest supertest
```

Para crear el archivo jest.config.ts ejecuta

```bash
npx ts-jest config:init
```

No olvides configurar tambien el ```tsconfig.json```
