# Auditoria de privacidade de ativos visuais

Data da auditoria: 17/08/2026  
Escopo: todos os ativos visuais servidos por `public`, referências em `src` e cópias geradas em `dist`.  
Resultado geral: **APROVADO**

## Resumo do inventário

- 21 ativos visuais únicos em `public`.
- 21 cópias equivalentes verificadas em `dist` após o build.
- 42 instâncias de arquivo inspecionadas no total, sem divergência de hash entre origem pública e build.
- 0 ativos visuais em `src`.
- 0 versões antigas de dashboards ou capa social em `public` e `dist`.
- 0 campos EXIF e 0 metadados textuais, autorais, de software ou caminho local.
- Os únicos nomes de empresas permitidos permanecem nos 12 logotipos e textos alternativos da seção “Confiança”.

## Métodos utilizados

1. Inventário recursivo por extensão em `public`, `src` e `dist`.
2. Inspeção visual de cada raster em resolução original.
3. Inspeção dos cinco dashboards e da capa social por quatro recortes sobrepostos ampliados a 200%.
4. Conferência específica de cabeçalhos, filtros, tabelas, gráficos, rankings, legendas, rodapés e regiões previamente desfocadas.
5. Leitura estrutural do SVG do favicon.
6. Inspeção de metadados e EXIF com Pillow 12.3.0.
7. Pesquisa textual do projeto por nomes, e-mails, telefones, CNPJ/CPF e referências antigas de arquivos.
8. Comparação SHA-256 entre cada ativo de `public` e sua cópia em `dist`.
9. Teste HTTP dos 21 caminhos autorizados e dos sete caminhos aposentados.

OCR automatizado não estava disponível no ambiente local. Nenhum arquivo deixou de ser inspecionado: a conferência foi concluída por visualização integral e recortes a 200%, complementada pela inspeção de metadados e do código.

## Dashboards e capa social

| Ativo inspecionado | Resolução | Método | Sanitização | Caminho final seguro | Metadados | Status |
|---|---:|---|---|---|---|---|
| Dashboard Vendas | 1900 × 674 | Original + 4 recortes a 200% | Regravação lossless, remoção de metadados e novo nome público | `public/assets/dashboards/sales-overview-sanitized.webp` | Removidos | **APROVADO** |
| Dashboard CRM | 1889 × 700 | Original + 4 recortes a 200% | Substituição opaca integral da área de vendedores por rótulos fictícios e barras neutras; remoção dos pixels anteriores; regravação lossless e novo nome | `public/assets/dashboards/crm-overview-sanitized.webp` | Removidos | **APROVADO** |
| Dashboard Capacidade | 1902 × 613 | Original + 4 recortes a 200% | Substituição opaca de identificadores operacionais por conteúdo demonstrativo; regravação lossless e novo nome | `public/assets/dashboards/capacity-overview-sanitized.webp` | Removidos | **APROVADO** |
| Dashboard DRE | 1892 × 809 | Original + 4 recortes a 200% | Regravação lossless, remoção de metadados e novo nome público | `public/assets/dashboards/dre-overview-sanitized.webp` | Removidos | **APROVADO** |
| Dashboard Workflow | 1899 × 575 | Original + 4 recortes a 200% | Regravação lossless, remoção de metadados e novo nome público | `public/assets/dashboards/workflow-overview-sanitized.webp` | Removidos | **APROVADO** |
| Capa social | 1200 × 630 | Original + 4 recortes a 200% | Conferência da captura incorporada, regravação lossless, remoção de metadados e novo nome | `public/eligo-social-cover-sanitized.webp` | Removidos | **APROVADO** |

## Marca, favicon e logotipos autorizados

| Ativo inspecionado | Resolução | Método | Sanitização | Caminho final seguro | Metadados | Status |
|---|---:|---|---|---|---|---|
| Logotipo Eligo original | 600 × 262 | Inspeção integral do RGBA | Regravação PNG lossless | `public/assets/brand/eligo-logo.png` | Removidos | **APROVADO** |
| Logotipo Eligo claro | 600 × 262 | Inspeção integral do RGBA | Regravação PNG lossless | `public/assets/brand/eligo-logo-light.png` | Removidos | **APROVADO** |
| Favicon Eligo | Vetorial | Leitura integral do SVG | Nenhuma alteração visual necessária | `public/favicon.svg` | Ausentes | **APROVADO** |
| CTR | 300 × 116 | Inspeção integral do RGBA | Regravação PNG lossless | `public/assets/clients/ctr.png` | Removidos | **APROVADO** |
| FGF | 141 × 181 | Inspeção integral do RGBA | Regravação PNG lossless | `public/assets/clients/fgf.png` | Removidos | **APROVADO** |
| Gaúcha | 342 × 137 | Inspeção integral do RGBA | Regravação PNG lossless | `public/assets/clients/gaucha.png` | Removidos | **APROVADO** |
| Mercarol | 212 × 135 | Inspeção integral do RGBA | Regravação PNG lossless | `public/assets/clients/mercarol.png` | Removidos | **APROVADO** |
| POSFRIO | 477 × 89 | Inspeção integral do RGBA | Regravação PNG lossless | `public/assets/clients/posfrio.png` | Removidos | **APROVADO** |
| Província | 148 × 180 | Inspeção integral do RGBA | Regravação PNG lossless | `public/assets/clients/provincia.png` | Removidos | **APROVADO** |
| Raizler | 500 × 127 | Inspeção integral do RGBA | Regravação PNG lossless | `public/assets/clients/raizler.png` | Removidos | **APROVADO** |
| SafePark | 160 × 160 | Inspeção integral do RGBA | Regravação PNG lossless | `public/assets/clients/safepark.png` | Removidos | **APROVADO** |
| STW | 205 × 67 | Inspeção integral do RGBA | Regravação PNG lossless | `public/assets/clients/stw.png` | Removidos | **APROVADO** |
| Titanium | 190 × 94 | Inspeção integral do RGBA | Regravação PNG lossless | `public/assets/clients/titanium.png` | Removidos | **APROVADO** |
| Togni | 225 × 140 | Inspeção integral do RGBA | Regravação PNG lossless | `public/assets/clients/togni.png` | Removidos | **APROVADO** |
| Vedasinos | 165 × 151 | Inspeção integral do RGBA | Regravação PNG lossless | `public/assets/clients/vedasinos.png` | Removidos | **APROVADO** |

Os 12 ativos de clientes são utilizados exclusivamente na seção “Confiança”, conforme a exceção autorizada.

## Referências e exposição pública

- As abas do hero, o showcase principal, o conteúdo sticky e o link “Ver em tamanho integral” usam exclusivamente os novos caminhos sanitizados.
- A metatag social usa exclusivamente `eligo-social-cover-sanitized.webp`.
- Os caminhos aposentados abaixo foram removidos de `public` e `dist` e possuem proteção explícita de status HTTP 404 no servidor local e no preview:
  - `/assets/dashboards/vendas.webp`
  - `/assets/dashboards/crm.webp`
  - `/assets/dashboards/capacidade.webp`
  - `/assets/dashboards/dre.webp`
  - `/assets/dashboards/workflow.webp`
  - `/assets/clients/goldenmaq.png`
  - `/og-cover.webp`
- Não existem backups brutos em `public`, `src/assets` ou `dist`.

## Validação final

- `npm run build`: concluído sem erros.
- `dist/index.html`: presente.
- 21 de 21 ativos autorizados: HTTP 200 e tipo MIME de imagem correto.
- 7 de 7 caminhos antigos: HTTP 404.
- Inventário de `dist`: somente dashboards sanitizados, capa social sanitizada, marcas autorizadas e favicon.
- Integridade `public` → `dist`: 21 de 21 hashes idênticos.
- Status final: **APROVADO**.
