Prueba Técnica de Canopia Fullstack

Pasos para instalar librerías en el proyecto:
- Revisar última versión de node (node --version)
- Revisar Angular CLi v19 (ng version)
- En apartado de backend instalar librerías necesarias de npm (typeorm para decoradores de entidades, class-validator, bcrypt, jsonwebtoken, los comandos aparecen dentro de cada archivo)
- Importar librerías de express.js
- En caso de no aparecer, en tsconfig.json del apartado de back agregar lo siguiente:
  "compilerOptions": {
    "types": ["node"],
    "experimentalDecorators": true
  }


Para BDD:
- localhost:5433
- username: postgresql
- password: admin
- nombre: BDPruebaTecnica
- Detalles dentro del archivo data-source.ts de conexión a la bdd
  
