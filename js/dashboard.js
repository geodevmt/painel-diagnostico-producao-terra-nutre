// Alternar Abas
function abrirAba(evento, idAba) {
    document.querySelectorAll('.conteudo-aba').forEach(aba => aba.classList.remove('ativo'));
    document.querySelectorAll('.aba-btn').forEach(btn => btn.classList.remove('ativo'));
    document.getElementById(idAba).classList.add('ativo');
    evento.currentTarget.classList.add('ativo');
}

// Utilitários
const formatarBRL = (v) => new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(Number(v) || 0);
const parseMoeda = (str) => { if (!str || typeof str !== 'string') return Number(str) || 0; return parseFloat(str.replace('R$', '').replace(/\./g, '').replace(',', '.').trim()) || 0; };
const v = (texto) => (texto === undefined || texto === null || texto === "") ? "-" : texto;
const norm = (texto) => (texto || "").toString().trim().toUpperCase();

document.addEventListener('DOMContentLoaded', async () => {
    
    // Configuração Sidebar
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
        const response = await fetch('dados_familiar.json');
        const dados = await response.json();
        const baseIdentificacao = dados["Identificação Base"] || [];

        // MAPEAMENTO EXATO DAS 43 TABELAS E ABAS SOLICITADAS
        const configuracaoAbas = {
            "aba-perfil": [
                { titulo: "Identificação", chaveJSON: "Identificação Base", colunas: ["Instituição", "Segmento", "Organização", "Forma Jurídica", "Fundação", "Município (Sede)", "UF"] },
                { titulo: "Perfil Sociodemográfico", chaveJSON: "Perfil Sociodemográfico", colunas: ["Segmento", "Organização", "Forma Jurídica", "Total de Sócios", "Total de Mulheres", "Total de Homens", "Total de Jovens", "Total de Adultos", "Total de Idosos", "CAFs Ativas"] },
                { titulo: "Controle e Participação Social", chaveJSON: "Controle e Participação Social", colunas: ["Instituição", "Segmento", "Organização", "Conselhos/Espaços de Participação", "Influência/Contribuição para Acesso ao PNAE"] },
                { titulo: "Regularização Documental", chaveJSON: "Status de Documentação", colunas: ["Instituição", "Segmento", "Organização", "Documentação Regularizada e Atualizada"] } // Nota: O nome no JSON era "Status de Documentação"
            ],
            "aba-producao": [
                { titulo: "Sistemas Produtivos", chaveJSON: "Sistemas Produtivos", colunas: ["Instituição", "Segmento", "Organização", "Sistema Principal", "2º Lugar", "3º Lugar", "4º Lugar", "5º Lugar", "Outros"] },
                { titulo: "Modelos de Manejo", chaveJSON: "Modelos de Manejo", colunas: ["Instituição", "Segmento", "Organização", "Modelo Principal", "2º Lugar", "3º Lugar", "4º Lugar", "5º Lugar", "Outros"] },
                { titulo: "Limitações Produtivas", chaveJSON: "Limitações Produtivas", colunas: ["Instituição", "Segmento", "Organização", "Principais Limitações Produtivas"] },
                { titulo: "Fontes Hídricas", chaveJSON: "Fontes Hídricas", colunas: ["Instituição", "Segmento", "Organização", "Fontes Hídricas"] },
                { titulo: "Sistemas de Irrigação", chaveJSON: "Sistemas de Irrigação", colunas: ["Instituição", "Segmento", "Organização", "Há Uso de Irrigação?", "Fontes de Água", "Como é Feita?", "Quais Culturas Demandam Irrigação?", "Impactos"] },
                { titulo: "Desafios Hídricos", chaveJSON: "Desafios Hídricos", colunas: ["Instituição", "Segmento", "Organização", "Há Escassez de Água?", "Período de Escassez", "Desafios na Obtenção de Outorga"] },
                { titulo: "Uso de Agrotóxicos", chaveJSON: "Uso de Agrotóxicos", colunas: ["Instituição", "Segmento", "Organização", "Uso de Agrotóxicos", "Motivos do Uso"] },
                { titulo: "Deriva de Agrotóxicos", chaveJSON: "Deriva de Agrotóxicos", colunas: ["Instituição", "Segmento", "Organização", "Há Deriva?", "Quais Impactos Percebidos?"] },
                { titulo: "Impactos Climáticos", chaveJSON: "Impactos Climáticos", colunas: ["Instituição", "Segmento", "Organização", "Culturas Impactadas", "Impacto na Produção", "Impacto na Comercialziação"] },
                { titulo: "Perda de Variedades", chaveJSON: "Perda de Variedades", colunas: ["Instituição", "Segmento", "Organização", "Variedades/Especies em Declínio", "Há Práticas de Conservação?", "Quais Práticas Utilizam?"] },
                { titulo: "Máquinas e Equipamentos", chaveJSON: "Máquinas e Equipamentos", colunas: ["Instituição", "Segmento", "Organização", "Máquinas/Equipamentos Utilizados", "Ferramentas Utilizadas", "Uso Coletivo"] },
                { titulo: "Necessidades de Maquinário", chaveJSON: "Necessidades de Maquinário", colunas: ["Instituição", "Segmento", "Organização", "Há Necessidade de Máquinas/Equipamentos?"] },
                { titulo: "Desafios de Mão de Obra", chaveJSON: "Desafios de Mão de Obra", colunas: ["Instituição", "Segmento", "Organização", "Desafios - Mão de Obra"] }
            ],
            "aba-sazonalidade": [
                { titulo: "Volume de Produção", chaveJSON: "Volume de Produção", colunas: ["Instituição", "Segmento", "Organização", "Produto", "Quantidade", "Medida"] },
                { titulo: "Sazonalidade da Produção", chaveJSON: "Sazonalidade", colunas: ["Instituição", "Segmento", "Organização", "Produto/Item", "Jan", "Fev", "Mar", "Abr", "Mai", "Jun", "Jul", "Ago", "Set", "Out", "Nov", "Dez"] }
            ],
            "aba-logistica": [
                { titulo: "Arranjo de Entrega", chaveJSON: "Arranjo de Entrega", colunas: ["Instituição", "Segmento", "Organização", "Arranjo de Entrega"] },
                { titulo: "Formas de Transporte", chaveJSON: "Formas de Transporte", colunas: ["Instituição", "Segmento", "Organização", "Forma de Transporte", "Distâncias Percorridas", "Apoio Municipal", "Principais Gargalos"] },
                { titulo: "Pontos de Recebimentos", chaveJSON: "Pontos de Reunião", colunas: ["Instituição", "Segmento", "Organização", "Ponto de Reunião dos Produtos", "Há Estrutura de Armazenamento?", "Situação da Estrutura"] },
                { titulo: "Protocolo Pós-Colheita", chaveJSON: "Protocolo Pós-Colheita", colunas: ["Instituição", "Segmento", "Organização", "Há Protocolo Pós-Colheita?", "Em Quais Produtos?", "Como funciona?", "Há Perdas?"] },
                { titulo: "Nível de Processamento", chaveJSON: "Nível de Processamento", colunas: ["Instituição", "Segmento", "Organização", "Níveis de processamento", "Produtos", "Há Regularização?", "Distâncias Percorridas"] },
                { titulo: "Monitoramento de Entregas", chaveJSON: "Monitoramento de Entregas", colunas: ["Instituição", "Segmento", "Organização", "Há Controle de Entregas?", "Como é Feito o Controle?"] }
            ],
            "aba-pnae": [
                { titulo: "Comercialização", chaveJSON: "Pessoas Comercializando PNAE", colunas: ["Instituição", "Segmento", "Organização", "Comercialização Últimos 12 meses - Total de Pessoas", "Comercialização PNAE Últimos 12 meses - Total de Pessoas", "CAFs Ativas Utilizadas", "Principais Fontes de Renda"] },
                { titulo: "Avaliação do PNAE", chaveJSON: "Avaliação do PNAE", colunas: ["Instituição", "Segmento", "Organização", "Avaliação do PNAE", "Cenário Ideal - PNAE"] },
                { titulo: "Acesso à Informação", chaveJSON: "Acesso à Informação", colunas: ["Instituição", "Segmento", "Organização", "Canais de Informação - PNAE"] },
                { titulo: "Elaboração de Projetos", chaveJSON: "Elaboração de Projetos", colunas: ["Instituição", "Segmento", "Organização", "Quem Elabora Projetos de Vendas?"] },
                { titulo: "Aptidão para o PNAE", chaveJSON: "Aptidão para o PNAE", colunas: ["Instituição", "Segmento", "Organização", "Apta para o PNAE", "O Que Falta?"] },
                { titulo: "Barreiras Sanitárias", chaveJSON: "Barreiras Sanitárias", colunas: ["Instituição", "Segmento", "Organização", "Barreira Sanitária"] },
                { titulo: "Regularização Sanitária", chaveJSON: "Regularização Sanitária", colunas: ["Instituição", "Segmento", "Organização", "Regularização Sanitária", "Status da Regularização", "Produtos e Órgão Responsável"] },
                { titulo: "Desafios Documentais", chaveJSON: "Dificuldades com Documentação", colunas: ["Instituição", "Segmento", "Organização", "Dificuldades com Documentação"] },
                { titulo: "Relacionamento Institucional", chaveJSON: "Relacionamento Institucional", colunas: ["Instituição", "Segmento", "Organização", "Ator Institucional", "Avaliação"] },
                { titulo: "Planejamento Coletivo", chaveJSON: "Planejamento Coletivo", colunas: ["Instituição", "Segmento", "Organização", "Há Planejamento Coletivo da Produção?", "Como é Feito o Planejamento?"] },
                { titulo: "Planejamento da Execução", chaveJSON: "Planejamento da Execução", colunas: ["Instituição", "Segmento", "Organização", "Planeja as Entregas - PNAE", "Como é Feito?"] },
                { titulo: "Cronograma de Produção", chaveJSON: "Cronograma de Produção", colunas: ["Instituição", "Segmento", "Organização", "Há Cronograma de Produção?", "Como é Feito?"] },
                { titulo: "Fluxo de Pedidos", chaveJSON: "Fluxo de Pedidos", colunas: ["Instituição", "Segmento", "Organização", "Canal de Recebimento", "Antecedência do Pedido", "Período de Abastecimento"] },
                { titulo: "Gestão de Riscos (Plano B)", chaveJSON: "Gestão de Riscos (Plano B)", colunas: ["Instituição", "Segmento", "Organização", "Tem Plano B?", "Qual a Estratégia?", "Prazo para Recebimento (dias)"] },
                { titulo: "Acompanhamento de Contratos", chaveJSON: "Acompanhamento de Contratos", colunas: ["Instituição", "Segmento", "Organização", "Acompanha Execução do Contrato - PNAE", "Como Faz?"] },
                { titulo: "Falhas no Contrato", chaveJSON: "Falhas no Contrato", colunas: ["Instituição", "Segmento", "Organização", "Há Falhas?", "Principais Causas"] },
                { titulo: "Falhas da Contratante", chaveJSON: "Falhas da Contratante", colunas: ["Instituição", "Segmento", "Organização", "Houve Falha da Contratante?", "Providências Adotadas", "Consequências"] },
                { titulo: "Desafios de Participação", chaveJSON: "Desafios de Participação", colunas: ["Instituição", "Segmento", "Organização", "Desafios da Participação", "Nível de Prioridade"] }
            ],
            "aba-gestao": [
                { titulo: "Receitas", chaveJSON: "Análise de Receitas", colunas: ["Instituição", "Segmento", "Organização", "Receita Total", "Receita PNAE", "% PNAE"] },
                { titulo: "Valores PNAE", chaveJSON: "Valores PNAE", colunas: ["Instituição", "Segmento", "Organização", "Valor Contratado - PNAE", "Valor Executado - PNAE", "Modelo de Remuneração - PNAE"] },
                { titulo: "Práticas Contábeis", chaveJSON: "Práticas Contábeis", colunas: ["Instituição", "Segmento", "Organização", "Há Práticas Contábeis e Financeiras?", "Quais São as Práticas?"] },
                { titulo: "Fontes de Capital de Giro", chaveJSON: "Fontes de Capital de Giro", colunas: ["Instituição", "Segmento", "Organização", "Possui Capital de Giro?", "Fonte de Capital de Giro"] },
                { titulo: "Necessidades de Capital", chaveJSON: "Necessidades de Capital", colunas: ["Instituição", "Segmento", "Organização", "Tempo de Cobertura", "Necessidade do Capital de Giro"] },
                { titulo: "Acesso a Crédito", chaveJSON: "Acesso a Crédito", colunas: ["Instituição", "Segmento", "Organização", "Já Acessou Crédito?", "Fontes e Valores", "Impedimentos para Acessar Crédito"] },
                { titulo: "Experiência PAA", chaveJSON: "Experiência PAA", colunas: ["Instituição", "Segmento", "Organização", "Já acessou o PAA?", "Valor Contratado - PAA", "Valor Executado - PAA", "Lições do PAA para o PNAE"] },
                { titulo: "Diretriz Estratégica", chaveJSON: "Diretriz Estratégica", colunas: ["Instituição", "Segmento", "Organização", "Prioridade de Apoio (Terra Nutre)"] }
            ]
        };

        // Função de Renderização Mestra (Constrói o HTML das 43 Tabelas na hora)
        function renderizarDashboard(orgsPermitidasArr) {
            
            // 1. Calcular KPIs
            let recTotal = 0, recPnae = 0, totSocios = 0, totMulheres = 0, totJovens = 0;
            
            orgsPermitidasArr.forEach(org => {
                const finData = (dados["Análise de Receitas"] || []).find(f => norm(f["Organização"]) === org) || {};
                recTotal += parseMoeda(finData["Receita Total"]);
                recPnae += parseMoeda(finData["Receita PNAE"]);

                const socData = (dados["Perfil Sociodemográfico"] || []).find(s => norm(s["Organização"]) === org) || {};
                totSocios += Number(socData["Total de Sócios"]) || 0;
                totMulheres += Number(socData["Total de Mulheres"]) || 0;
                totJovens += Number(socData["Total de Jovens"]) || 0;
            });

            document.getElementById('kpi-orgs').innerText = orgsPermitidasArr.length;
            document.getElementById('kpi-receita').innerText = formatarBRL(recTotal);
            document.getElementById('kpi-receita-pnae').innerText = formatarBRL(recPnae);
            document.getElementById('kpi-pnae').innerText = recTotal > 0 ? ((recPnae / recTotal) * 100).toFixed(1) + "%" : "0%";
            document.getElementById('kpi-familias').innerText = totSocios;
            document.getElementById('kpi-mulheres').innerText = totMulheres;
            document.getElementById('kpi-jovens').innerText = totJovens;

            // 2. Construir as Abas e Tabelas dinamicamente
            Object.keys(configuracaoAbas).forEach(abaID => {
                const containerAba = document.getElementById(abaID);
                if(!containerAba) return;
                
                let htmlAba = "";
                const tabelasConfig = configuracaoAbas[abaID];

                tabelasConfig.forEach(tabela => {
                    const dadosTabelaJson = dados[tabela.chaveJSON] || [];
                    
                    // Filtra apenas as linhas pertencentes às organizações permitidas pelo filtro lateral
                    const linhasFiltradas = dadosTabelaJson.filter(linha => {
                        const orgLinha = norm(linha["Organização"]);
                        return orgsPermitidasArr.includes(orgLinha);
                    });

                    // Monta o Header da Tabela
                    const thHtml = tabela.colunas.map(col => `<th>${col}</th>`).join('');
                    
                    // Monta o Body da Tabela
                    let trHtml = "";
                    if(linhasFiltradas.length === 0) {
                        trHtml = `<tr><td colspan="${tabela.colunas.length}" style="text-align:center; padding:30px; color:#94a3b8;">Nenhum dado encontrado para os filtros ativos.</td></tr>`;
                    } else {
                        trHtml = linhasFiltradas.map(linha => {
                            const tdHtml = tabela.colunas.map(col => {
                                let valor = v(linha[col]);
                                // Destaque visual (badges e bold)
                                if (col === "Instituição") return `<td><span class="badge">${valor}</span></td>`;
                                if (col === "Organização") return `<td class="texto-bold">${valor}</td>`;
                                return `<td>${valor}</td>`;
                            }).join('');
                            return `<tr>${tdHtml}</tr>`;
                        }).join('');
                    }

                    // Bloco do Cartão (bi-card)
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

        // 3. Sistema de Filtros Inteligentes
        const iInst = document.getElementById('filtroInstituicao');
        const iJur = document.getElementById('filtroJuridica');
        const iMun = document.getElementById('filtroMunicipio');
        const iOrg = document.getElementById('filtroOrg');

        function aplicarFiltros() {
            const vInst = norm(iInst ? iInst.value : '');
            const vJur = norm(iJur ? iJur.value : '');
            const vMun = norm(iMun ? iMun.value : '');
            const vOrg = norm(iOrg ? iOrg.value : '');

            // Descobre quais Organizações passam no filtro
            const orgsPermitidas = baseIdentificacao.filter(base => {
                const checkInst = norm(base["Instituição"]);
                const checkJur = norm(base["Forma Jurídica"]);
                const checkMun = norm(base["Município (Sede)"]);
                const checkOrg = norm(base["Organização"]);

                return (vInst === '' || checkInst === vInst) &&
                       (vJur === '' || checkJur.includes(vJur)) &&
                       (vMun === '' || checkMun.includes(vMun)) &&
                       (vOrg === '' || checkOrg.includes(vOrg));
            }).map(base => norm(base["Organização"]));

            // Renderiza tudo apenas com as Orgs permitidas
            renderizarDashboard(orgsPermitidas);
        }

        // Eventos
        [iInst, iJur].forEach(el => { if(el) el.addEventListener('change', aplicarFiltros) });
        [iMun, iOrg].forEach(el => { if(el) el.addEventListener('input', aplicarFiltros) });

        const btnLimpar = document.getElementById('btnLimpar');
        if(btnLimpar) {
            btnLimpar.addEventListener('click', () => {
                if(iInst) iInst.value = ''; 
                if(iJur) iJur.value = ''; 
                if(iMun) iMun.value = ''; 
                if(iOrg) iOrg.value = '';
                aplicarFiltros();
            });
        }

        // Init
        aplicarFiltros();

    } catch (error) {
        console.error("Erro Crítico no Dashboard:", error);
    }
});