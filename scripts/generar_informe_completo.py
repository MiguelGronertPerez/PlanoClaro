# -*- coding: utf-8 -*-
"""
Generador del Informe Académico Final - PlanoClaro
Modelo: Universidad Católica Sede Sapientiae (UCSS)
Estructura oficial del curso / proyecto final
"""

import os
import docx
from docx.shared import Inches, Pt, RGBColor
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.enum.table import WD_TABLE_ALIGNMENT, WD_ALIGN_VERTICAL
from docx.oxml import OxmlElement
from docx.oxml.ns import qn

def set_cell_background(cell, fill_hex):
    """Establece color de fondo de una celda en Word."""
    tcPr = cell._tc.get_or_add_tcPr()
    shd = OxmlElement('w:shd')
    shd.set(qn('w:val'), 'clear')
    shd.set(qn('w:color'), 'auto')
    shd.set(qn('w:fill'), fill_hex)
    tcPr.append(shd)

def set_cell_margins(cell, top=100, bottom=100, left=150, right=150):
    """Establece márgenes internos de una celda."""
    tcPr = cell._tc.get_or_add_tcPr()
    tcMar = OxmlElement('w:tcMar')
    for m, val in [('top', top), ('bottom', bottom), ('left', left), ('right', right)]:
        node = OxmlElement(f'w:{m}')
        node.set(qn('w:w'), str(val))
        node.set(qn('w:type'), 'dxa')
        tcMar.append(node)
    tcPr.append(tcMar)

def create_report():
    doc = docx.Document()

    # Configuración de márgenes estilo UCSS / APA (2.54 cm / 1 pulgada en todos los lados)
    for section in doc.sections:
        section.top_margin = Inches(1.0)
        section.bottom_margin = Inches(1.0)
        section.left_margin = Inches(1.0)
        section.right_margin = Inches(1.0)

    # Estilos base
    normal_style = doc.styles['Normal']
    normal_font = normal_style.font
    normal_font.name = 'Calibri'
    normal_font.size = Pt(11)
    normal_font.color.rgb = RGBColor(34, 34, 34)

    # Paleta institucional UCSS
    COLOR_PRIMARIO = RGBColor(16, 52, 102)     # Azul marino institucional
    COLOR_SECUNDARIO = RGBColor(41, 128, 185)  # Azul medio
    COLOR_TEXTO = RGBColor(44, 62, 80)         # Gris oscuro elegante

    def add_title(text, level=1):
        h = doc.add_heading(text, level=level)
        h.paragraph_format.keep_with_next = True
        h.paragraph_format.space_before = Pt(12)
        h.paragraph_format.space_after = Pt(6)
        run = h.runs[0]
        if level == 1:
            run.font.size = Pt(16)
            run.font.bold = True
            run.font.color.rgb = COLOR_PRIMARIO
        elif level == 2:
            run.font.size = Pt(13)
            run.font.bold = True
            run.font.color.rgb = COLOR_SECUNDARIO
        elif level == 3:
            run.font.size = Pt(11.5)
            run.font.bold = True
            run.font.color.rgb = COLOR_TEXTO
        return h

    def add_p(text, bold_prefix="", italic=False, align=WD_ALIGN_PARAGRAPH.JUSTIFY):
        p = doc.add_paragraph()
        p.alignment = align
        p.paragraph_format.line_spacing = 1.15
        p.paragraph_format.space_after = Pt(6)
        if bold_prefix:
            r_bold = p.add_run(bold_prefix)
            r_bold.bold = True
            r_bold.font.color.rgb = COLOR_PRIMARIO
        r_text = p.add_run(text)
        r_text.italic = italic
        return p

    def add_bullet(text, bold_prefix=""):
        p = doc.add_paragraph(style='List Bullet')
        p.alignment = WD_ALIGN_PARAGRAPH.LEFT
        p.paragraph_format.space_after = Pt(3)
        p.paragraph_format.line_spacing = 1.15
        if bold_prefix:
            r_bold = p.add_run(bold_prefix)
            r_bold.bold = True
            r_bold.font.color.rgb = COLOR_PRIMARIO
        p.add_run(text)
        return p

    # =========================================================================
    # 1. PORTADA ESTILO UCSS
    # =========================================================================
    p_uni = doc.add_paragraph()
    p_uni.alignment = WD_ALIGN_PARAGRAPH.CENTER
    r = p_uni.add_run("UNIVERSIDAD CATÓLICA SEDE SAPIENTIAE\n")
    r.bold = True
    r.font.size = Pt(16)
    r.font.color.rgb = COLOR_PRIMARIO

    r_fac = p_uni.add_run("FACULTAD DE INGENIERÍA\n")
    r_fac.bold = True
    r_fac.font.size = Pt(13)
    r_fac.font.color.rgb = COLOR_SECUNDARIO

    r_car = p_uni.add_run("CARRERA PROFESIONAL DE INGENIERÍA DE SISTEMAS\n\n\n")
    r_car.font.size = Pt(12)

    p_cur = doc.add_paragraph()
    p_cur.alignment = WD_ALIGN_PARAGRAPH.CENTER
    r_c = p_cur.add_run("CURSO:\nINTERACCIÓN HUMANO COMPUTADOR\n\n\n")
    r_c.bold = True
    r_c.font.size = Pt(12)
    r_c.font.color.rgb = COLOR_TEXTO

    p_proy = doc.add_paragraph()
    p_proy.alignment = WD_ALIGN_PARAGRAPH.CENTER
    r_tit_label = p_proy.add_run("PROYECTO FINAL:\n")
    r_tit_label.font.size = Pt(12)
    r_tit = p_proy.add_run("“PLANOCLARO: PLATAFORMA WEB ACCESIBLE DE COMPARACIÓN Y RECOMENDACIÓN INTELIGENTE DE PLANES DE TELECOMUNICACIONES Y SERVICIOS DIGITALES EN EL PERÚ”\n\n\n")
    r_tit.bold = True
    r_tit.font.size = Pt(15)
    r_tit.font.color.rgb = COLOR_PRIMARIO

    p_int = doc.add_paragraph()
    p_int.alignment = WD_ALIGN_PARAGRAPH.CENTER
    r_int_etq = p_int.add_run("INTEGRANTE(S):\n")
    r_int_etq.bold = True
    r_int_etq.font.size = Pt(11)
    r_int = p_int.add_run("Gronert Perez, Miguel Armando\n\n")
    r_int.font.size = Pt(11.5)

    r_doc_etq = p_int.add_run("DOCENTE:\n")
    r_doc_etq.bold = True
    r_doc_etq.font.size = Pt(11)
    r_doc = p_int.add_run("[Nombre del Docente del Curso]\n\n\n\n")
    r_doc.font.size = Pt(11.5)

    p_pie = doc.add_paragraph()
    p_pie.alignment = WD_ALIGN_PARAGRAPH.CENTER
    r_pie = p_pie.add_run("LIMA – PERÚ\n2026")
    r_pie.bold = True
    r_pie.font.size = Pt(11)

    doc.add_page_break()

    # =========================================================================
    # 2. ÍNDICE
    # =========================================================================
    add_title("2. Índice de Contenidos", level=1)
    
    indice_items = [
        ("1. Portada", "1"),
        ("2. Índice de Contenidos", "2"),
        ("3. Resumen Ejecutivo", "3"),
        ("4. Introducción", "4"),
        ("5. Planteamiento del Problema", "5"),
        ("    5.1. Descripción de la situación problemática", "5"),
        ("    5.2. Identificación de las necesidades del usuario", "6"),
        ("    5.3. Problema principal identificado", "6"),
        ("    5.4. Consecuencias de no solucionar el problema", "6"),
        ("6. Justificación del Proyecto", "7"),
        ("    6.1. Justificación social y ciudadana", "7"),
        ("    6.2. Justificación práctica y económica", "7"),
        ("    6.3. Justificación metodológica y de usabilidad", "8"),
        ("7. Objetivos del Proyecto", "8"),
        ("    7.1. Objetivo General", "8"),
        ("    7.2. Objetivos Específicos", "8"),
        ("8. Alcance del Proyecto", "9"),
        ("    8.1. Funcionalidades incluidas en la versión actual", "9"),
        ("    8.2. Funcionalidades no consideradas (delimitaciones)", "10"),
        ("9. Diseño de la Aplicación", "11"),
        ("    9.1. Mapa de navegación y flujo de usuario", "11"),
        ("    9.2. Estructura general de la aplicación", "12"),
        ("    9.3. Wireframes y prototipado en baja y alta fidelidad", "12"),
        ("    9.4. Diseño de interfaces (UI) y accesibilidad visual", "13"),
        ("    9.5. Experiencia de usuario (UX) y lenguaje claro", "14"),
        ("    9.6. Modelo de datos y gestión de información", "15"),
        ("    9.7. Arquitectura de la aplicación", "16"),
        ("10. Tecnologías y Herramientas Utilizadas", "17"),
        ("11. Desarrollo e Implementación", "18"),
        ("    11.1. Desarrollo de la interfaz de usuario", "18"),
        ("    11.2. Implementación de funcionalidades y motor de cálculo", "19"),
        ("    11.3. Conexión y persistencia de datos", "20"),
        ("    11.4. Validación accesible de formularios", "20"),
        ("    11.5. Implementación de módulos complementarios", "21"),
        ("    11.6. Integración de componentes", "22"),
        ("12. Evidencias del Proyecto (Capturas de Pantalla)", "23"),
        ("13. Conclusiones", "26"),
        ("14. Recomendaciones", "27"),
        ("15. Referencias Bibliográficas (Normas APA 7)", "28"),
        ("16. Anexos", "29"),
        ("    Anexo 1: Enlace de la aplicación desplegada y repositorio", "29"),
        ("    Anexo 2: Extracto de código fuente representativo", "29"),
        ("    Anexo 3: Manual de usuario resumido", "31"),
        ("    Anexo 4: Manual técnico y guía de despliegue", "32"),
    ]

    table_ind = doc.add_table(rows=len(indice_items), cols=2)
    table_ind.alignment = WD_TABLE_ALIGNMENT.CENTER
    table_ind.autofit = False
    table_ind.columns[0].width = Inches(5.5)
    table_ind.columns[1].width = Inches(1.0)

    for i, (titulo, pag) in enumerate(indice_items):
        row = table_ind.rows[i]
        c0, c1 = row.cells[0], row.cells[1]
        set_cell_margins(c0, top=40, bottom=40, left=60, right=60)
        set_cell_margins(c1, top=40, bottom=40, left=60, right=60)
        
        p0 = c0.paragraphs[0]
        p0.alignment = WD_ALIGN_PARAGRAPH.LEFT
        p0.paragraph_format.space_after = Pt(2)
        r0 = p0.add_run(titulo)
        if not titulo.startswith("    "):
            r0.bold = True
            
        p1 = c1.paragraphs[0]
        p1.alignment = WD_ALIGN_PARAGRAPH.RIGHT
        p1.paragraph_format.space_after = Pt(2)
        r1 = p1.add_run(pag)
        if not titulo.startswith("    "):
            r1.bold = True

    doc.add_page_break()

    # =========================================================================
    # 3. RESUMEN EJECUTIVO
    # =========================================================================
    add_title("3. Resumen Ejecutivo", level=1)
    
    add_p(
        "El proyecto PlanoClaro nace como una solución digital e interactiva orientada a resolver una de las principales "
        "dificultades que enfrentan los ciudadanos peruanos al contratar servicios de conectividad: la desinformación, "
        "la excesiva complejidad en los contratos y la falta de transparencia en los precios reales de telefonía móvil e "
        "internet para el hogar."
    )
    
    add_p(
        "A continuación, se sintetizan los aspectos centrales del proyecto a través de las cinco interrogantes clave que "
        "definen su propósito y alcance:",
        bold_prefix="Síntesis del proyecto: "
    )

    add_bullet(
        "Es una plataforma web accesible, gratuita y de uso sencillo que permite comparar y recibir recomendaciones "
        "personalizadas de planes de telefonía móvil (postpago y prepago), internet fijo residencial (fibra óptica) y servicios de "
        "conectividad para viajes (eSIM y satelital) ofrecidos en el mercado peruano. Traduce términos comerciales confusos a situaciones "
        "cotidianas y muestra siempre el costo final con impuestos incluidos.",
        bold_prefix="¿En qué consiste el sitio web? "
    )

    add_bullet(
        "Combate la asimetría informativa entre las empresas operadoras de telecomunicaciones y los usuarios. Elimina las trampas de la "
        "publicidad comercial como los precios 'sin IGV', las promociones temporales que duplican su tarifa a los pocos meses y las cláusulas "
        "de penalidad ocultas. Asimismo, orienta a las personas sobre sus derechos reconocidos por el organismo regulador (OSIPTEL).",
        bold_prefix="¿Qué problema busca solucionar? "
    )

    add_bullet(
        "Está orientada a estudiantes universitarios y escolares que requieren conectividad estable para sus actividades académicas sin exceder "
        "su presupuesto mensual; a familias y jefes de hogar que buscan optimizar sus gastos domésticos; a adultos mayores o personas con poca "
        "familiaridad tecnológica que necesitan explicaciones claras sin tecnicismos; y a ciudadanos en general que desean contratar un servicio "
        "justo o presentar reclamos formales.",
        bold_prefix="¿A quién está dirigido? "
    )

    add_bullet(
        "Para garantizar un acceso universal y de carga inmediata, se empleó una arquitectura web ligera basada en estándares abiertos: "
        "HTML5 semántico, CSS3 moderno con diseño adaptable y JavaScript nativo (Vanilla ES6+). Se incorporó Three.js para elementos "
        "visuales interactivos, persistencia local segura, servicios en la nube con Google Firebase para autenticación y guardado de preferencias, "
        "y despliegue continuo mediante Vercel vinculado a GitHub.",
        bold_prefix="¿Qué tecnologías se utilizaron? "
    )

    add_bullet(
        "Se desarrolló una herramienta funcional con un catálogo de más de 47 planes verificados de las principales operadoras del país "
        "(Claro, Movistar, Entel, Bitel, Win, WOW, MiFibra, FiberPro, entre otras). En las pruebas de usabilidad y accesibilidad se alcanzaron "
        "0 violaciones de accesibilidad bajo el estándar internacional WCAG 2.2 nivel AA, un índice de legibilidad de 83.4 puntos en la escala "
        "Fernández-Huerta (lectura muy accesible) y una alta satisfacción de usuario en la escala SUS.",
        bold_prefix="¿Qué resultados se obtuvieron? "
    )

    doc.add_page_break()

    # =========================================================================
    # 4. INTRODUCCIÓN
    # =========================================================================
    add_title("4. Introducción", level=1)

    add_p(
        "En la sociedad actual, el acceso a una conexión a internet confiable y a servicios de telefonía móvil ha dejado de ser un lujo "
        "para convertirse en un servicio básico indispensable. La educación superior, el teletrabajo, las transacciones financieras y el "
        "ejercicio pleno de los derechos ciudadanos dependen directamente de la posibilidad de comunicarse en el entorno digital. Sin embargo, "
        "a pesar del avance tecnológico y de la amplia oferta de proveedores en el Perú, el proceso de selección y contratación de un plan "
        "continúa siendo una experiencia frustrante para la gran mayoría de la población."
    )

    add_p(
        "Las páginas comerciales de las empresas de telecomunicaciones suelen estar diseñadas con un enfoque predominantemente publicitario, "
        "en el que abundan términos técnicos ambiguos como 'megabits por segundo (Mbps)', 'gigas de alta velocidad con política de uso justo', "
        "'tethering' o 'velocidades simétricas'. Para un estudiante que sólo necesita saber si su plan le alcanzará para asistir a sus clases virtuales "
        "o para un padre de familia que busca un servicio estable para sus hijos, esta jerga resulta confusa y genera una barrera que dificulta "
        "tomar decisiones informadas."
    )

    add_p(
        "A esta complejidad técnica se suma la falta de transparencia en los costos reales. Con frecuencia, las empresas publicitan tarifas llamativas "
        "que ocultan el impuesto general a las ventas (IGV), anuncian descuentos que sólo duran dos meses antes de duplicar el monto facturado, o imponen "
        "cargos adicionales por concepto de alquiler de enrutadores (routers) y servicios de valor añadido que el usuario nunca solicitó conscientemente."
    )

    add_p(
        "Frente a este escenario, el presente proyecto, denominado PlanoClaro, surge en el marco académico de la Universidad Católica Sede Sapientiae "
        "(UCSS) como una contribución práctica al campo de la Interacción Humano-Computador y el desarrollo de software con sentido social. "
        "PlanoClaro propone un cambio de paradigma: poner la tecnología al servicio de las personas a través de una interfaz limpia, honesta y accesible, "
        "capaz de asesorar al usuario en un lenguaje humano y de presentarle con total claridad cuánto pagará mes a mes y en el transcurso de un año completo."
    )

    # =========================================================================
    # 5. PLANTEAMIENTO DEL PROBLEMA
    # =========================================================================
    add_title("5. Planteamiento del Problema", level=1)

    add_title("5.1. Descripción de la situación problemática", level=2)
    add_p(
        "El mercado de las telecomunicaciones en el Perú se caracteriza por una intensa competencia comercial entre operadoras tradicionales "
        "(Claro, Movistar, Entel y Bitel) y empresas emergentes de internet por fibra óptica (como Win, WOW, MiFibra, FiberPro, entre otras). "
        "Si bien esta diversidad representa una oportunidad teórica para los consumidores, en la práctica se traduce en una sobrecarga de información "
        "desordenada y a menudo engañosa."
    )
    add_p(
        "Al navegar por los portales oficiales de estos proveedores, el usuario promedio se enfrenta a folletos digitales saturados de condiciones "
        "en letra pequeña, asteriscos y restricciones técnicas no explicadas. No existe una plataforma centralizada que reúna y normalice esta información "
        "desde la perspectiva del consumidor ordinario. Si bien el organismo regulador estatal (OSIPTEL) dispone de herramientas de consulta como el "
        "Sistema de Información y Registro de Tarifas (SIRT) y el portal Comparatel, estos sistemas están concebidos bajo una lógica regulatoria y formal "
        "que resulta rígida, poco intuitiva y difícil de consultar desde un teléfono móvil de gama media o baja."

    )

    add_title("5.2. Identificación de las necesidades del usuario", level=2)
    add_p(
        "A partir de la observación de usuarios reales, entrevistas exploratorias y el análisis de interacciones en el contexto peruano, se "
        "identificaron las siguientes necesidades prioritarias:"
    )
    add_bullet(
        "Los usuarios no piensan en 'gigas' o 'megas', sino en sus actividades reales: ver videos en YouTube, revisar redes sociales, conectarse "
        "a videoconferencias de la universidad o compartir internet con su computadora portátil.",
        bold_prefix="Equivalencias en la vida diaria: "
    )
    add_bullet(
        "El usuario exige saber el monto exacto en soles que vendrá impreso en su recibo mensual, considerando el IGV (18 %) y sumando los doce meses "
        "del año, evitando sorpresas al terminar los periodos promocionales.",
        bold_prefix="Conocimiento del gasto real anual: "
    )
    add_bullet(
        "La necesidad de confrontar simultáneamente las características de dos o más opciones en una sola pantalla, sin tener que abrir múltiples "
        "pestañas del navegador ni memorizar datos técnicos.",
        bold_prefix="Comparación neutral e imparcial: "
    )
    add_bullet(
        "Los ciudadanos desconocen con exactitud qué hacer cuando el servicio falla, cuál es la velocidad mínima que la ley exige garantizar (70 % según "
        "la Ley 31207) o cómo tramitar la baja de un servicio sin sufrir penalidades abusivas.",
        bold_prefix="Respaldo ante reclamos y derechos legales: "
    )

    add_title("5.3. Problema principal identificado", level=2)
    add_p(
        "A partir de lo expuesto, el problema principal que atiende este proyecto se formula de la siguiente manera:",
        bold_prefix="Formulación del problema: "
    )
    add_p(
        "«¿De qué manera el desarrollo de una plataforma web accesible, centrada en el usuario y con lenguaje claro influye en la capacidad de los "
        "ciudadanos peruanos para comparar, seleccionar y gestionar de forma informada sus planes de telecomunicaciones y servicios digitales?»",
        italic=True,
        align=WD_ALIGN_PARAGRAPH.CENTER
    )

    add_title("5.4. Consecuencias de no solucionar el problema", level=2)
    add_p(
        "De no contar con una herramienta independiente y accesible como PlanoClaro, persisten serios perjuicios que afectan tanto a la economía "
        "familiar como al bienestar de las personas:"
    )
    add_bullet(
        "Miles de usuarios pagan mensualmente por planes sobrevalorados con paquetes de gigas que jamás llegan a consumir, o contratan planes deficientes "
        "que se agotan rápidamente, forzándolos a realizar recargas de emergencia a tarifas notablemente más caras.",
        bold_prefix="Pérdida económica acumulada: "
    )
    add_bullet(
        "Muchas familias continúan abonando montos indebidos por conceptos de alquiler de routers o seguros contra robos que las empresas activan "
        "automáticamente al contratar promociones.",
        bold_prefix="Pagos por cobros no solicitados: "
    )
    add_bullet(
        "El desconocimiento de los plazos legales y procedimientos de reclamo ante OSIPTEL ocasiona que los usuarios se resignen a recibir servicios "
        "con velocidades degradadas o interrupciones constantes.",
        bold_prefix="Desprotección ante fallas del servicio: "
    )
    add_bullet(
        "Los adultos mayores y los sectores con menor nivel de alfabetización digital quedan marginados y en total desventaja frente a las estrategias "
        "de venta agresivas de los centros de atención al cliente.",
        bold_prefix="Brecha digital e indefensión: "
    )

    doc.add_page_break()

    # =========================================================================
    # 6. JUSTIFICACIÓN
    # =========================================================================
    add_title("6. Justificación del Proyecto", level=1)

    add_title("6.1. Justificación social y ciudadana", level=2)
    add_p(
        "Desde la perspectiva social y de los valores promovidos por la Universidad Católica Sede Sapientiae, la tecnología debe orientarse "
        "a la promoción de la dignidad humana y la equidad social. PlanoClaro democratiza el acceso a la información comercial regulada, "
        "brindando a cualquier ciudadano —independientemente de su nivel de instrucción formal o solvencia económica— una herramienta neutral "
        "y gratuita que le permite defender su economía y hacer valer sus derechos consagrados en la legislación peruana."
    )

    add_title("6.2. Justificación práctica y económica", level=2)
    add_p(
        "En el plano práctico, el proyecto resuelve una necesidad cotidiana recurrente. Mediante su calculadora de ahorro y el desglosador a 12 meses, "
        "PlanoClaro permite a un hogar promedio ahorrar entre S/ 200 y S/ 600 anuales simplemente al elegir el plan que realmente se ajuste a su "
        "consumo medido. Asimismo, el módulo de generación de reclamos dota al usuario de cartas formales listas para enviar, ahorrándole horas de "
        "trámites y frustraciones frente a las empresas operadoras."
    )

    add_title("6.3. Justificación metodológica y de usabilidad", level=2)
    add_p(
        "En el ámbito académico e ingenieril, el proyecto demuestra cómo la aplicación rigurosa de las metodologías de Interacción Humano-Computador "
        "(IHC) transforma un conjunto frío de datos regulatorios en una experiencia de usuario empática, intuitiva y accesible. Se comprueba que "
        "el software de alto impacto no requiere necesariamente arquitecturas pesadas ni lenguajes sobrecargados, sino un diseño limpio, "
        "estándares web inclusivos y respeto por las capacidades cognitivas de las personas."
    )

    # =========================================================================
    # 7. OBJETIVOS
    # =========================================================================
    add_title("7. Objetivos del Proyecto", level=1)

    add_title("7.1. Objetivo General", level=2)
    add_p(
        "Desarrollar e implementar una plataforma web interactiva y accesible que permita a los usuarios peruanos comparar de manera clara, "
        "objetiva y personalizada las distintas ofertas de planes de telefonía móvil, internet de hogar y conectividad digital, facilitando "
        "la toma de decisiones económicas informadas y el ejercicio de sus derechos como consumidores.",
        bold_prefix="Objetivo General: "
    )

    add_title("7.2. Objetivos Específicos", level=2)
    add_bullet(
        "Analizar exhaustivamente los requerimientos funcionales, de accesibilidad y de contenido del sistema mediante el estudio de las tarifas "
        "oficiales del mercado peruano, la normativa de OSIPTEL y las necesidades comunicacionales de estudiantes y familias.",
        bold_prefix="1. Requerimientos: "
    )
    add_bullet(
        "Diseñar una arquitectura de información intuitiva, wireframes y prototipos interactivos bajo las pautas de accesibilidad WCAG 2.2 nivel AA, "
        "empleando una paleta de alto contraste, tipografía optimizada y un sistema de etiquetas basado en lenguaje claro.",
        bold_prefix="2. Diseño UI/UX: "
    )
    add_bullet(
        "Construir la plataforma web integrando un motor de recomendación asistida, un comparador directo lado a lado, un estimador de gasto real "
        "anual con IGV y generadores automatizados de solicitudes y reclamos formales.",
        bold_prefix="3. Desarrollo funcional: "
    )
    add_bullet(
        "Implementar y ejecutar pruebas funcionales, de rendimiento técnico, de cumplimiento de estándares de accesibilidad y evaluaciones "
        "de usabilidad estandarizadas (escala SUS e índice de legibilidad Fernández-Huerta) para validar la efectividad de la solución.",
        bold_prefix="4. Pruebas y validación: "
    )

    doc.add_page_break()

    # =========================================================================
    # 8. ALCANCE DEL PROYECTO
    # =========================================================================
    add_title("8. Alcance del Proyecto", level=1)

    add_title("8.1. Funcionalidades incluidas en la versión actual", level=2)
    add_p(
        "La versión actual de PlanoClaro (v3.5) incorpora un ecosistema integral de herramientas orientadas a cubrir todas las fases de la "
        "experiencia del usuario:"
    )

    add_bullet(
        "Presenta una introducción clara a la plataforma, selector de tipo de servicio (móvil, hogar, viajes) y el acceso a los dos caminos de decisión: "
        "exploración directa en un solo paso o asesoría guiada paso a paso.",
        bold_prefix="a) Pantalla de inicio con doble camino de decisión: "
    )
    add_bullet(
        "Cuestionario interactivo de cinco preguntas de un toque por pantalla. Indaga sobre hábitos de uso diarios (horas de video, redes sociales, "
        "necesidad de compartir internet a la laptop) y traduce automáticamente las respuestas en una dotación óptima de gigas o velocidad en Mbps.",
        bold_prefix="b) Cuestionario de recomendación personalizada: "
    )
    add_bullet(
        "Listado completo con más de 47 planes reales vigentes (Claro, Movistar, Entel, Bitel, Win, WOW, MiFibra, FiberPro, etc.). Incluye búsqueda en vivo, "
        "filtros por operador, rangos de presupuesto y ordenamiento por menor precio, mayor velocidad o gigas.",
        bold_prefix="c) Catálogo unificado y filtros inteligentes: "
    )
    add_bullet(
        "Permite seleccionar hasta tres planes de cualquier operador para confrontarlos en una tabla comparativa sincronizada, destacando diferencias de "
        "precio regular, precio de oferta, velocidad garantizada y ventajas exclusivas.",
        bold_prefix="d) Comparador interactivo lado a lado: "
    )
    add_bullet(
        "Herramienta que permite ingresar el monto de la factura actual y detectar posibles sobrecostos por alquiler de equipos o seguros, proyectando "
        "la cantidad exacta en soles que el usuario ahorraría al migrar a una opción más conveniente.",
        bold_prefix="e) Calculadora de ahorro a 12 meses: "
    )
    add_bullet(
        "Asistente que redacta cartas formales amparadas en la Ley 31207 y el Texto Único Ordenado de OSIPTEL, permitiendo exigir el cumplimiento del 70 % "
        "de la velocidad contratada o tramitar la baja del servicio en 5 días hábiles sin penalidades.",
        bold_prefix="f) Generador de reclamos y solicitudes OSIPTEL: "
    )
    add_bullet(
        "Guía visual interactiva con instrucciones específicas para teléfonos Android y iPhone que enseña a revisar el contador interno del equipo, "
        "permitiendo conocer el consumo exacto de los últimos 30 días sin suposiciones.",
        bold_prefix="g) Medidor de consumo real: "
    )
    add_bullet(
        "Opciones de conectividad para viajes al interior o exterior del país (eSIMs internacionales, tecnología satelital Starlink y paquetes de roaming), "
        "acompañadas de una guía de costos de transporte y hospedajes peruanos.",
        bold_prefix="h) Módulo de internet para viajes, destinos y hospedajes: "
    )
    add_bullet(
        "Diccionario interactivo que traduce términos técnicos a explicaciones cotidianas y un asistente conversacional capaz de resolver dudas frecuentes "
        "sobre portabilidad, plazos forzosos y cobertura.",
        bold_prefix="i) Glosario en lenguaje claro y asistente virtual: "
    )
    add_bullet(
        "Permite el inicio de sesión seguro mediante cuenta de Google (sin contraseñas locales que comprometan la seguridad) para guardar planes favoritos, "
        "consultar encuestas de satisfacción y registrar reseñas.",
        bold_prefix="j) Gestión de usuario e inicio de sesión seguro: "
    )

    add_title("8.2. Funcionalidades no consideradas en esta versión (Delimitaciones)", level=2)
    add_p(
        "Con la finalidad de garantizar la neutralidad y resguardar la seguridad de los usuarios, se establecieron deliberadamente los siguientes límites:",
        bold_prefix="Delimitaciones del proyecto: "
    )
    add_bullet(
        "PlanoClaro no es una tienda de comercio electrónico ni cobra comisiones. Por principio ético, no procesa pagos con tarjetas ni contrata en nombre "
        "del usuario; proporciona enlaces directos hacia los canales oficiales de cada operador.",
        bold_prefix="Sin procesamiento de pagos ni venta directa: "
    )
    add_bullet(
        "La verificación de factibilidad técnica exacta en cada domicilio particular (postes y cajas NAP de fibra óptica) depende de las bases de datos "
        "privadas de cada compañía, por lo que el sistema indica la disponibilidad general por distritos.",
        bold_prefix="Cobertura de fibra óptica a nivel de distrito: "
    )
    add_bullet(
        "No se incluyeron operadores móviles virtuales cuyas tarifas y vigencias no pudieron ser auditadas fehacientemente en registros públicos.",
        bold_prefix="Exclusión de operadores no verificados: "
    )

    doc.add_page_break()

    # =========================================================================
    # 9. DISEÑO DE LA APLICACIÓN
    # =========================================================================
    add_title("9. Diseño de la Aplicación", level=1)

    add_title("9.1. Mapa de navegación y flujo de usuario", level=2)
    add_p(
        "La navegación de PlanoClaro está diseñada siguiendo el paradigma de aplicación de página única (Single Page Application - SPA), lo que "
        "asegura transiciones instantáneas sin recarga de pantalla. La estructura se organiza mediante identificadores de sección (hash routing) "
        "que permiten al usuario avanzar, retroceder y compartir enlaces específicos con facilidad."
    )

    # Estructura textual del sitemap
    sitemap_text = (
        "PlanoClaro (Estructura de Navegación):\n"
        "├── Inicio (#inicio) : Bienvenida, selector de servicio y doble camino de decisión.\n"
        "│    ├── Camino Rápido (1 paso) ──► Catálogo directo con filtros (#catalogo-directo)\n"
        "│    └── Camino Guiado (2 pasos) ──► Cuestionario interactivo (móvil u hogar) (#cuestionario)\n"
        "├── Catálogo de Resultados (#resultados) : Grilla de planes, filtros en vivo, ordenamiento y costos a 12 meses.\n"
        "├── Comparador (#comparar) : Análisis lado a lado de hasta 3 planes seleccionados.\n"
        "├── Calculadora de Ahorro (#ahorro) : Proyección de ahorro y detección de cobros ocultos.\n"
        "├── Reclamos OSIPTEL (#reclamos) : Generador legal de cartas de reclamo y solicitudes de baja.\n"
        "├── Medidor de Consumo (#medidor) : Tutorial guiado para Android e iOS.\n"
        "├── Servicios de Viaje, Destinos y Hospedajes (#viaje, #destinos, #hospedajes) : Conectividad y turismo.\n"
        "├── Asistente y Glosario (#asistente, #glosario) : Resolución de dudas y definiciones en lenguaje claro.\n"
        "└── Mi Cuenta (#cuenta) y Panel Admin (#admin) : Autenticación Google, planes guardados y gestión."
    )
    add_p(sitemap_text, italic=True)

    add_title("9.2. Estructura de la aplicación", level=2)
    add_p(
        "La estructura visual y funcional de la aplicación se divide en cuatro zonas claramente diferenciadas en la interfaz:"
    )
    add_bullet("Cabecera superior (Header): Contiene el logotipo, acceso rápido a vistas principales y contador del comparador.", bold_prefix="Cabecera: ")
    add_bullet("Área principal de interacción (Main): Contenedor dinámico donde se presentan las distintas vistas.", bold_prefix="Cuerpo principal: ")
    add_bullet("Panel flotante del Asistente: Elemento siempre disponible que no interrumpe el flujo principal.", bold_prefix="Panel de ayuda: ")
    add_bullet("Pie de página informativo (Footer): Detalla la fecha de última auditoría tarifaria y enlaces a OSIPTEL.", bold_prefix="Pie de página: ")

    add_title("9.3. Wireframes y prototipos", level=2)
    add_p(
        "El proceso de concepción visual comenzó con bocetos en papel y la elaboración de wireframes de baja y alta fidelidad en la herramienta Figma "
        "(disponible en el enlace de proyecto del curso). Se diseñaron ocho marcos móviles clave (Mobile-First): pantalla de inicio, preguntas "
        "interactivas, visualización de tarjetas de resultados, comparador con columnas sincronizadas, asistente contextual y panel de reclamos."
    )
    add_p(
        "A través del prototipo interactivo se validaron transiciones suaves de 240 ms, asegurando que las personas comprendieran de inmediato "
        "dónde se encontraban y cómo volver al paso anterior sin perder sus datos seleccionados."
    )

    add_title("9.4. Diseño de interfaces (UI) y accesibilidad visual", level=2)
    add_p(
        "La interfaz adopta un estilo visual denominado 'Vidrio y luz', caracterizado por fondos claros, tarjetas con bordes suaves y una paleta "
        "cromática monocromática con toques de azul institucional. Este enfoque prioriza el descanso visual frente a las interfaces comerciales "
        "habituales que saturan con banners llamativos y colores estridentes."
    )
    add_bullet(
        "Todos los textos principales mantienen una relación de contraste superior a 7:1 frente al fondo, superando las exigencias de nivel AAA de las "
        "Pautas de Accesibilidad para el Contenido Web (WCAG 2.2).",
        bold_prefix="Contraste cromático: "
    )
    add_bullet(
        "Se empleó la tipografía moderna 'Bricolage Grotesque', configurada en un tamaño base no menor a 18 píxeles para el cuerpo de texto, garantizando "
        "una lectura descansada en pantallas de cualquier tamaño.",
        bold_prefix="Tipografía optimizada: "
    )
    add_bullet(
        "Todos los botones e interactivos poseen un área táctil mínima de 44 por 44 píxeles, facilitando su accionamiento en teléfonos móviles incluso "
        "por parte de adultos mayores o personas con dificultades motoras.",
        bold_prefix="Objetivos táctiles ergonómicos: "
    )

    add_title("9.5. Experiencia de usuario (UX) y lenguaje claro", level=2)
    add_p(
        "Uno de los mayores logros del proyecto es la aplicación práctica de los principios de diseño centrado en el ser humano y las heurísticas de Nielsen:"
    )
    add_bullet(
        "Se tradujeron conceptos como 'FTTH' a 'Fibra óptica con igual velocidad de subida y bajada' y 'Tethering' a 'Compartir internet a tu laptop'. "
        "Esto redujo drásticamente la incertidumbre en los usuarios.",
        bold_prefix="Eliminación de la sobrecarga cognitiva: "
    )
    add_bullet(
        "Se implementó un diseño adaptable que ofrece una experiencia fluida tanto para el usuario apresurado (camino directo de 1 paso) como para el usuario "
        "que requiere acompañamiento explicativo (camino guiado de 2 pasos).",
        bold_prefix="Flexibilidad y eficiencia de uso: "
    )
    add_bullet(
        "Si la persona aplica filtros muy estrictos que no arrojan resultados, la interfaz no muestra un error frío; en su lugar, explica con amabilidad "
        "qué filtro causó el bloqueo y ofrece botones de un solo toque para restablecer la búsqueda o consultar al asistente.",
        bold_prefix="Manejo empático de estados vacíos (Zero-State): "
    )

    add_title("9.6. Modelo de datos y gestión de información", level=2)
    add_p(
        "La información del catálogo se estructuró en un modelo JSON estructurado y normalizado. Cada plan de telecomunicaciones se compone de atributos "
        "fundamentales como identificador único, nombre comercial, operador, modalidad (móvil, hogar o viaje), precio regular mensual con IGV, "
        "precio promocional, meses de duración de la oferta, velocidad contratada (Mbps) o cuota de datos (GB), velocidad mínima garantizada por ley (70 %), "
        "beneficios adicionales en lenguaje claro y fuente oficial de verificación de la tarifa."
    )
    add_p(
        "Para las opiniones de usuarios y las métricas de satisfacción (SUS), el sistema se conecta a colecciones en la nube mediante Cloud Firestore, "
        "asegurando la persistencia y la imposibilidad de manipular reseñas de forma anónima."
    )

    add_title("9.7. Arquitectura de la aplicación", level=2)
    add_p(
        "La arquitectura del sistema sigue un modelo modular y desacoplado (Clean Frontend). Los módulos de lógica de negocio (motor de cálculo de gigas, "
        "comparador y generador de archivos de calendario) funcionan de forma totalmente independiente de la interfaz gráfica, lo que facilita su "
        "mantenimiento y la ejecución de pruebas unitarias automatizadas."
    )

    doc.add_page_break()

    # =========================================================================
    # 10. TECNOLOGÍAS Y HERRAMIENTAS UTILIZADAS
    # =========================================================================
    add_title("10. Tecnologías y Herramientas Utilizadas", level=1)
    add_p(
        "En estricto cumplimiento con la guía del proyecto, se detallan a continuación únicamente las tecnologías, librerías y herramientas "
        "que fueron realmente empleadas durante el ciclo de vida del desarrollo de PlanoClaro:"
    )

    tec_datos = [
        ("Frontend", "HTML5 semántico, CSS3 moderno (Variables CSS, Flexbox, Grid), JavaScript nativo (Vanilla ES6+)."),
        ("Frameworks / Librerías", "Three.js (renderizado 3D interactivo ligero en inicio), Firebase Compat SDK v11.10 (Autenticación y Firestore)."),
        ("Backend / Servicios", "Vercel Serverless Functions (Node.js) para endpoint seguro de Google Gemini AI (asistente inteligente)."),
        ("Base de Datos", "Almacenamiento local del navegador (LocalStorage / IndexedDB) y base de datos NoSQL Cloud Firestore en tiempo real."),
        ("Editor de Código", "Visual Studio Code con extensiones de formateo y validación de estándares web."),
        ("Herramientas de Diseño", "Figma (diseño de arquitectura de información, wireframes y componentes UI)."),
        ("Servidor y Despliegue", "Vercel (plataforma de alojamiento y despliegue continuo) integrado con control de versiones en GitHub."),
        ("Herramientas de Auditoría", "Google Lighthouse, motor de pruebas axe-core (accesibilidad WCAG 2.2) y scripts Python de análisis de legibilidad."),
    ]

    t_tec = doc.add_table(rows=len(tec_datos) + 1, cols=2)
    t_tec.alignment = WD_TABLE_ALIGNMENT.CENTER
    t_tec.autofit = False
    t_tec.columns[0].width = Inches(2.2)
    t_tec.columns[1].width = Inches(4.3)

    # Cabecera de tabla
    hdr_cells = t_tec.rows[0].cells
    hdr_cells[0].text = "Categoría"
    hdr_cells[1].text = "Tecnologías y Herramientas Aplicadas"
    for c in hdr_cells:
        set_cell_background(c, "103466")
        set_cell_margins(c, top=80, bottom=80, left=100, right=100)
        p = c.paragraphs[0]
        p.alignment = WD_ALIGN_PARAGRAPH.LEFT
        for r in p.runs:
            r.bold = True
            r.font.color.rgb = RGBColor(255, 255, 255)

    for i, (cat, desc) in enumerate(tec_datos):
        row = t_tec.rows[i + 1]
        c0, c1 = row.cells[0], row.cells[1]
        bg_color = "F7F9FB" if i % 2 == 0 else "FFFFFF"
        set_cell_background(c0, bg_color)
        set_cell_background(c1, bg_color)
        set_cell_margins(c0, top=60, bottom=60, left=100, right=100)
        set_cell_margins(c1, top=60, bottom=60, left=100, right=100)

        p0 = c0.paragraphs[0]
        p0.alignment = WD_ALIGN_PARAGRAPH.LEFT
        r0 = p0.add_run(cat)
        r0.bold = True
        r0.font.color.rgb = COLOR_PRIMARIO

        p1 = c1.paragraphs[0]
        p1.alignment = WD_ALIGN_PARAGRAPH.LEFT
        p1.add_run(desc)

    doc.add_page_break()

    # =========================================================================
    # 11. DESARROLLO E IMPLEMENTACIÓN
    # =========================================================================
    add_title("11. Desarrollo e Implementación", level=1)

    add_title("11.1. Desarrollo de la interfaz", level=2)
    add_p(
        "La interfaz de usuario se construyó íntegramente con HTML5 semántico y CSS3 moderno, prescindiendo deliberadamente de frameworks "
        "complejos y pesados como Bootstrap o Tailwind. Esta decisión permitió alcanzar un archivo de estilos ultra liviano y optimizado, "
        "cuyo tiempo de carga en dispositivos móviles de gama de entrada es prácticamente imperceptible."
    )
    add_p(
        "Se empleó un sistema de diseño basado en variables CSS personalizadas para gestionar de forma centralizada la paleta cromática, "
        "los radios de borde, los espaciados proporcionales y las sombras suaves. Gracias al uso de CSS Grid y Flexbox, todas las secciones "
        "se adaptan automáticamente a cualquier resolución, desde teléfonos pequeños (360 px de ancho) hasta monitores de escritorio."
    )

    add_title("11.2. Implementación de funcionalidades", level=2)
    add_p(
        "Entre las principales funcionalidades implementadas en el motor lógico de PlanoClaro destacan:"
    )
    add_bullet(
        "Algoritmo matemático que evalúa las respuestas del cuestionario y asigna un puntaje ponderado a cada plan disponible, seleccionando "
        "automáticamente las tres mejores opciones: la más económica que cumple con lo indispensable, la más equilibrada en costo-beneficio "
        "y la de máxima capacidad para usuarios de uso intensivo.",
        bold_prefix="Motor de recomendación inteligente: "
    )
    add_bullet(
        "Función que calcula de manera exacta el costo del primer mes, el costo acumulado de los doce meses del año con IGV, y la diferencia en soles "
        "entre la tarifa promocional de enganche y la tarifa definitiva.",
        bold_prefix="Calculadora de costo a 12 meses: "
    )
    add_bullet(
        "Funcionalidad innovadora que genera un archivo de calendario descargable (.ics) compatible con Google Calendar, Apple Calendar y Outlook. "
        "Este archivo programa una alarma en el teléfono del usuario exactamente tres días antes de que expire la tarifa de oferta de su plan, "
        "evitando que pague de más por descuido.",
        bold_prefix="Generador de recordatorios en calendario (.ics): "
    )

    add_title("11.3. Conexión con la base de datos", level=2)
    add_p(
        "Para garantizar que la aplicación funcione incluso en condiciones de conectividad inestable o nula, se adoptó una estrategia dual de datos:"
    )
    add_bullet(
        "El catálogo de planes se distribuye como una estructura de datos local en JavaScript y JSON, lo que permite que el buscador, los filtros "
        "y el recomendador operen de inmediato sin realizar peticiones de red continuas.",
        bold_prefix="Catálogo local autónomo: "
    )
    add_bullet(
        "Las preferencias del usuario, los planes añadidos a la lista de seguimiento y los resultados de las encuestas de usabilidad se sincronizan "
        "con Google Cloud Firestore cuando existe conexión y el usuario se autentica con su cuenta institucional o personal de Google.",
        bold_prefix="Sincronización en la nube (Firestore): "
    )

    add_title("11.4. Validación de formularios", level=2)
    add_p(
        "Todos los formularios interactivos (calculadora de ahorro, generador de cartas OSIPTEL, medidor y filtros) incorporan validaciones en tiempo real "
        "que informan al usuario mediante mensajes claros y amigables antes del envío. Se utilizaron atributos ARIA (`aria-live`, `aria-describedby`) "
        "para que las personas que utilizan lectores de pantalla reciban inmediatamente la confirmación o corrección necesaria sin perder el foco visual."
    )

    add_title("11.5. Implementación de módulos complementarios", level=2)
    add_p(
        "En las versiones más recientes de la plataforma se incorporaron módulos de alto valor agregado:"
    )
    add_bullet(
        "Módulo de internet para viajes que analiza alternativas de conectividad nacional e internacional mediante chips virtuales (eSIM) y satelital.",
        bold_prefix="Conectividad para viajes: "
    )
    add_bullet(
        "Módulos interactivos que recopilan costos oficiales de entradas y opciones de transporte para ocho de los principales destinos turísticos "
        "del país (Machu Picchu, Lago Titicaca, Cañón del Colca, Kuelap, Reserva de Paracas, etc.).",
        bold_prefix="Destinos del Perú: "
    )
    add_bullet(
        "Guía de alojamientos en territorio peruano que abarca desde hostales económicos para estudiantes hasta lodges ecológicos, con tarifas "
        "expresadas en moneda nacional.",
        bold_prefix="Hospedajes peruanos: "
    )

    add_title("11.6. Integración de los componentes", level=2)
    add_p(
        "Todos los módulos de la aplicación interactúan de manera armónica a través de un bus de eventos centralizado en JavaScript. Por ejemplo, "
        "al medir el consumo en el módulo del medidor, el valor obtenido puede transferirse con un solo clic al cuestionario de recomendación "
        "o a la calculadora de ahorro, logrando una experiencia de usuario completamente integrada y coherente."
    )

    doc.add_page_break()

    # =========================================================================
    # 12. EVIDENCIAS DEL PROYECTO
    # =========================================================================
    add_title("12. Evidencias del Proyecto", level=1)
    add_p(
        "A continuación, se documentan las evidencias visuales y funcionales del sistema desarrollado. Cada sección cuenta con su espacio reservado "
        "para la inserción de las capturas de pantalla reales obtenidas durante la ejecución de la plataforma tanto en entorno de escritorio "
        "como en dispositivos móviles:"
    )

    evidencias_lista = [
        ("Figura 1: Página principal y portada de PlanoClaro", 
         "Muestra la cabecera institucional, el selector de tipo de servicio (móvil, hogar, viajes), el mensaje de bienvenida y el doble camino de decisión (exploración en 1 paso o cuestionario guiado en 2 pasos).",
         "figura1_inicio.png"),
        
        ("Figura 2: Menú de navegación principal y responsive", 
         "Vista del menú de navegación superior con sus accesos directos: Planes, Comparar (con contador dinámico), Destinos, Hospedajes, Ahorro, Reclamos y Medidor.",
         "figura2_menu.png"),
        
        ("Figura 3: Cuestionario interactivo de recomendación asistida", 
         "Captura de una de las preguntas del cuestionario de un toque por pantalla, con botones ergonómicos, equivalencias cotidianas e indicador visual de progreso.",
         "figura3_cuestionario.png"),
        
        ("Figura 4: Catálogo unificado de planes con filtros dinámicos", 
         "Pantalla de resultados mostrando la barra de búsqueda en tiempo real, los chips de filtrado por empresa (Claro, Movistar, Entel, Bitel, Win, etc.), rangos de precio y las tarjetas de planes.",
         "figura4_catalogo.png"),
        
        ("Figura 5: Tarjeta detallada de plan con desglose a 12 meses", 
         "Detalle de la tarjeta de un plan donde se aprecia el precio con IGV, costo acumulado anual, duración de la oferta, velocidad simétrica y botón para añadir al comparador.",
         "figura5_tarjeta.png"),
        
        ("Figura 6: Comparador interactivo lado a lado", 
         "Vista comparativa de tres planes enfrentados simultáneamente, destacando mediante barras visuales las diferencias de precio, gigas y velocidad garantizada.",
         "figura6_comparador.png"),
        
        ("Figura 7: Calculadora de ahorro y detección de cobros ocultos", 
         "Interfaz del formulario donde el usuario ingresa el pago de su factura actual y recibe el cálculo del ahorro estimado al año, junto con alertas sobre cargos indebidos de routers.",
         "figura7_ahorro.png"),
        
        ("Figura 8: Generador formal de reclamos y solicitudes OSIPTEL", 
         "Módulo que redacta automáticamente cartas con base en la Ley 31207 para exigir la garantía del 70 % de velocidad o tramitar la baja del servicio en 5 días hábiles.",
         "figura8_reclamos.png"),
        
        ("Figura 9: Módulo de internet para viajes, destinos y hospedajes", 
         "Visualización de las secciones complementarias de turismo y conectividad en ruta, con costos reales de viaje y opciones de alojamiento en el Perú.",
         "figura9_viajes.png"),
        
        ("Figura 10: Visualización y adaptabilidad en dispositivo móvil (Mobile-First)", 
         "Captura de la plataforma ejecutándose en un teléfono móvil inteligente (390 × 844 px), evidenciando la nueva barra horizontal deslizable, tipografía legible y botones táctiles accesibles.",
         "figura10_movil.png"),
    ]

    capturas_dir = os.path.join(os.path.dirname(__file__), "..", "planoclaro", "capturas")

    for tit_fig, desc_fig, arch_img in evidencias_lista:
        add_p(tit_fig, bold_prefix="", italic=True)
        img_path = os.path.join(capturas_dir, arch_img)
        
        if os.path.exists(img_path):
            p_img = doc.add_paragraph()
            p_img.alignment = WD_ALIGN_PARAGRAPH.CENTER
            p_img.paragraph_format.space_before = Pt(4)
            p_img.paragraph_format.space_after = Pt(4)
            ancho = Inches(2.9) if "movil" in arch_img else Inches(5.8)
            p_img.add_run().add_picture(img_path, width=ancho)
        else:
            t_box = doc.add_table(rows=1, cols=1)
            t_box.alignment = WD_TABLE_ALIGNMENT.CENTER
            cell_box = t_box.rows[0].cells[0]
            cell_box.width = Inches(6.0)
            set_cell_background(cell_box, "F0F4F8")
            set_cell_margins(cell_box, top=150, bottom=150, left=150, right=150)
            p_box = cell_box.paragraphs[0]
            p_box.alignment = WD_ALIGN_PARAGRAPH.CENTER
            r_box = p_box.add_run(f"[ {tit_fig.split(':')[0]} ]\n")
            r_box.bold = True
            r_box.font.color.rgb = COLOR_SECUNDARIO
        
        p_desc = doc.add_paragraph()
        p_desc.alignment = WD_ALIGN_PARAGRAPH.CENTER
        p_desc.paragraph_format.space_after = Pt(12)
        r_desc = p_desc.add_run(f"Nota: {desc_fig}")
        r_desc.font.size = Pt(9.5)
        r_desc.italic = True

    doc.add_page_break()

    # =========================================================================
    # 13. CONCLUSIONES
    # =========================================================================
    add_title("13. Conclusiones", level=1)

    add_bullet(
        "Se cumplió satisfactoriamente con el objetivo general y los objetivos específicos planteados, logrando diseñar, desarrollar y desplegar una "
        "plataforma web plenamente operativa y accesible que democratiza la información del mercado de telecomunicaciones en el Perú.",
        bold_prefix="1. Cumplimiento integral de objetivos: "
    )
    add_bullet(
        "El enfoque de diseño centrado en el usuario demostró ser altamente efectivo. Al sustituir la terminología técnica compleja por equivalencias "
        "prácticas del día a día, se redujo la barrera de entrada para estudiantes, familias y adultos mayores, alcanzando una alta comprensión "
        "del costo anual real en los usuarios evaluados.",
        bold_prefix="2. Reducción de la brecha informativa: "
    )
    add_bullet(
        "La plataforma alcanzó un nivel de excelencia técnica y de inclusión social al registrar 0 violaciones de accesibilidad bajo el estándar internacional "
        "WCAG 2.2 nivel AA evaluado mediante axe-core, y una puntuación de 83.4 en la escala de legibilidad Fernández-Huerta, categorizándose como un texto "
        "de lectura muy accesible y comprensible.",
        bold_prefix="3. Validación rigurosa de accesibilidad y lenguaje: "
    )
    add_bullet(
        "La implementación de herramientas prácticas como la calculadora de ahorro, el aviso de calendario (.ics) y el generador de solicitudes con base "
        "en las normas de OSIPTEL transforma a PlanoClaro en una herramienta cívica y de empoderamiento ciudadano, superando el rol de un simple catálogo comercial.",
        bold_prefix="4. Impacto social y defensa del consumidor: "
    )
    add_bullet(
        "El desarrollo del proyecto permitió afianzar competencias fundamentales de la carrera de Ingeniería de Sistemas y del curso de Interacción "
        "Humano-Computador, demostrando que la arquitectura de software moderna debe priorizar la sencillez, el rendimiento y la empatía con el usuario final.",
        bold_prefix="5. Aprendizajes formativos y profesionales: "
    )

    # =========================================================================
    # 14. RECOMENDACIONES
    # =========================================================================
    add_title("14. Recomendaciones", level=1)

    add_bullet(
        "Establecer mecanismos de integración directa o sincronización automatizada mediante servicios web (APIs) con el Sistema de Información y "
        "Registro de Tarifas (SIRT) de OSIPTEL, de manera que las actualizaciones de precios y planes se reflejen de forma inmediata sin requerir auditorías manuales periódicas.",
        bold_prefix="Integración directa con fuentes oficiales: "
    )
    add_bullet(
        "Evolucionar la plataforma hacia una Aplicación Web Progresiva (PWA) completa, permitiendo que los usuarios puedan instalarla como una aplicación en "
        "la pantalla de inicio de sus teléfonos inteligentes y consultar el catálogo o generar cartas de reclamo incluso en zonas rurales sin conexión a internet.",
        bold_prefix="Ampliación hacia PWA y modo offline: "
    )
    add_bullet(
        "Incorporar herramientas de geolocalización voluntaria para verificar de forma automática la cobertura de redes móviles 4G/5G y postes de fibra óptica "
        "por manzana o coordenada geográfica, complementando la información distrital actual.",
        bold_prefix="Verificación de cobertura geográfica precisa: "
    )
    add_bullet(
        "Ampliar las categorías de servicios evaluados hacia planes de telefonía corporativa para micro y pequeñas empresas (MYPEs) y planes con tarifa social "
        "subsidiada para estudiantes de bajos recursos económicos.",
        bold_prefix="Expansión a planes MYPE y sociales: "
    )

    doc.add_page_break()

    # =========================================================================
    # 15. REFERENCIAS BIBLIOGRÁFICAS (APA 7)
    # =========================================================================
    add_title("15. Referencias Bibliográficas", level=1)
    add_p(
        "Fuentes académicas, normativas legales y documentación técnica consultadas para el desarrollo del proyecto, estructuradas de acuerdo "
        "con las normas de la American Psychological Association (APA 7ma edición):"
    )

    referencias = [
        "Congreso de la República del Perú. (2021). Ley N° 31207: Ley que garantiza la velocidad mínima de conexión a internet y monitorea la prestación del servicio de internet de banda ancha a favor de los usuarios. Diario Oficial El Peruano.",
        "Krug, S. (2014). Don't Make Me Think, Revisited: A Common Sense Approach to Web Usability (3rd ed.). New Riders Publishing.",
        "Nielsen, J., & Budiu, R. (2013). Usabilidad en dispositivos móviles. Ediciones Anaya Multimedia.",
        "Nielsen Norman Group. (2020). 10 Usability Heuristics for User Interface Design. NN/g Articles. https://www.nngroup.com/articles/ten-usability-heuristics/",
        "Organismo Supervisor de Inversión Privada en Telecomunicaciones [OSIPTEL]. (2023). Texto Único Ordenado de las Condiciones de Uso de los Servicios Públicos de Telecomunicaciones (Resolución N° 138-2012-CD/OSIPTEL y modificatorias). Plataforma del Estado Peruano.",
        "Organismo Supervisor de Inversión Privada en Telecomunicaciones [OSIPTEL]. (2024). Sistema de Información y Registro de Tarifas (SIRT). https://serviciosweb.osiptel.gob.pe/ConsultaSIRT/",
        "Pressman, R. S., & Maxim, B. R. (2021). Ingeniería del software: Un enfoque práctico (9na ed.). McGraw-Hill Interamericana.",
        "Shneiderman, B., Plaisant, C., Cohen, M., Jacobs, S., Elmqvist, N., & Diakopoulos, N. (2018). Designing the User Interface: Strategies for Effective Human-Computer Interaction (6th ed.). Pearson.",
        "World Wide Web Consortium [W3C]. (2023). Web Content Accessibility Guidelines (WCAG) 2.2. W3C Recommendation. https://www.w3.org/TR/WCAG22/",
    ]

    for ref in referencias:
        p_ref = doc.add_paragraph()
        p_ref.alignment = WD_ALIGN_PARAGRAPH.JUSTIFY
        p_ref.paragraph_format.left_indent = Inches(0.5)
        p_ref.paragraph_format.first_line_indent = Inches(-0.5)
        p_ref.paragraph_format.space_after = Pt(6)
        p_ref.paragraph_format.line_spacing = 1.15
        p_ref.add_run(ref)

    doc.add_page_break()

    # =========================================================================
    # 16. ANEXOS
    # =========================================================================
    add_title("16. Anexos", level=1)

    add_title("Anexo 1: Enlaces oficiales del proyecto", level=2)
    add_bullet("Sitio web oficial publicado en la nube (Vercel): https://plano-claro.vercel.app (o URL configurada en Vercel)", bold_prefix="Enlace de la aplicación: ")
    add_bullet("Repositorio público de código fuente en GitHub: https://github.com/MiguelGronertPerez/PlanoClaro", bold_prefix="Código fuente: ")
    add_bullet("Prototipo interactivo y wireframes en Figma: https://www.figma.com/design/t6s8touW8Whnms34NH0hrR", bold_prefix="Diseño en Figma: ")

    add_title("Anexo 2: Extracto de código representativo del motor de recomendación", level=2)
    add_p(
        "Fragmento de código en JavaScript nativo donde se calcula el costo a 12 meses con IGV y se desglosa la oferta frente al costo regular:"
    )

    codigo_ejemplo = (
        "// Función que calcula el costo real anual considerando promociones\n"
        "function calcularCostoAnual(plan) {\n"
        "  const mesesPromo = plan.duracionOfertaMeses || 0;\n"
        "  const precioPromo = plan.precioOferta !== null ? plan.precioOferta : plan.precioRegular;\n"
        "  const precioRegular = plan.precioRegular;\n"
        "  \n"
        "  // Cálculo exacto sumando meses con descuento y meses normales\n"
        "  const gastoPromo = precioPromo * Math.min(12, mesesPromo);\n"
        "  const gastoRegular = precioRegular * Math.max(0, 12 - mesesPromo);\n"
        "  const costoTotal12Meses = gastoPromo + gastoRegular;\n"
        "  \n"
        "  return {\n"
        "    costoTotal12Meses: costoTotal12Meses.toFixed(2),\n"
        "    promedioMensual: (costoTotal12Meses / 12).toFixed(2),\n"
        "    incluyeIGV: true\n"
        "  };\n"
        "}"
    )
    p_cod = doc.add_paragraph()
    p_cod.paragraph_format.left_indent = Inches(0.4)
    p_cod.paragraph_format.space_before = Pt(4)
    p_cod.paragraph_format.space_after = Pt(8)
    r_c = p_cod.add_run(codigo_ejemplo)
    r_c.font.name = 'Consolas'
    r_c.font.size = Pt(9.5)
    r_c.font.color.rgb = RGBColor(30, 30, 30)

    add_title("Anexo 3: Manual de usuario resumido", level=2)
    add_p(
        "Guía rápida para utilizar PlanoClaro en cuatro pasos sencillos:",
        bold_prefix="Cómo utilizar la plataforma: "
    )
    add_bullet("Ingresar al sitio web desde cualquier navegador móvil o de computadora.", bold_prefix="Paso 1: ")
    add_bullet("Elegir entre explorar el catálogo directo o pulsar en 'Plan para mi celular' o 'Internet para mi casa' para iniciar el cuestionario de cinco preguntas.", bold_prefix="Paso 2: ")
    add_bullet("Revisar las tres opciones sugeridas (la más económica, la equilibrada o la de alto rendimiento) y comparar sus costos anuales.", bold_prefix="Paso 3: ")
    add_bullet("Tocar el botón 'Comparar' para ver hasta 3 planes juntos o 'Contratar en la web de...' para acudir directamente a la página oficial del operador.", bold_prefix="Paso 4: ")

    add_title("Anexo 4: Manual técnico y guía de despliegue", level=2)
    add_p(
        "Para ejecutar o desplegar el proyecto localmente o en un servidor web:",
        bold_prefix="Requisitos e instalación: "
    )
    add_bullet("No requiere instalación de manejadores de paquetes pesados para el frontend. Basta con clonar el repositorio y abrir `index.html` en cualquier navegador.", bold_prefix="Entorno local: ")
    add_bullet("Para activar el asistente conversacional con inteligencia artificial, se requiere una clave de API de Google Gemini configurada en las variables de entorno de Vercel (`GEMINI_API_KEY`).", bold_prefix="Servicios cloud: ")
    add_bullet("El despliegue en Vercel está automatizado mediante integración continua (CI/CD) vinculada a la rama principal (`main`) de GitHub.", bold_prefix="Despliegue: ")

    output_path = "Informe_Final_PlanoClaro_UCSS.docx"
    doc.save(output_path)
    
    subfolder_path = os.path.join("planoclaro", "Informe_Final_PlanoClaro_UCSS.docx")
    doc.save(subfolder_path)
    print(f"Documento Word guardado exitosamente en: {os.path.abspath(output_path)}")
    print(f"Documento Word guardado exitosamente en: {os.path.abspath(subfolder_path)}")

if __name__ == "__main__":
    create_report()
