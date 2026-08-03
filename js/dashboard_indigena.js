// Alternar Abas
function abrirAba(evento, idAba) {
    document.querySelectorAll('.conteudo-aba').forEach(aba => aba.classList.remove('ativo'));
    document.querySelectorAll('.aba-btn').forEach(btn => btn.classList.remove('ativo'));
    document.getElementById(idAba).classList.add('ativo');
    evento.currentTarget.classList.add('ativo');
}

// Utilitários de texto e vazios
const v = (texto) => (texto === undefined || texto === null || texto === "") ? "-" : texto;
const norm = (texto) => (texto || "").toString().trim().toUpperCase();

document.addEventListener('DOMContentLoaded', async () => {
    
    // Toggle Sidebar
    const btnToggle = document.getElementById('btnToggleSidebar');
    const btnFechar = document.getElementById('btnFecharSidebar');
    const sidebar = document.getElementById('sidebarFiltros');
    const textoToggle = document.getElementById('textoToggleSidebar');
    
    const toggleSidebar = () => {
        if(sidebar) {
            sidebar.classList.toggle('oculta');
            if(textoToggle) textoToggle.innerText = sidebar.classList.contains('oculta') ? "Mostrar Filtros" : "Ocultar Filtros";
        }
    };
    if(btnToggle) btnToggle.addEventListener('click', toggleSidebar);
    if(btnFechar) btnFechar.addEventListener('click', toggleSidebar);

    try {
        // Carrega o JSON que você colou
        const response = await fetch('dados_indigena.json'); // Lembre-se de nomear o seu JSON assim
        const dados = await response.json();
        
        // A tabela base para as aldeias é a Identificação
        const baseIdentificacao = dados["Identificação das Comunidades (Indígena)"] || [];

        // MAPEAMENTO DAS TABELAS CONFORME O JSON DA AGRICULTURA INDÍGENA
        const configuracaoAbas = {
            "aba-perfil": [
                { titulo: "Identificação das Comunidades", chaveJSON: "Identificação das Comunidades (Indígena)", colunas: ["Instituição", "Associação", "TI", "Aldeia", "Povo", "Município", "UF"] },
                { titulo: "Gestão Territorial", chaveJSON: "Gestão Territorial", colunas: ["Terra Indigena", "Aldeia", "Povo", "Existe Etnomapa?", "Existe Calendário de Sazonalidade Produtiva?"] },
                { titulo: "Detalhamento das Roças", chaveJSON: "Detalhamento das Roças", colunas: ["Terra Indígena", "Aldeia", "Povo", "Total de Roças", "Total de Roças Coletivas", "% Roças Coletivas"] }
            ],
            "aba-producao": [
                { titulo: "Sistemas de Produção", chaveJSON: "Sistemas de Produção (Indígena)", colunas: ["Povo", "Sistema Predominante", "2º Sistema", "3º Sistema", "4º Sistema", "Outros"] },
                { titulo: "Apoio Técnico (ATER)", chaveJSON: "Apoio de ATER", colunas: ["Terra Indígena", "Aldeia", "Povo", "Há apoio de ATER?"] },
                { titulo: "Época de Plantio e Solo", chaveJSON: "Época de Plantio e Solo", colunas: ["Terra Indígena", "Aldeia", "Quando a roça foi feita?", "Tipo de Solo/Terreno"] },
                { titulo: "Manejo das Roças", chaveJSON: "Manejo das Roças", colunas: ["Aldeia", "Troca/Pedido de Sementes?", "Como Fazem Roça?"] },
                { titulo: "Divisão de Trabalho - Roça", chaveJSON: "Gênero na Produção", colunas: ["Aldeia", "Responsabilidade da Roça", "Divisão do Trabalho"] },
                { titulo: "Caça", chaveJSON: "Caça", colunas: ["Aldeia", "Responsavel Pela Caca", "Divisao do Trabalho"] },
                { titulo: "Pesca", chaveJSON: "Pesca", colunas: ["Aldeia", "Responsavel Pela Pesca", "Divisao do Trabalho"] },
                { titulo: "Coleta Extrativista", chaveJSON: "Coleta", colunas: ["Aldeia", "Responsavel Pela Coleta", "Divisão do Trabalho"] },
                { titulo: "Máquinas e Ferramentas", chaveJSON: "Maquinário e Ferramentas (Indígena)", colunas: ["Aldeia", "Maquinas e Equipamentos - Produção", "Máquinas e Equipamentos - Uso Coletivo", "Maquinas e Equipamentos em Falta"] }
            ],
            "aba-sazonalidade": [
                { titulo: "Produtos com Maior Disponibilidade", chaveJSON: "Lista de Alimentos Disponíveis", colunas: ["Povo", "Alimentos com Maior Disponibilidade"] },
                { titulo: "Volumes Extraídos", chaveJSON: "Volumes Totais", colunas: ["Aldeia", "Povo", "Produto Informado", "temp_lista"] },
                { titulo: "Sazonalidade (Oferta Anual)", chaveJSON: "Oferta Anual (Indígena)", colunas: ["Aldeia ou Comunidade", "Etnia ou Povo", "Alimento", "Jan", "Fev", "Mar", "Abr", "Mai", "Jun", "Jul", "Ago", "Set", "Out", "Nov", "Dez"] }
            ],
            "aba-ambiente": [
                { titulo: "Fontes de Água", chaveJSON: "Fontes de Água e Gestão", colunas: ["Terra Indígena", "Aldeia", "Principais Fontes de Água"] },
                { titulo: "Escassez Hídrica", chaveJSON: "Escassez Hídrica", colunas: ["Aldeia", "Há Falta de Água?", "Período do Ano"] },
                { titulo: "Métodos de Irrigação", chaveJSON: "Métodos de Irrigação", colunas: ["Aldeia", "Usam irrigação?", "Para Quais Alimentos?"] },
                { titulo: "Mudanças Climáticas", chaveJSON: "Mudanças Climáticas", colunas: ["Aldeia", "Culturas Impactadas", "Ha impacto na forma de fazer a roca?", "Impactos na producao"] },
                { titulo: "Uso e Deriva de Agrotóxicos", chaveJSON: "Uso e Deriva de Agrotóxicos", colunas: ["Aldeia", "Há deriva de Agrotóxicos?", "Impactos Percebidos"] },
                { titulo: "Insumos Gerais", chaveJSON: "Insumos Gerais", colunas: ["Aldeia", "Usam Produtos no Quintal/Roca?", "Finalidade"] },
                { titulo: "Áreas Degradadas", chaveJSON: "Áreas Degradadas", colunas: ["Aldeia", "Areas Degradadas"] },
                { titulo: "Biodiversidade e Perdas", chaveJSON: "Biodiversidade e Perdas", colunas: ["Aldeia", "Variedades/Especies - Importantes", "Variedades/Especies - Em risco"] },
                { titulo: "Conservação de Sementes", chaveJSON: "Conservação de Sementes", colunas: ["Aldeia", "Praticas de Conservacao", "Guarda de Sementes - Praticas", "Manejo e Controle - Praticas"] }
            ],
            "aba-pnae": [
                { titulo: "Logística Interna", chaveJSON: "Logística Interna", colunas: ["Aldeia", "Trajeto até as Roças", "Tempo de Deslocamento"] },
                { titulo: "Logística Externa", chaveJSON: "Logística Externa", colunas: ["Aldeia", "Local de Armazenamento", "Quem Entrega", "Distancias Percorridas", "Dificuldades na Entrega"] },
                { titulo: "Participação no PNAE", chaveJSON: "Participação Geral no PNAE", colunas: ["Aldeia", "Conhecem o PNAE", "Participam do PNAE", "Forma de Participacao"] },
                { titulo: "Aptidão para PNAE", chaveJSON: "Aptidão para PNAE", colunas: ["Aldeia", "Aptos a Participar do PNAE?", "Se Não, o que falta?"] },
                { titulo: "Alimentos Entregues", chaveJSON: "Alimentos Entregues (PNAE)", colunas: ["Aldeia", "Alimentos Entregues no PNAE"] },
                { titulo: "Canais de Comunicação", chaveJSON: "Canais de Comunicação", colunas: ["Aldeia", "Principal Canal de Informação"] },
                { titulo: "Elaboração de Projetos", chaveJSON: "Elaboração de Projetos", colunas: ["Aldeia", "Quem Elabora os Projetos de Vendas"] }
            ],
            "aba-gestao": [
                { titulo: "Gestão, Faturamento e Pagamentos", chaveJSON: "Gestão, Faturamento e Pagamentos", colunas: ["Aldeia", "Planejamento da Entrega", "Prazo de Pagamento", "Emissão de Nota Fiscal (PJ/PF)", "Acompanhamento da Execução"] },
                { titulo: "Execução de Contratos", chaveJSON: "Execução de Contratos", colunas: ["Aldeia", "Execucao Parcial", "Providencias Tomadas", "Houve Prejuizos?"] },
                { titulo: "Dificuldades Relatadas", chaveJSON: "Dificuldades Relatadas", colunas: ["Aldeia", "Principais Dificuldades"] },
                { titulo: "Geração de Renda Alternativa", chaveJSON: "Geração de Renda", colunas: ["Aldeia", "Outras Fontes de Renda", "Atividades de Geracao de Renda"] },
                { titulo: "Satisfação com Alimentação", chaveJSON: "Satisfação com Alimentação", colunas: ["Aldeia", "Contente(s) com a Roça?", "Alimentos que Faltam"] },
                { titulo: "Problemas na Produção e Extrativismo", chaveJSON: "Problemas na Produção Agrícola", colunas: ["Aldeia", "Problemas na Roca", "Culturas Afetadas", "Tipo de Problemas", "Historico"] },
                { titulo: "Estratégias de Enfrentamento", chaveJSON: "Estratégias de Enfrentamento", colunas: ["Aldeia", "Houve Tentativa de Resolucao?", "Ideias Utilizadas", "Houve Apoio Externo/Parceiros?", "Conhecem Aldeias com Problemas Semelhantes?"] },
                { titulo: "Demandas e Prioridades de Apoio", chaveJSON: "Demandas e Prioridades para Apoio", colunas: ["Aldeia", "Prioridades para Apoio"] }
            ]
        };

        function renderizarDashboard(aldeiasPermitidas) {
            
            // 1. Cálculos de KPIs Indígenas
            let qtdRoças = 0;
            let qtdRoçasColetivas = 0;
            let etniasUnicas = new Set();
            let tiUnicas = new Set();
            let assocUnicas = new Set();

            aldeiasPermitidas.forEach(nomeAldeia => {
                // Identificacao Base
                const orgInfo = baseIdentificacao.find(b => norm(b["Aldeia"]) === nomeAldeia) || {};
                if(orgInfo["Povo"]) etniasUnicas.add(norm(orgInfo["Povo"]));
                if(orgInfo["TI"]) tiUnicas.add(norm(orgInfo["TI"]));
                if(orgInfo["Associação"] && norm(orgInfo["Associação"]) !== "N/I") assocUnicas.add(norm(orgInfo["Associação"]));

                // Roças
                const rocasData = (dados["Detalhamento das Roças"] || []).find(r => norm(r["Aldeia"]) === nomeAldeia) || {};
                qtdRoças += Number(rocasData["Total de Roças"]) || 0;
                qtdRoçasColetivas += Number(rocasData["Total de Roças Coletivas"]) || 0;
            });

            document.getElementById('kpi-aldeias').innerText = aldeiasPermitidas.length;
            document.getElementById('kpi-povos').innerText = etniasUnicas.size;
            document.getElementById('kpi-tis').innerText = tiUnicas.size;
            document.getElementById('kpi-assoc').innerText = assocUnicas.size;
            document.getElementById('kpi-rocas').innerText = qtdRoças;
            document.getElementById('kpi-coletivas').innerText = qtdRoçasColetivas;

            // 2. Construir as Abas e as 43 Tabelas
            Object.keys(configuracaoAbas).forEach(abaID => {
                const containerAba = document.getElementById(abaID);
                if(!containerAba) return;
                
                let htmlAba = "";
                const tabelasConfig = configuracaoAbas[abaID];

                tabelasConfig.forEach(tabela => {
                    const dadosTabelaJson = dados[tabela.chaveJSON] || [];
                    
                    // Filtrar as linhas pertencentes às aldeias (ou povos) filtradas
                    const linhasFiltradas = dadosTabelaJson.filter(linha => {
                        const chaveAldeia = norm(linha["Aldeia"] || linha["Aldeia ou Comunidade"]);
                        // Algumas tabelas só tem a chave "Povo". Se for o caso, aceita se o povo estiver na lista permitida.
                        if (!chaveAldeia && linha["Povo"]) {
                            return etniasUnicas.has(norm(linha["Povo"]));
                        }
                        return aldeiasPermitidas.includes(chaveAldeia);
                    });

                    // Headers
                    const thHtml = tabela.colunas.map(col => `<th>${col}</th>`).join('');
                    
                    // Body
                    let trHtml = "";
                    if(linhasFiltradas.length === 0) {
                        trHtml = `<tr><td colspan="${tabela.colunas.length}" style="text-align:center; padding:30px; color:#94a3b8;">Nenhum dado encontrado para os filtros ativos.</td></tr>`;
                    } else {
                        trHtml = linhasFiltradas.map(linha => {
                            const tdHtml = tabela.colunas.map(col => {
                                let valor = v(linha[col]);
                                if (col === "Instituição") return `<td><span class="badge">${valor}</span></td>`;
                                if (col === "Aldeia" || col === "Aldeia ou Comunidade") return `<td class="texto-bold">${valor}</td>`;
                                return `<td>${valor}</td>`;
                            }).join('');
                            return `<tr>${tdHtml}</tr>`;
                        }).join('');
                    }

                    // Injetar o Cartão e a Tabela
                    htmlAba += `
                        <div class="bi-card">
                            <div class="card-header">
                                <div class="card-icon"><i class="fa-solid fa-table"></i></div>
                                <h3>${tabela.titulo}</h3>
                            </div>
                            <div class="tabela-container-scroll">
                                <table class="tabela-bi">
                                    <thead><tr>${thHtml}</tr></thead>
                                    <tbody>${trHtml}</tbody>
                                </table>
                            </div>
                        </div>
                    `;
                });

                containerAba.innerHTML = htmlAba;
            });
        }

        // 3. Sistema de Filtros (Contexto Indígena)
        const iInst = document.getElementById('filtroInstituicao');
        const iPovo = document.getElementById('filtroPovo');
        const iTI = document.getElementById('filtroTI');
        const iAldeia = document.getElementById('filtroAldeia');

        function aplicarFiltros() {
            const vInst = norm(iInst ? iInst.value : '');
            const vPovo = norm(iPovo ? iPovo.value : '');
            const vTI = norm(iTI ? iTI.value : '');
            const vAldeia = norm(iAldeia ? iAldeia.value : '');

            // Descobre quais ALDEIAS passam no filtro
            const aldeiasPermitidas = baseIdentificacao.filter(base => {
                const checkInst = norm(base["Instituição"]);
                const checkPovo = norm(base["Povo"]);
                const checkTI = norm(base["TI"]);
                const checkAldeia = norm(base["Aldeia"]);

                return (vInst === '' || checkInst === vInst) &&
                       (vPovo === '' || checkPovo.includes(vPovo)) &&
                       (vTI === '' || checkTI.includes(vTI)) &&
                       (vAldeia === '' || checkAldeia.includes(vAldeia));
            }).map(base => norm(base["Aldeia"]));

            renderizarDashboard(aldeiasPermitidas);
        }

        if(iInst) iInst.addEventListener('change', aplicarFiltros);
        if(iPovo) iPovo.addEventListener('input', aplicarFiltros);
        if(iTI) iTI.addEventListener('input', aplicarFiltros);
        if(iAldeia) iAldeia.addEventListener('input', aplicarFiltros);

        const btnLimpar = document.getElementById('btnLimpar');
        if(btnLimpar) {
            btnLimpar.addEventListener('click', () => {
                if(iInst) iInst.value = ''; 
                if(iPovo) iPovo.value = ''; 
                if(iTI) iTI.value = ''; 
                if(iAldeia) iAldeia.value = '';
                aplicarFiltros();
            });
        }

        // Inicializa
        aplicarFiltros();

    } catch (error) {
        console.error("Erro Crítico no Dashboard Indígena:", error);
    }
});