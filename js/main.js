/**
 * main.js - Lógica de Interatividade do Header
 */

document.addEventListener('DOMContentLoaded', () => {
    
    const header = document.getElementById('mainHeader');
    const btnExportar = document.getElementById('btnExportar');
    const navLinks = document.querySelectorAll('.nav-link');
    
    // Elementos do Menu Mobile
    const btnMenu = document.getElementById('btnMenu');
    const navPrincipal = document.getElementById('navPrincipal');

    // 1. Altera a altura do Header ao rolar a página
    window.addEventListener('scroll', () => {
        if (window.scrollY > 40) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // 2. Alterna o estado ativo nos links de navegação
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');
            
            // Fecha o menu mobile se clicar em algum link
            if (navPrincipal.classList.contains('aberto')) {
                navPrincipal.classList.remove('aberto');
            }
        });
    });

    // 3. Abrir e Fechar Menu Hambúrguer (Mobile)
    if (btnMenu && navPrincipal) {
        btnMenu.addEventListener('click', () => {
            navPrincipal.classList.toggle('aberto');
        });
    }

    // 4. Ação do Botão Exportar
    if (btnExportar) {
        btnExportar.addEventListener('click', () => {
            alert('Ação disparada: Gerando relatório consolidado...');
        });
    }

});