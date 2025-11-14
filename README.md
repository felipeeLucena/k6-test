# 🏋️ Testes de Performance com k6 – Typicode Demo API

Projeto focado em **testes de carga e performance** utilizando o **k6**, sobre a API pública:

`https://my-json-server.typicode.com/typicode/demo`

O objetivo é demonstrar habilidades de **QA** em:

- Testes de carga (load test)
- Testes de estresse (stress test)
- Smoke test de API
- Uso de thresholds (SLA)
- Execução automatizada via **GitHub Actions**
- Geração de relatórios para download (artifacts)

---

## 📁 Estrutura do Projeto

```
k6-typicode-api-performance/
│
├── src/
│   └── config.js
│
├── tests/
│   ├── smoke-test.js
│   ├── load-test.js
│   └── stress-test.js
│
├── .github/
│   └── workflows/
│       └── k6.yml
│
└── README.md
```

---

## 🧪 Testes Implementados

### 🔹 `smoke-test.js`
Valida se a API está **viva** e respondendo corretamente.

### 🔹 `load-test.js`
Simula **carga moderada** para avaliar estabilidade.

### 🔹 `stress-test.js`
Força a API para descobrir seu limite de resistência.

---

## ⚙️ Como Rodar Localmente

### 1️⃣ Instalar k6

**macOS:**
```bash
brew install k6
```

**Windows (Chocolatey):**
```bash
choco install k6
```

---

### 2️⃣ Executar os testes

#### ▶ Smoke test
```bash
k6 run tests/smoke-test.js
```

#### 📈 Load test
```bash
k6 run tests/load-test.js
```

#### 💥 Stress test
```bash
k6 run tests/stress-test.js
```

---

## 🤖 CI/CD — GitHub Actions

Workflow configurado em:

```
.github/workflows/k6.yml
```

Ele:
- Executa smoke, load e stress
- Gera relatórios JSON
- Disponibiliza artifacts para download

---

## 📥 Relatórios

Após a execução do workflow, acesse:

**Actions → Run k6 Performance Tests → Artifacts → k6-reports**

Você encontrará:

- `smoke-result.json`
- `load-result.json`
- `stress-result.json`

---

## 👨‍💻 Autor

**Felipe Lucena**  
QA – Testes Manuais, Automação & Performance  
🔗 https://br.linkedin.com/in/felipeeLucena
