# Indef

Primeira versão navegável do **Indef**, uma ferramenta que ajuda a organizar informações sobre indeferimentos de benefícios do INSS. O produto tem caráter exclusivamente informativo: não presta assessoria jurídica, não substitui profissionais ou canais oficiais e não garante a concessão de benefícios.

## Tecnologias

- React + TypeScript + Vite
- React Router
- Supabase (autenticação e persistência futura)
- CSS responsivo, com abordagem mobile first

## Executar localmente

Requisitos: Node.js 20+ e npm.

```bash
cp .env.example .env.local
npm install
npm run dev
```

Abra a URL exibida pelo Vite. Para validar sem infraestrutura, escolha **Entrar no modo demonstração**. Esse modo usa somente dados fictícios no navegador e permite percorrer:

`Nova análise → Perguntas → Documentos → Processamento → Resultado`

Comandos adicionais:

```bash
npm run build
npm run lint
npm run preview
```

## Configuração do Supabase

1. Crie um projeto no Supabase.
2. Execute `supabase/schema.sql` no SQL Editor.
3. Preencha `VITE_SUPABASE_URL` e `VITE_SUPABASE_ANON_KEY` em `.env.local`.
4. Configure as URLs de redirecionamento de autenticação para o endereço da aplicação.

Nenhuma chave `service_role` deve ser exposta no frontend. Quando as variáveis públicas não são fornecidas, a aplicação continua disponível no modo demonstração. O schema aplica Row Level Security para que cada usuário acesse apenas os próprios registros.

## Estrutura

```text
src/
  components/     componentes compartilhados
  data/           cenário fictício, isolado da análise real
  lib/            cliente de infraestrutura
  pages/          telas e fluxo navegável
  types/          contratos do domínio e da futura camada de análise
supabase/
  schema.sql      tabelas, índices e políticas RLS
```

O contrato `AnalysisProvider` em `src/types/domain.ts` delimita a futura integração com leitura de documentos/IA. A demonstração é explicitamente marcada e não contém regras previdenciárias ou motor de decisão.

## Rotas para validação visual

- `/` — página inicial
- `/entrar` — autenticação e acesso à demonstração
- `/app` — área do usuário e histórico
- `/analise/nova` — introdução da análise
- `/analise/perguntas` — perguntas guiadas
- `/analise/documentos` — upload visual
- `/analise/processando` — estado de processamento
- `/analise/resultado/demo` — resultado fictício completo

Validar as rotas em viewport mobile (375 px) e desktop (1440 px), incluindo estados vazio, carregamento, erro de arquivo e navegação por teclado.

## Limitações desta entrega

- O modo demonstração salva apenas o progresso essencial em `localStorage`.
- O upload não envia nem interpreta documentos.
- O resultado é um cenário editorial fictício e não representa uma decisão ou regra real do INSS.
- A persistência real dos casos será conectada ao Supabase na etapa de integração do backend/análise.