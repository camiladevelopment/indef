# Indef

Primeira versão navegável do **Indef**, uma aplicação informativa que ajuda pessoas a organizar e compreender um indeferimento de benefício do INSS.

> O Indef não presta assessoria jurídica, não substitui profissionais especializados ou os canais oficiais do INSS e não garante a concessão de benefícios.

## Funcionalidades

- página inicial responsiva;
- autenticação preparada para Supabase e acesso de demonstração;
- fluxo guiado de nova análise;
- etapa de documentos (interface demonstrativa, sem upload remoto);
- processamento e resultado simulados, sempre identificados como demonstração;
- área do usuário com histórico, loading, empty state e tratamento de erros;
- schema inicial para usuários, análises, respostas e documentos;
- separação entre o caso de demonstração e a futura camada de análise.

## Tecnologias

- React 18 + TypeScript
- Vite
- React Router
- Supabase (cliente e schema preparados para integração)

## Executando localmente

Requisitos: Node.js 20+ e npm.

```bash
npm install
cp .env.example .env.local
npm run dev
```

Acesse a URL exibida pelo Vite. O fluxo completo funciona sem credenciais externas através do botão **Acessar demonstração**.

### Variáveis de ambiente

```env
VITE_SUPABASE_URL=
VITE_SUPABASE_ANON_KEY=
```

Quando as variáveis não estão preenchidas, a aplicação permanece em modo de demonstração. Nunca exponha a `service_role` no frontend.

## Banco de dados

O arquivo [`supabase/schema.sql`](supabase/schema.sql) contém as tabelas, índices, gatilhos e políticas de Row Level Security iniciais. Aplique-o pelo SQL Editor do seu projeto Supabase. O schema contempla:

- `profiles`: dados públicos associados ao usuário autenticado;
- `analyses`: casos e status do processamento;
- `answers`: respostas do fluxo guiado;
- `documents`: metadados de documentos (os arquivos devem usar Storage privado).

## Scripts

```bash
npm run dev       # servidor de desenvolvimento
npm run build     # valida tipos e gera o build
npm run lint      # ESLint
npm run preview   # visualiza o build
```

## Modo de demonstração

Os dados em `src/data/demoCase.ts` são fictícios e existem apenas para validar a experiência. Eles **não representam regras previdenciárias nem um mecanismo de decisão do INSS**. A interface marca esse conteúdo como “Simulação”.

Para testar de ponta a ponta:

1. na página inicial, selecione **Testar caso demonstrativo**;
2. avance pelas perguntas;
3. veja a etapa visual de documentos;
4. inicie a análise simulada;
5. consulte o resultado e o histórico.

## Integrações futuras

Os contratos em `src/services/analysis.ts` isolam a interface da análise. A implementação demonstrativa pode ser substituída por uma API/função assíncrona que faça extração de documentos e análise por IA, sem alterar as telas do fluxo. Para produção, implemente também upload em bucket privado, validação de arquivos no servidor, auditoria, consentimento e políticas de retenção/LGPD.
