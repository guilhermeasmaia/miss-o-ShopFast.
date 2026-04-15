ShopFast - Mini SQAP (Software Quality Assurance
Plan)
Contexto
Durante a Black Friday, a plataforma ShopFast sofreu uma falha crítica ao permitir a aplicação de
cupons sem validação de saldo. Isso resultou em envio de produtos sem pagamento confirmado,
violando a Adequação Funcional (ISO 25010) e elevando o Change Failure Rate (DORA).

Política de Quality Gate (IEEE 730)
Regra 1 — Validação de Consistência Financeira
Nenhuma funcionalidade financeira pode ser integrada sem testes cobrindo saldo insuficiente.
Enforcement: CI bloqueia merge se cobertura < 90% ou falha em testes.
Regra 2 — Isolamento de Regras de Negócio
Toda lógica financeira deve estar isolada. Enforcement: análise estática bloqueia dependências
externas indevidas.

Gestão de Risco (Matriz PxI)
Probabilidade: Alta
Impacto: Crítico
Classificação: Risco Extremo
O SQA atua preventivamente com Quality Gates automatizados, reduzindo o Change Failure Rate
ao bloquear falhas ainda no build
