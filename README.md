# Desafio Técnico StartDB 2025 | Por André Nunes

![Language](https://img.shields.io/badge/Language-JavaScript-yellow.svg)
![Environment](https://img.shields.io/badge/Environment-Node.js-green.svg)
![Testing](https://img.shields.io/badge/Testing-Jest-blueviolet.svg)

Bem-vindo(a) ao meu projeto de solução para o desafio StartDB 2025! 

Mais do que um repositório de código, esta é a demonstração prática da minha jornada de imersão em um novo ecossistema tecnológico. Encarei este teste como uma oportunidade real de mostrar minha capacidade de aprender rápido, me adaptar e, acima de tudo, entregar uma solução de qualidade, mesmo fora da minha zona de conforto.

---

### Como Rodar o Projeto (e Validar a Solução)

Acredito que um bom código é aquele que qualquer pessoa pode executar e validar. Por isso, simplifiquei ao máximo o processo.

**Você vai precisar de:**
* Node.js (versão 18 ou superior)
* NPM ou Yarn

**Passos:**

1.  **Clone este repositório:**
    ```bash
    git clone [https://github.com/](https://github.com/)[andrelsrn]/[nome-repositorio].git
    ```

2.  **Entre na pasta do projeto:**
    ```bash
    cd [nome-repositorio]
    ```

3.  **Instale as dependências:**
    ```bash
    npm install
    ```

4.  **Execute os testes:**
    Toda a lógica foi validada com uma suíte de testes completa usando Jest. Para ver tudo funcionando, basta rodar:
    ```bash
    npm test
    ```
    **Resultado Esperado:**

    ![Testes passando com sucesso](./assets/resultado-teste.png)
    

---

### Minhas Decisões Técnicas

Durante o desenvolvimento, fiz algumas escolhas pensando na qualidade e clareza do resultado final:

* **Testes Primeiro, Código Depois (TDD):** As regras do desafio eram cheias de detalhes e exceções. Para não me perder, decidi escrever um teste para cada regra antes de implementar a lógica. Isso me deu segurança e clareza a cada passo, garantindo que o resultado final fosse exatamente o esperado.

* **Código Limpo e Organizado:** Separei as responsabilidades em diferentes arquivos. As constantes, a lógica principal e os testes vivem em seus próprios espaços. Acredito que um código fácil de ler é um código fácil de manter, então usei nomes de variáveis e funções que explicam o que fazem, sem a necessidade de muitos comentários.

---

### Desafios que Superei (e o que Aprendi)

Esta não foi uma jornada sem obstáculos, mas cada um deles me ensinou algo valioso:

* **O Principal Desafio: Mergulhar em JavaScript e Node.js**
    Confesso que, no início, o ecossistema JavaScript era um território novo para mim. A curva de aprendizado para entender suas particularidades (como o sistema de módulos e as ferramentas do Jest) foi íngreme. **Como superei?** Com imersão total. Dediquei horas à documentação, a pequenos testes e, principalmente, a colocar a mão na massa. A cada teste que passava, minha confiança aumentava e a linguagem se tornava mais familiar.

* **O Desafio Silencioso: Traduzir Regras em Lógica Confiável**
    É muito fácil ler uma regra de negócio e pensar que a entendeu, mas é nos detalhes que os bugs aparecem. A regra do "Loco" ou a condição de conflito entre adotantes eram exemplos perfeitos disso. **Como superei?** A abordagem de TDD foi minha grande aliada. Ao transformar cada pequena regra em um caso de teste, criei uma rede de segurança que me permitiu construir a lógica complexa de forma incremental e sem medo de quebrar o que já funcionava.

---

### Reflexão Final: Saindo da Zona de Conforto

Mais do que um teste técnico, este desafio foi um teste de resiliência. Ele provou para mim mesmo que consigo não apenas aprender uma nova tecnologia sob pressão, mas também utilizá-la para construir uma solução bem-estruturada e confiável. Essa experiência solidificou minha confiança para enfrentar qualquer novo desafio técnico que surgir.

**Próximos Passos (Se eu fosse continuar o projeto):**
* Migraria a base de código para **TypeScript** para adicionar uma camada extra de segurança.
* "Dockerizaria" a aplicação para facilitar o deploy em qualquer ambiente.
* Transformaria a lógica em uma **API REST** para que pudesse ser usada por um front-end.

---

Agradeço muito à **StartDB** pela oportunidade e por um desafio que me permitiu crescer tanto em tão pouco tempo. Estou à disposição para conversar mais sobre o projeto!

**André Nunes**