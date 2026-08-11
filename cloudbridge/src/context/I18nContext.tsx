import React, { createContext, useContext, useState, ReactNode } from 'react';

export type Language = 'en' | 'pt' | 'es' | 'de';
export type Currency = 'USD' | 'BRL' | 'EUR' | 'GBP';
export type Region = 'us-east-1' | 'sa-east-1' | 'eu-west-1' | 'ap-southeast-1';

interface I18nContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  currency: Currency;
  setCurrency: (curr: Currency) => void;
  region: Region;
  setRegion: (reg: Region) => void;
  formatCurrency: (amountUSD: number) => string;
  t: (key: string) => string;
}

const currencyRates: Record<Currency, { symbol: string; rate: number; prefix: boolean }> = {
  USD: { symbol: '$', rate: 1.0, prefix: true },
  BRL: { symbol: 'R$', rate: 5.20, prefix: true },
  EUR: { symbol: '€', rate: 0.92, prefix: false },
  GBP: { symbol: '£', rate: 0.79, prefix: true },
};

const translations: Record<Language, Record<string, string>> = {
  en: {
    // Navigation & Public Header
    'nav.overview': 'Overview',
    'nav.assessment': 'Free Scan',
    'nav.dashboard': 'Dashboard',
    'nav.migration': 'Migration Engine',
    'nav.workspace': 'Secure Workspace',
    'nav.cost': 'Cost Control',
    'nav.learning': 'Learning Hub',
    'nav.copilot': 'AI Co-Pilot',
    'nav.billing': 'Plans & Pricing',
    'nav.settings': 'Team & Settings',
    'nav.partner': 'MSP Portal',
    'header.features': 'Features & Pillars',
    'header.case': 'Case Study',
    'header.pricing': 'Plans & Pricing',
    'header.partner': 'MSP Partners',
    'header.login': 'Access Platform',
    'header.dashboard': 'Go to Dashboard',
    'header.free_scan': 'Free Scan',
    'header.logout': 'Logout',
    'topbar.cmdK': 'Search or type Cmd+K',
    'topbar.notifications': 'Notifications',
    'topbar.status': 'All Systems Operational',
    'cmd.title': 'Command Palette',
    'cmd.placeholder': 'Type a command or search page...',

    // Common
    'common.save': 'Save Changes',
    'common.cancel': 'Cancel',
    'common.active': 'Active',
    'common.secured': 'Secured',
    'common.region': 'Region',
    'common.language': 'Language',
    'common.currency': 'Currency',
    'common.learnMore': 'Learn More',
    'common.getStarted': 'Get Started Free',
    'common.explore': 'Explore Dashboard',
    'common.contactSupport': 'Contact 24/7 Support',

    // Landing Page
    'announcement.text': 'New Industry Pack: Food Retail Cloud Essentials is live for independent groceries & restaurants!',
    'announcement.action': 'Run Free Scan',
    'hero.badge': 'SMB Cloud OS for Growing Businesses',
    'hero.title_part1': 'From Local Storage to',
    'hero.title_highlight': 'Cloud Strength',
    'hero.subtitle': 'Migrate local servers, protect POS data, automate immutable cloud backups, and slash IT spend with a single intuitive control center.',
    'hero.cta_scan': 'Start Free Readiness Scan',
    'hero.cta_login': 'Access Platform',
    'hero.security_note': 'Secured with End-to-End Encryption & ISO/SOC2 Compliant',
    'stat1.value': '3,800+',
    'stat1.label': 'Active Cloud SMBs',
    'stat2.value': '99.99%',
    'stat2.label': 'Guaranteed Uptime',
    'stat3.value': '40%',
    'stat3.label': 'Avg IT Cost Savings',

    'pillars.title': 'The 4 Pillars of SMB Cloud OS',
    'pillars.subtitle': 'Eliminate technical complexity and protect your business from local hardware failure.',
    'pillar1.title': 'Local Server Cloud Migration',
    'pillar1.desc': 'Transform aging local physical servers and local files into secure, auto-backed-up cloud instances.',
    'pillar2.title': 'POS & Store System Shield',
    'pillar2.desc': 'Maintain continuous backups of cash register systems, Toast, Clover, and fiscal databases.',
    'pillar3.title': 'Smart Cost Control & FinOps',
    'pillar3.desc': 'Zero bill surprises: automatic spending limits and AI-powered cost reduction recommendations.',
    'pillar4.title': 'Secure Team Workspace',
    'pillar4.desc': 'Encrypted remote access for staff, granular permission controls, and document vault.',

    'calc.title': 'Interactive SMB Cloud ROI Calculator',
    'calc.subtitle': 'Simulate estimated savings with cloud migration and operational protection.',
    'calc.employees': 'Number of Employees',
    'calc.locations': 'Physical Locations / Stores',
    'calc.monthly_savings': 'Estimated Monthly Savings',
    'calc.risk_reduction': 'Data Loss Risk Reduction',
    'calc.cta': 'Get Full Readiness Scan',

    'industry.title': 'Industry-Tailored Essentials',
    'industry.subtitle': 'Pre-configured cloud setups for your specific business type with zero IT overhead.',
    
    'case.title': 'Success Story: Valley Fresh Market',
    'case.subtitle': 'How a 2-location grocer secured $15,000 in daily sales and eliminated local server crashes.',
    'case.quote': '"Before CloudBridge, we were terrified of local POS server failures on Saturdays. Now everything is backed up in the cloud and accessible from my phone."',
    'case.author': 'Marcus Vance, Owner',

    'faq.title': 'Frequently Asked Questions',
    'faq.q1': 'Do I need an IT technician to install CloudBridge OS?',
    'faq.a1': 'No! CloudBridge OS is built for non-technical business owners and managers to set up in under 15 minutes.',
    'faq.q2': 'What happens if my store internet goes down?',
    'faq.a2': 'Our local agents store data offline and synchronize automatically with the cloud as soon as connection restores.',
    'faq.q3': 'Are my business data safe and compliant?',
    'faq.a3': 'Yes, all data is encrypted with bank-grade AES-256 encryption and hosted in ISO27001 & SOC2 certified infrastructure.',

    // Login & Registration Modal
    'login.title': 'CloudBridge Enterprise OS Access',
    'login.subtitle': 'Sign up a new business or log in to an existing account',
    'login.tab_register': 'Register New Business',
    'login.tab_login': 'Log In / Saved Accounts',
    'login.business_type': 'Business Industry Type',
    'login.business_role': 'Role / Position',
    'login.demo_label': 'Or test with a demo business account:',
    'login.owner_name': 'Owner / Manager Name',
    'login.company_name': 'Company Name',
    'login.email': 'Business Email',
    'login.button_register': 'Create Account & Access OS',
    'login.button_login': 'Log In to System',
    'login.registered_users': 'Your Saved Accounts on this Device',
    'login.no_saved_users': 'No registered accounts found yet. Create your account above!',
    'login.security': 'Protected by End-to-End Encryption & PCI-DSS Shield',

    // Dashboard Internal
    'dash.welcome': 'System Control Center',
    'dash.subwelcome': 'Real-time monitoring for cloud infrastructure and backups',
    'dash.status': 'Cloud Protection Active',
    'dash.storage_used': 'Vault Storage Used',
    'dash.active_jobs': 'Active Migration Jobs',
    'dash.monthly_cost': 'Current Monthly Cost',
    'dash.recent_activity': 'Recent Cloud Activities',
  },
  pt: {
    // Navigation & Public Header
    'nav.overview': 'Visão Geral',
    'nav.assessment': 'Diagnóstico Grátis',
    'nav.dashboard': 'Painel de Controle',
    'nav.migration': 'Motor de Migração',
    'nav.workspace': 'Espaço Seguro',
    'nav.cost': 'Controle de Custos',
    'nav.learning': 'Centro de Aprendizado',
    'nav.copilot': 'Co-Piloto IA',
    'nav.billing': 'Planos e Preços',
    'nav.settings': 'Equipe e Ajustes',
    'nav.partner': 'Portal MSP',
    'header.features': 'Recursos & Pilares',
    'header.case': 'Caso de Sucesso',
    'header.pricing': 'Planos & Preços',
    'header.partner': 'Parceiros MSP',
    'header.login': 'Entrar na Plataforma',
    'header.dashboard': 'Ir para Painel',
    'header.free_scan': 'Scan Grátis',
    'header.logout': 'Sair',
    'topbar.cmdK': 'Buscar ou pressione Cmd+K',
    'topbar.notifications': 'Notificações',
    'topbar.status': 'Todos os Sistemas Operacionais',
    'cmd.title': 'Paleta de Comandos',
    'cmd.placeholder': 'Digite um comando ou busque uma página...',

    // Common
    'common.save': 'Salvar Alterações',
    'common.cancel': 'Cancelar',
    'common.active': 'Ativo',
    'common.secured': 'Protegido',
    'common.region': 'Região',
    'common.language': 'Idioma',
    'common.currency': 'Moeda',
    'common.learnMore': 'Saiba Mais',
    'common.getStarted': 'Comece Gratuitamente',
    'common.explore': 'Explorar Painel',
    'common.contactSupport': 'Falar com Suporte 24/7',

    // Landing Page
    'announcement.text': 'Novo Pacote de Setor: Cloud Essentials para Alimentos & Varejo ativo para supermercados e restaurantes!',
    'announcement.action': 'Fazer Scan Grátis',
    'hero.badge': 'OS de Nuvem PME para Negócios em Crescimento',
    'hero.title_part1': 'Do Servidor Local à',
    'hero.title_highlight': 'Força na Nuvem',
    'hero.subtitle': 'Migre servidores locais, proteja dados de PDV, automatize backups imutáveis e reduza custos de TI em um único painel intuitivo.',
    'hero.cta_scan': 'Iniciar Scan de Prontidão Grátis',
    'hero.cta_login': 'Acessar Plataforma',
    'hero.security_note': 'Protegido por Criptografia de Ponta a Ponta & Conforme com ISO/SOC2',
    'stat1.value': '3.800+',
    'stat1.label': 'PMEs Ativas na Nuvem',
    'stat2.value': '99,99%',
    'stat2.label': 'Disponibilidade Garantida',
    'stat3.value': '40%',
    'stat3.label': 'Economia Média de Custos de TI',

    'pillars.title': 'Os 4 Pilares do CloudBridge OS',
    'pillars.subtitle': 'Elimine a complexidade técnica e proteja sua operação contra falhas de hardware local.',
    'pillar1.title': 'Servidores & Backup Local na Nuvem',
    'pillar1.desc': 'Transforme servidores físicos antigos e arquivos locais em instâncias seguras e com backup automático.',
    'pillar2.title': 'Proteção de PDV & Sistemas de Loja',
    'pillar2.desc': 'Mantenha backups contínuos de sistemas de caixa, Clover, Toast, balanças e banco de dados fiscal.',
    'pillar3.title': 'Controle Inteligente de Custos',
    'pillar3.desc': 'Sem surpresas na fatura: limites automáticos de gastos e recomendações de redução com IA.',
    'pillar4.title': 'Espaço de Trabalho & Segurança',
    'pillar4.desc': 'Acesso remoto criptografado para funcionários, controle de permissões e cofre de documentos.',

    'calc.title': 'Calculadora de Retorno sobre Investimento (ROI)',
    'calc.subtitle': 'Simule a economia estimada com a migração e proteção da sua empresa na nuvem.',
    'calc.employees': 'Número de Funcionários',
    'calc.locations': 'Unidades / Lojas Físicas',
    'calc.monthly_savings': 'Economia Estimada por Mês',
    'calc.risk_reduction': 'Redução de Risco de Perda de Dados',
    'calc.cta': 'Ver Diagnóstico Detalhado',

    'industry.title': 'Pacotes Específicos por Setor',
    'industry.subtitle': 'Soluções pré-configuradas para o seu segmento de mercado sem necessidade de equipe de TI.',
    
    'case.title': 'História de Sucesso: Mercado & Hortifrúti São José',
    'case.subtitle': 'Como uma rede de 2 lojas protegeu suas vendas diárias de $15.000 e eliminou falhas de servidor local.',
    'case.quote': '"Antes do CloudBridge, vivíamos preocupados com o servidor do caixa travando no sábado. Agora tudo está respaldado na nuvem e acessível do meu celular."',
    'case.author': 'Marcos Oliveira, Proprietário',

    'faq.title': 'Perguntas Frequentes',
    'faq.q1': 'Preciso de um técnico de TI para instalar o CloudBridge OS?',
    'faq.a1': 'Não! O CloudBridge OS foi desenvolvido para ser configurado por proprietários e gerentes sem conhecimento técnico em menos de 15 minutos.',
    'faq.q2': 'O que acontece se a internet da minha loja cair?',
    'faq.a2': 'Nossos agentes locais sincronizam dados offline e enviam automaticamente para a nuvem assim que a conexão é reestabelecida.',
    'faq.q3': 'Meus dados estão seguros e em conformidade?',
    'faq.a3': 'Sim, todos os dados são criptografados com padrões bancários (AES-256) e armazenados em infraestrutura certificada ISO27001 e SOC2.',

    // Login & Registration Modal
    'login.title': 'Acesso ao CloudBridge OS',
    'login.subtitle': 'Cadastre uma nova empresa ou entre em uma conta existente',
    'login.tab_register': 'Criar Nova Conta / Empresa',
    'login.tab_login': 'Já Tenho Conta / Entrar',
    'login.business_type': 'Tipo de Negócio / Setor',
    'login.business_role': 'Cargo / Função',
    'login.demo_label': 'Ou teste com uma empresa de demonstração:',
    'login.owner_name': 'Nome do Dono ou Gerente',
    'login.company_name': 'Nome da Empresa',
    'login.email': 'E-mail Corporativo',
    'login.button_register': 'Criar Minha Conta e Acessar Painel',
    'login.button_login': 'Entrar no Sistema',
    'login.registered_users': 'Contas Cadastradas neste Dispositivo',
    'login.no_saved_users': 'Nenhuma conta cadastrada ainda. Crie sua conta na aba ao lado!',
    'login.security': 'Acesso Protegido por Criptografia de Ponta a Ponta & Shield PCI-DSS',

    // Dashboard Internal
    'dash.welcome': 'Centro de Controle do Sistema',
    'dash.subwelcome': 'Monitoramento em tempo real da infraestrutura e backups na nuvem',
    'dash.status': 'Proteção na Nuvem Ativa',
    'dash.storage_used': 'Armazenamento de Cofrinho Usado',
    'dash.active_jobs': 'Trabalhos de Migração Ativos',
    'dash.monthly_cost': 'Custo Mensal Atual',
    'dash.recent_activity': 'Atividades Recentes na Nuvem',
  },
  es: {
    // Navigation & Public Header
    'nav.overview': 'Visión General',
    'nav.assessment': 'Escaneo Gratuito',
    'nav.dashboard': 'Panel de Control',
    'nav.migration': 'Motor de Migración',
    'nav.workspace': 'Espacio Seguro',
    'nav.cost': 'Control de Costes',
    'nav.learning': 'Centro de Formación',
    'nav.copilot': 'Co-Piloto IA',
    'nav.billing': 'Planes y Precios',
    'nav.settings': 'Equipo y Ajustes',
    'nav.partner': 'Portal MSP',
    'header.features': 'Características y Pilares',
    'header.case': 'Caso de Éxito',
    'header.pricing': 'Planes y Precios',
    'header.partner': 'Socios MSP',
    'header.login': 'Acceder a la Plataforma',
    'header.dashboard': 'Ir al Panel',
    'header.free_scan': 'Escaneo Gratis',
    'header.logout': 'Salir',
    'topbar.cmdK': 'Buscar o presione Cmd+K',
    'topbar.notifications': 'Notificaciones',
    'topbar.status': 'Sistemas Operativos 100%',
    'cmd.title': 'Paleta de Comandos',
    'cmd.placeholder': 'Escriba un comando o busque...',

    // Common
    'common.save': 'Guardar Cambios',
    'common.cancel': 'Cancelar',
    'common.active': 'Activo',
    'common.secured': 'Asegurado',
    'common.region': 'Región',
    'common.language': 'Idioma',
    'common.currency': 'Moneda',
    'common.learnMore': 'Más Información',
    'common.getStarted': 'Empiece Gratis',
    'common.explore': 'Explorar Panel',
    'common.contactSupport': 'Soporte 24/7',

    // Landing Page
    'announcement.text': '¡Nuevo Pack Sectorial: Fundamentos de Nube para Alimentación y Comercio disponible!',
    'announcement.action': 'Escaneo Gratis',
    'hero.badge': 'Nube Empresarial para Pymes en Crecimiento',
    'hero.title_part1': 'De Servidores Locales a la',
    'hero.title_highlight': 'Fortaleza en la Nube',
    'hero.subtitle': 'Migre servidores locales, proteja datos de TPV, automatice copias de seguridad e impulse su negocio sin complicaciones técnicas.',
    'hero.cta_scan': 'Iniciar Escaneo de Preparación Gratis',
    'hero.cta_login': 'Acceder a la Plataforma',
    'hero.security_note': 'Protegido con Cifrado de Extremo a Extremo & Cumple ISO/SOC2',
    'stat1.value': '3.800+',
    'stat1.label': 'Pymes Activas en la Nube',
    'stat2.value': '99,99%',
    'stat2.label': 'Disponibilidad Garantizada',
    'stat3.value': '40%',
    'stat3.label': 'Ahorro Medio en Costes de TI',

    'pillars.title': 'Los 4 Pilares de CloudBridge OS',
    'pillars.subtitle': 'Elimine la complejidad técnica y proteja su negocio contra fallos de hardware local.',
    'pillar1.title': 'Migración de Servidores a la Nube',
    'pillar1.desc': 'Transforme viejos servidores físicos y archivos en instancias seguras en la nube.',
    'pillar2.title': 'Protección de TPV y Sistemas de Tienda',
    'pillar2.desc': 'Mantenga copias de seguridad continuas de cajas registradoras y TPV.',
    'pillar3.title': 'Control Inteligente de Costes',
    'pillar3.desc': 'Sin sorpresas en la factura: límites automáticos de gasto y recomendaciones con IA.',
    'pillar4.title': 'Espacio de Trabajo Seguro',
    'pillar4.desc': 'Acceso remoto cifrado para empleados, control de permisos y bóveda de documentos.',

    'calc.title': 'Calculadora de ROI de la Nube',
    'calc.subtitle': 'Simule el ahorro estimado con la migración a la nube.',
    'calc.employees': 'Número de Empleados',
    'calc.locations': 'Ubicaciones / Tiendas',
    'calc.monthly_savings': 'Ahorro Mensual Estimado',
    'calc.risk_reduction': 'Reducción del Riesgo de Pérdida de Datos',
    'calc.cta': 'Ver Escaneo de Preparación',

    'industry.title': 'Paquetes Especializados por Sector',
    'industry.subtitle': 'Soluciones preconfiguradas para su sector sin necesidad de equipo técnico.',
    
    'case.title': 'Caso de Éxito: Supermercado San José',
    'case.subtitle': 'Cómo una cadena de 2 tiendas protegió sus ventas diarias de $15.000.',
    'case.quote': '"Antes de CloudBridge, vivíamos con miedo a que el servidor del TPV fallara los sábados. Ahora todo está respaldado en la nube."',
    'case.author': 'Marcos Oliveira, Propietario',

    'faq.title': 'Preguntas Frecuentes',
    'faq.q1': '¿Necesito un técnico de TI para instalar CloudBridge OS?',
    'faq.a1': '¡No! CloudBridge OS está diseñado para ser configurado por propietarios sin conocimientos técnicos en menos de 15 minutos.',
    'faq.q2': '¿Qué pasa si se corta la internet en mi tienda?',
    'faq.a2': 'Nuestros agentes locales guardan los datos sin conexión y los sincronizan automáticamente al restablecer la red.',
    'faq.q3': '¿Están mis datos seguros y en regla?',
    'faq.a3': 'Sí, todos los datos están cifrados con AES-256 de nivel bancario y alojados en infraestructura certificada.',

    // Login & Registration Modal
    'login.title': 'Acceso a CloudBridge Enterprise OS',
    'login.subtitle': 'Registre una nueva empresa o acceda a una cuenta existente',
    'login.tab_register': 'Crear Cuenta / Nueva Empresa',
    'login.tab_login': 'Ya Tengo Cuenta / Iniciar Sesión',
    'login.business_type': 'Tipo de Negocio / Sector',
    'login.business_role': 'Cargo / Función',
    'login.demo_label': 'O pruebe con una cuenta de demostración:',
    'login.owner_name': 'Nombre del Propietario o Gerente',
    'login.company_name': 'Nombre de la Empresa',
    'login.email': 'Correo Corporativo',
    'login.button_register': 'Crear Mi Cuenta y Acceder al Panel',
    'login.button_login': 'Entrar al Sistema',
    'login.registered_users': 'Cuentas Guardadas en este Dispositivo',
    'login.no_saved_users': 'Aún no hay cuentas registradas. ¡Cree su cuenta en la pestaña superior!',
    'login.security': 'Protegido por Cifrado de Extremo a Extremo & Shield PCI-DSS',

    // Dashboard Internal
    'dash.welcome': 'Centro de Control del Sistema',
    'dash.subwelcome': 'Monitoreo en tiempo real de infraestructura y copias de seguridad en la nube',
    'dash.status': 'Protección en la Nube Activa',
    'dash.storage_used': 'Almacenamiento de Bóveda Usado',
    'dash.active_jobs': 'Tareas de Migración Activas',
    'dash.monthly_cost': 'Coste Mensual Actual',
    'dash.recent_activity': 'Actividades Recientes en la Nube',
  },
  de: {
    // Navigation & Public Header
    'nav.overview': 'Übersicht',
    'nav.assessment': 'Kostenloser Scan',
    'nav.dashboard': 'Dashboard',
    'nav.migration': 'Migrations-Engine',
    'nav.workspace': 'Sicherer Tresor',
    'nav.cost': 'Kostenkontrolle',
    'nav.learning': 'Schulungszentrum',
    'nav.copilot': 'KI-Co-Pilot',
    'nav.billing': 'Tarife & Preise',
    'nav.settings': 'Team & Einstellungen',
    'nav.partner': 'MSP-Portal',
    'header.features': 'Funktionen & Säulen',
    'header.case': 'Erfolgsgeschichte',
    'header.pricing': 'Tarife & Preise',
    'header.partner': 'MSP-Partner',
    'header.login': 'Anmelden',
    'header.dashboard': 'Zum Dashboard',
    'header.free_scan': 'Kostenloser Scan',
    'header.logout': 'Abmelden',
    'topbar.cmdK': 'Suchen mit Cmd+K',
    'topbar.notifications': 'Benachrichtigungen',
    'topbar.status': 'Alle Systeme Betriebsbereit',
    'cmd.title': 'Befehlspalette',
    'cmd.placeholder': 'Befehl eingeben oder Seite suchen...',

    // Common
    'common.save': 'Änderungen Speichern',
    'common.cancel': 'Abbrechen',
    'common.active': 'Aktiv',
    'common.secured': 'Gesichert',
    'common.region': 'Region',
    'common.language': 'Sprache',
    'common.currency': 'Währung',
    'common.learnMore': 'Mehr Erfahren',
    'common.getStarted': 'Kostenlos Starten',
    'common.explore': 'Dashboard Öffnen',
    'common.contactSupport': '24/7 Support Kontaktieren',

    // Landing Page
    'announcement.text': 'Neues Branchenpaket: Food Retail Cloud Essentials ist live für Supermärkte & Gastronomie!',
    'announcement.action': 'Kostenlosen Scan Starten',
    'hero.badge': 'KMU Cloud-Betriebssystem für wachsende Unternehmen',
    'hero.title_part1': 'Vom lokalen Server zur',
    'hero.title_highlight': 'Stärke in der Cloud',
    'hero.subtitle': 'Migrieren Sie lokale Server, sichern Sie POS-Systeme und automatisieren Sie Backups in einer einfachen Steuerung.',
    'hero.cta_scan': 'Kostenlosen Bereitschaftsscan Starten',
    'hero.cta_login': 'Plattform Öffnen',
    'hero.security_note': 'Gesichert mit Ende-zu-Ende-Verschlüsselung & ISO/SOC2 Konform',
    'stat1.value': '3.800+',
    'stat1.label': 'Aktive KMUs in der Cloud',
    'stat2.value': '99,99%',
    'stat2.label': 'Garantierte Verfügbarkeit',
    'stat3.value': '40%',
    'stat3.label': 'Durchschnittliche IT-Kostenersparnis',

    'pillars.title': 'Die 4 Säulen von CloudBridge OS',
    'pillars.subtitle': 'Beseitigen Sie technische Komplexität und schützen Sie Ihr Unternehmen vor Hardwareausfällen.',
    'pillar1.title': 'Cloud-Migration lokaler Server',
    'pillar1.desc': 'Verwandeln Sie alte lokale Server in sichere Cloud-Instanzen mit automatischem Backup.',
    'pillar2.title': 'POS- & Filialsystem-Schutz',
    'pillar2.desc': 'Sichern Sie Kassensysteme und Finanzdatenbanken kontinuierlich.',
    'pillar3.title': 'Intelligente Kostenkontrolle',
    'pillar3.desc': 'Keine überraschenden Rechnungen: automatische Ausgabenlimits und KI-Empfehlungen.',
    'pillar4.title': 'Sicherer Team-Arbeitsbereich',
    'pillar4.desc': 'Verschlüsselter Fernzugriff für Mitarbeiter, Rechteverwaltung und Dokumententresor.',

    'calc.title': 'Interaktiver Cloud ROI-Rechner',
    'calc.subtitle': 'Simulieren Sie Ihre geschätzten Einsparungen mit der Cloud-Migration.',
    'calc.employees': 'Anzahl der Mitarbeiter',
    'calc.locations': 'Standorte / Filialen',
    'calc.monthly_savings': 'Geschätzte Monatliche Ersparnis',
    'calc.risk_reduction': 'Risikoreduzierung von Datenverlust',
    'calc.cta': 'Bereitschaftsscan Anzeigen',

    'industry.title': 'Branchenspezifische Pakete',
    'industry.subtitle': 'Vorkonfigurierte Cloud-Setups für Ihre Branche ohne IT-Aufwand.',
    
    'case.title': 'Erfolgsgeschichte: Valley Fresh Market',
    'case.subtitle': 'Wie ein Supermarkt mit 2 Filialen tägliche Umsätze von $15.000 sicherte.',
    'case.quote': '"Vor CloudBridge hatten wir samstags immer Angst vor Serverausfällen. Jetzt ist alles in der Cloud gesichert."',
    'case.author': 'Marcus Vance, Inhaber',

    'faq.title': 'Häufig Gestellte Fragen',
    'faq.q1': 'Brauche ich einen IT-Techniker für die Installation?',
    'faq.a1': 'Nein! CloudBridge OS ist so konzipiert, dass Geschäftsinhaber es in unter 15 Minuten einrichten können.',
    'faq.q2': 'Was passiert, wenn mein Internet ausfällt?',
    'faq.a2': 'Unsere lokalen Agenten speichern Daten offline und synchronisieren automatisch, sobald die Verbindung wiederhergestellt ist.',
    'faq.q3': 'Sind meine Daten sicher und konform?',
    'faq.a3': 'Ja, alle Daten werden mit AES-256 verschlüsselt und in ISO27001 & SOC2 zertifizierten Rechenzentren gehostet.',

    // Login & Registration Modal
    'login.title': 'Anmelden bei CloudBridge Enterprise OS',
    'login.subtitle': 'Neues Unternehmen registrieren oder bei bestehendem Konto anmelden',
    'login.tab_register': 'Konto Erstellen / Neues Unternehmen',
    'login.tab_login': 'Konto Vorhanden / Anmelden',
    'login.business_type': 'Unternehmensbranche',
    'login.business_role': 'Rolle / Position',
    'login.demo_label': 'Oder mit einem Demo-Konto testen:',
    'login.owner_name': 'Name des Inhabers oder Managers',
    'login.company_name': 'Unternehmensname',
    'login.email': 'Geschäftliche E-Mail',
    'login.button_register': 'Konto Erstellen & OS Öffnen',
    'login.button_login': 'Im System Anmelden',
    'login.registered_users': 'Gespeicherte Konten auf diesem Gerät',
    'login.no_saved_users': 'Noch keine Konten registriert. Erstellen Sie oben Ihr Konto!',
    'login.security': 'Geschützt durch Ende-zu-Ende-Verschlüsselung & PCI-DSS Shield',

    // Dashboard Internal
    'dash.welcome': 'System-Steuerungszentrum',
    'dash.subwelcome': 'Echtzeit-Überwachung der Cloud-Infrastruktur und Backups',
    'dash.status': 'Cloud-Schutz Aktiv',
    'dash.storage_used': 'Tresor-Speicher Belegt',
    'dash.active_jobs': 'Aktive Migrationsaufträge',
    'dash.monthly_cost': 'Aktuelle Monatliche Kosten',
    'dash.recent_activity': 'Neueste Cloud-Aktivitäten',
  }
};

const I18nContext = createContext<I18nContextType | undefined>(undefined);

export const I18nProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('pt'); // default to PT or EN as appropriate
  const [currency] = useState<Currency>('USD'); // Currency is strictly USD for everyone
  const [region, setRegion] = useState<Region>('us-east-1');

  const setCurrency = () => {}; // No-op: currency is strictly USD

  const formatCurrency = (amountUSD: number): string => {
    const formatted = amountUSD.toLocaleString(language === 'pt' ? 'pt-BR' : language === 'de' ? 'de-DE' : language === 'es' ? 'es-ES' : 'en-US', {
      minimumFractionDigits: amountUSD % 1 === 0 ? 0 : 2,
      maximumFractionDigits: 2,
    });

    return `$${formatted}`;
  };

  const t = (key: string): string => {
    return translations[language]?.[key] || translations.en[key] || key;
  };

  return (
    <I18nContext.Provider
      value={{
        language,
        setLanguage,
        currency,
        setCurrency,
        region,
        setRegion,
        formatCurrency,
        t,
      }}
    >
      {children}
    </I18nContext.Provider>
  );
};

export const useI18n = () => {
  const context = useContext(I18nContext);
  if (!context) {
    throw new Error('useI18n must be used within an I18nProvider');
  }
  return context;
};
