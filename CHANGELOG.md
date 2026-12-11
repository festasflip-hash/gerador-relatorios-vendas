# Changelog

## Correções críticas

- Escape de HTML em nomes e valores vindos de CSV nas tabelas, no dashboard, nos relatórios, nos templates e nos arquivos exportados, eliminando quebra de layout e injeção de HTML/JavaScript.
- Parser numérico unificado: valores no formato brasileiro com separador de milhar (ex.: `2.500,00`) agora são aceitos na validação e na edição, e textos realmente inválidos continuam sendo rejeitados.
- Persistência do estado principal em `localStorage`: dados parciais, fechamento, histórico importado, mês, período e aba ativa sobrevivem ao recarregamento da página.
- Resultados gerados são invalidados quando a base muda, evitando abrir o relatório de outro representante ou índices inexistentes.
- Importação de CSV agora informa quando nenhum representante válido foi encontrado e não apaga os dados atuais.
- Textos explicativos dos indicadores corrigidos (Objetivo de Vendas, Positivação e Mix não repetem mais a descrição de Ticket Médio).
- Ajustes de robustez: bloqueio de pop-up na impressão, ausência da biblioteca JSZip no ZIP, falha de armazenamento ao salvar templates e quebra de página extra na impressão em lote.
