<p align="center">
  <img src="assets/falcon-icon.svg" alt="Símbolo do Falcão" width="100">
</p>

<h1 align="center">Falcon Themes</h1>

<p align="center">
  <img src="assets/falcon-logo.png" alt="Identidade visual Falcon" width="420">
</p>

Dois temas para Visual Studio Code com uma identidade visual inspirada no falcão. A interface, o editor, o terminal e a sintaxe recebem uma paleta própria.

## Temas

### Falcon Dark

Azul-marinho com detalhes ciano, dourados e tons quentes.

![Referência visual do Falcon Dark](assets/Dark-theme-falcon.jpeg)

### Falcon Light

Superfícies creme com azuis, âmbar e verde-escuro para campos e parâmetros.

![Referência visual do Falcon Light](assets/Light-theme-falcon.jpeg)

As imagens apresentam as referências visuais dos temas. A renderização pode variar conforme a linguagem e as extensões instaladas.

## Instalação pelo GitHub

1. Abra a seção **Releases** deste repositório.
2. Baixe o arquivo `.vsix` da versão desejada.
3. No VS Code, abra **Extensions → ⋯ → Install from VSIX** e selecione o arquivo.
4. Abra **Preferences: Color Theme** pela paleta de comandos e selecione Falcon Dark ou Falcon Light.

Também é possível instalar pelo terminal, usando o nome do arquivo baixado.

```sh
code --install-extension falcon-themes-0.1.0.vsix
```

## Desenvolvimento

Com Node.js 20 ou superior, execute

```sh
npm ci
npm test
npm run package
```

O pacote VSIX será gerado na raiz do projeto. Para testar com F5, abra a pasta no VS Code e inicie o Extension Development Host.

As paletas e regras de sintaxe estão em `scripts/build.mjs`. Execute `npm run build` para regenerar os temas em `themes/` e `npm test` para verificar registros, cores e contraste.

## Licença

MIT. Consulte [LICENSE](LICENSE).
