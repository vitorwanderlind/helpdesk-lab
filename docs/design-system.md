
# HelpDesk Lab — Design System

## 1. Apresentação

O Design System do HelpDesk Lab estabelece padrões visuais,
estruturais e comportamentais para o desenvolvimento da
interface administrativa.

Seu objetivo é garantir consistência visual, acessibilidade,
manutenibilidade e reutilização em futuros projetos.

## 2. Tecnologias

- Angular com componentes standalone.
- TypeScript.
- Angular Material — Material Design 3.
- Angular CDK.
- SCSS.
- CSS Custom Properties.
- Angular Signals.
- Roboto hospedada localmente.
- Material Symbols Outlined hospedados localmente.

A arquitetura não depende de templates administrativos
comerciais.

## 3. Arquitetura frontend

Os diretórios da aplicação possuem responsabilidades específicas:

| Diretório | Responsabilidade |
|---|---|
| core | Serviços e recursos globais |
| layout | Estrutura visual e navegação |
| shared | Componentes e recursos reutilizáveis |
| features | Funcionalidades específicas |
| styles | Design Tokens e estilos globais |

Componentes compartilhados não devem depender diretamente
das regras de negócio das funcionalidades.

## 4. Organização dos estilos

| Arquivo | Responsabilidade |
|---|---|
| theme/_colors.scss | Paleta de cores do tema claro |
| theme/_dark.scss | Sobrescrita dos tokens no tema escuro |
| theme/_spacing.scss | Escala de espaçamentos |
| theme/_borders.scss | Bordas e arredondamentos |
| theme/_layout.scss | Dimensões estruturais |
| theme/_typography.scss | Tipografia e hierarquia visual |
| theme/_material.scss | Integração com Angular Material |
| base/_page.scss | Padrões globais de apresentação |

O arquivo `src/styles.scss` centraliza as importações e
a configuração dos estilos globais.

## 5. Design Tokens

Os tokens globais utilizam o prefixo `--app-`.

Exemplo:

```scss
background-color: var(--app-surface);
color: var(--app-text-primary);
padding: var(--app-space-4);
border-radius: var(--app-radius-md);
```

Os componentes devem utilizar tokens existentes sempre
que possível.

Valores específicos de um componente podem permanecer
locais quando não representam um padrão global.

### 5.1. Cores principais

| Token | Tema claro | Tema escuro |
|---|---|---|
| --app-primary | #2563eb | #60a5fa |
| --app-primary-soft | #dbeafe | #1e3a5f |
| --app-on-primary | #ffffff | #0f172a |
| --app-background | #f5f7fb | #0f172a |
| --app-surface | #ffffff | #1e293b |
| --app-surface-hover | #f1f5f9 | #334155 |
| --app-text-primary | #334155 | #f1f5f9 |
| --app-text-secondary | #64748b | #94a3b8 |
| --app-border | #e2e8f0 | #334155 |
| --app-sidebar-bg | #14243b | #111827 |

### 5.2. Cores semânticas

| Variante | Finalidade |
|---|---|
| primary | Identidade visual e destaque |
| info | Informação |
| success | Sucesso e conclusão |
| warning | Atenção e operações pendentes |
| danger | Erro e situações críticas |
| neutral | Informações neutras |

Os tokens com sufixo `-soft` representam superfícies suaves.

Os tokens com sufixo `-on-soft` representam cores de
texto ou ícones sobre essas superfícies.

### 5.3. Espaçamentos

| Token | Valor |
|---|---|
| --app-space-1 | 4px |
| --app-space-2 | 8px |
| --app-space-3 | 12px |
| --app-space-4 | 16px |
| --app-space-5 | 20px |
| --app-space-6 | 24px |
| --app-space-7 | 32px |
| --app-space-8 | 40px |
| --app-space-9 | 48px |
| --app-space-10 | 64px |

A escala utiliza múltiplos de 4px.

### 5.4. Arredondamentos

| Token | Valor |
|---|---|
| --app-radius-none | 0 |
| --app-radius-xs | 4px |
| --app-radius-sm | 6px |
| --app-radius-md | 8px |
| --app-radius-lg | 12px |
| --app-radius-xl | 16px |
| --app-radius-full | 9999px |

### 5.5. Tipografia

A família tipográfica padrão é Roboto.

| Token | Valor |
|---|---|
| --app-font-size-xs | 11px |
| --app-font-size-sm | 12px |
| --app-font-size-md | 13px |
| --app-font-size-base | 14px |
| --app-font-size-lg | 16px |
| --app-font-size-xl | 20px |
| --app-font-size-2xl | 24px |
| --app-font-size-3xl | 32px |

Pesos disponíveis:

- Light: 300.
- Regular: 400.
- Medium: 500.
- Semibold: 600.
- Bold: 700.

Os títulos de páginas utilizam, por padrão, 24px e
peso 600.

## 6. Layout administrativo

A estrutura visual é composta por:

- App Shell.
- Sidebar.
- Topbar.
- Área principal de conteúdo.
- Rodapé.

O App Shell é responsável pela organização estrutural
e pelo comportamento responsivo.

### 6.1. Responsividade

| Dispositivo | Largura |
|---|---|
| Smartphone | Menor que 768px |
| Tablet | De 768px até menos de 1024px |
| Desktop | A partir de 1024px |

Em desktops, a Sidebar utiliza o modo `side`.

Em telas menores que 1024px, utiliza o modo `over`.

A Topbar adapta a exibição de informações em smartphones.

## 7. Componentes compartilhados

Os componentes estão localizados em:

`src/app/shared/components/`

### 7.1. Page Header

Seletor: `app-page-header`

Responsável pela apresentação padronizada dos cabeçalhos
das páginas.

| Input | Tipo | Obrigatório |
|---|---|---|
| title | string | Sim |
| description | string | Não |

Aceita projeção de conteúdo pelo atributo `page-actions`.

```html
<app-page-header
  title="Chamados"
  description="Gerenciamento dos chamados de suporte."
>
  <button page-actions matButton="filled" type="button">
    Novo chamado
  </button>
</app-page-header>
```

### 7.2. Stat Card

Seletor: `app-stat-card`

Responsável pela apresentação de indicadores quantitativos.

| Input | Tipo | Obrigatório |
|---|---|---|
| title | string | Sim |
| value | number ou string | Sim |
| icon | string | Sim |
| description | string | Não |
| variant | StatCardVariant | Não |

Variantes disponíveis:

- primary (padrão).
- info.
- success.
- warning.
- danger.

```html
<app-stat-card
  title="Total de chamados"
  [value]="48"
  icon="confirmation_number"
  description="Todos os registros"
  variant="primary"
/>
```

### 7.3. Status Badge

Seletor: `app-status-badge`

Responsável pela identificação visual de estados.

| Input | Tipo | Padrão |
|---|---|---|
| label | string | Obrigatório |
| variant | StatusBadgeVariant | neutral |
| showDot | boolean | true |

Variantes disponíveis:

- primary.
- info.
- success.
- warning.
- danger.
- neutral.

```html
<app-status-badge
  label="Resolvido"
  variant="success"
/>
```

O mapeamento de estados específicos deve permanecer
dentro da respectiva funcionalidade.

### 7.4. Loading State

Seletor: `app-loading-state`

Responsável pela apresentação de operações em andamento.

| Input | Tipo | Padrão |
|---|---|---|
| title | string | Carregando... |
| description | string | Vazio |
| size | LoadingStateSize | medium |

Tamanhos disponíveis:

- small: 24px.
- medium: 40px.
- large: 64px.

```html
<app-loading-state
  title="Carregando chamados..."
  description="Aguarde enquanto buscamos os registros."
  size="medium"
/>
```

O componente apresenta o carregamento, mas não controla
a execução da operação.

### 7.5. Empty State

Seletor: `app-empty-state`

Responsável pela apresentação de listas vazias e pesquisas
sem resultados.

| Input | Tipo | Padrão |
|---|---|---|
| title | string | Nenhum registro encontrado |
| description | string | Vazio |
| icon | string | inbox |

Aceita projeção de conteúdo pelo atributo `empty-actions`.

```html
<app-empty-state
  title="Nenhum chamado encontrado"
  description="Não existem registros disponíveis."
>
  <button empty-actions matButton="outlined" type="button">
    Atualizar registros
  </button>
</app-empty-state>
```

## 8. Gerenciamento de temas

A aplicação disponibiliza dois temas:

- Light Mode.
- Dark Mode.

A alternância utiliza o atributo `data-theme` no
elemento HTML.

```html
<html lang="pt-BR" data-theme="dark">
```

O serviço responsável pelo gerenciamento do tema é:

`src/app/core/services/theme.ts`

### 8.1. ThemeService

O ThemeService é disponibilizado no injetor raiz
da aplicação.

Sua interface pública disponibiliza:

- theme(): retorna o tema atual.
- isDark(): indica se o tema escuro está ativo.
- setTheme(): define o tema.
- toggleTheme(): alterna o tema.

### 8.2. Persistência

A preferência é armazenada no localStorage.

Chave:

`helpdesk-lab.theme`

Valores permitidos:

- light.
- dark.

Na ausência de uma preferência válida, o tema claro
é utilizado.

Caso o armazenamento esteja indisponível, a alternância
continua funcionando sem persistência.

### 8.3. Inicialização antecipada

O arquivo index.html possui um script de inicialização
que recupera a preferência antes do bootstrap Angular.

O objetivo é reduzir o clarão visual durante o
carregamento da aplicação.

A chave de armazenamento e as cores iniciais devem
permanecer sincronizadas com o ThemeService e os
Design Tokens.

Os blocos inline deverão ser considerados na futura
configuração de Content Security Policy.

## 9. Integração com Angular Material

O tema Material é configurado utilizando:

- mat.theme().
- mat.theme-overrides().

A integração estabelece uma ligação entre os tokens
do Design System e os tokens do Material Design 3.

Os componentes nativos devem ser priorizados quando
atenderem aos requisitos da aplicação.

Não devem ser realizadas alterações diretamente
nos arquivos do node_modules.

## 10. Padrões de desenvolvimento

- Utilizar componentes standalone.
- Utilizar TypeScript com tipagem explícita quando necessário.
- Priorizar Signal Inputs em novos componentes.
- Utilizar Signals para estados reativos locais.
- Utilizar computed para estados derivados.
- Utilizar Content Projection para ações personalizáveis.
- Centralizar serviços globais no diretório core.
- Manter regras de negócio dentro das funcionalidades.
- Utilizar Design Tokens nos estilos.
- Evitar duplicação de estruturas e estilos.
- Preservar a responsividade.
- Validar alterações nos dois temas.
- Avaliar licenças antes de adicionar novas dependências.

## 11. Acessibilidade

O projeto utiliza WCAG 2.2 nível AA como referência.

Práticas adotadas:

- Contraste adequado para textos.
- Informações que não dependem somente de cores.
- Navegação por teclado.
- Indicadores visíveis de foco.
- Atributos ARIA quando necessários.
- Ícones decorativos ocultados de tecnologias assistivas.
- Feedback visual durante operações assíncronas.
- Identificação visual de estados vazios.

A validação realizada até o momento é parcial e não
representa certificação de conformidade integral.

## 12. Licenciamento

O projeto prioriza dependências gratuitas e de código
aberto, respeitando suas respectivas licenças.

As licenças das fontes hospedadas localmente estão
disponíveis em:

- frontend/public/licenses/roboto/LICENSE.txt
- frontend/public/licenses/material-symbols/LICENSE.txt

As informações de licenciamento geradas durante o build
devem ser preservadas na distribuição da aplicação.

## 13. Situação atual

Implementações concluídas e validadas manualmente:

- Estrutura administrativa responsiva.
- Design Tokens.
- Integração com Angular Material.
- Page Header.
- Stat Card.
- Status Badge.
- Loading State.
- Empty State.
- Temas claro e escuro.
- Persistência da preferência visual.

Pendências:

- Revisão final da arquitetura.
- Build de produção.
- Testes automatizados.
- Versionamento das alterações.
- Integração com a API REST.
- Substituição dos dados demonstrativos por dados reais.

## 14. Evolução do Design System

Novos componentes deverão respeitar os padrões existentes.

Sempre que uma decisão visual ou arquitetural for
modificada, esta documentação deverá ser revisada.

O Design System servirá como referência para a evolução
do HelpDesk Lab e para a criação de um futuro Angular
Starter reutilizável.
