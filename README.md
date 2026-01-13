# 🌤️ App de Clima Pro

Aplicação web simples de previsão do tempo que permite ao usuário buscar informações meteorológicas em tempo real a partir do nome de uma cidade, utilizando a API **Open-Meteo**.

O projeto foi desenvolvido com **HTML, CSS e JavaScript puro**, com foco em consumo de API, tratamento de erros e uso de IA como apoio no desenvolvimento, depuração e testes.

---

## 📌 Visão Geral

O App de Clima Pro realiza os seguintes passos:

1. Recebe o nome de uma cidade digitado pelo usuário  
2. Utiliza a API de **Geocodificação do Open-Meteo** para obter latitude e longitude  
3. Faz uma requisição à API de **Previsão do Tempo do Open-Meteo**  
4. Exibe os dados climáticos de forma amigável na interface  

---

## 🚀 Funcionalidades

- 🔍 Busca de clima por nome da cidade  
- 📍 Conversão automática de cidade para latitude e longitude  
- 🌡️ Exibição da temperatura atual  
- 💨 Exibição da velocidade do vento  
- 📌 Exibição das coordenadas geográficas  
- ⚠️ Tratamento de erros para:
  - Cidade inexistente
  - Entrada vazia
  - Falha na requisição da API  

---

## 🛠️ Tecnologias Utilizadas

- HTML5  
- CSS3  
- JavaScript (ES6+)  
- API Open-Meteo:
  - Geocoding API
  - Weather Forecast API  

---

## 📂 Estrutura de Pastas

```text
assets/
 ├── css/
 │   └── style.css
 └── js/
     ├── api.js
     └── main.js
index.html
README.md

⚙️ Instalação

Este projeto não possui dependências externas.
git clone https://github.com/seu-usuario/seu-repositorio.git

Acesse a pasta do projeto:
cd seu-repositorio

Abra o arquivo index.html no navegador.
▶️ Como Usar

*Abra o app no navegador

*Digite o nome de uma cidade (ex: São Paulo)

*Clique em Buscar clima

*Aguarde o carregamento

*Visualize os dados meteorológicos exibidos na tela

🧪 Tratamento de Erros

O aplicativo trata os seguintes cenários:

❌ Campo de cidade vazio

❌ Cidade não encontrada na API de geocodificação

❌ Falha de conexão ou erro na API

❌ Dados meteorológicos indisponíveis

Mensagens claras são exibidas ao usuário em caso de erro.

🌐 APIs Utilizadas
Open-Meteo – Geocoding API

Usada para converter o nome da cidade em coordenadas geográficas.

https://geocoding-api.open-meteo.com/v1/search

Open-Meteo – Weather Forecast API

Usada para obter os dados meteorológicos com base na latitude e longitude.

https://api.open-meteo.com/v1/forecast

🤖 Uso de Inteligência Artificial

Ferramentas de IA foram utilizadas para:

Auxiliar na depuração de erros de API

Analisar mensagens de erro e sugerir correções

Melhorar a estrutura do código

Gerar ideias de testes e casos extremos

Apoiar a criação da documentação (README)

A IA foi usada como ferramenta de apoio, sempre com validação manual do código e consulta à documentação oficial.

🔮 Melhorias Futuras

🌧️ Exibir descrição do clima (ensolarado, nublado, chuva, etc.)

📆 Previsão para os próximos dias

🕒 Exibir horário local da cidade

📱 Melhorar responsividade para dispositivos móveis

🧪 Implementar testes automatizados

👩‍💻 Autora

Desenvolvido por Gabriela Lima
Curso: Sistemas para Internet

