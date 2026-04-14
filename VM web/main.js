// main.js - Versión con selectores independientes (color y material separados)

// ============================================
// CONFIGURACIÓN DE PRECIOS (LUJO MUY ALTO)
// ============================================
const preciosProductos = {
    cala: {
        roble: { S: 21900, M: 29900, L: 39900 },
        nogal: { S: 24900, M: 33900, L: 44900 },
        blanco: { S: 19900, M: 27900, L: 36900 },
        negro: { S: 19900, M: 27900, L: 36900 },
        laton: { S: 28900, M: 39900, L: 54900 }
    },
    costa: {
        acero: { S: 24900, M: 39900, L: 54900 },
        roble: { S: 26900, M: 42900, L: 58900 },
        nogal: { S: 26900, M: 42900, L: 58900 },
        blanco: { S: 22900, M: 37900, L: 51900 },
        negro: { S: 22900, M: 37900, L: 51900 }
    },
    horizonte: {
        laton: { S: 69900, M: 99900, L: 139900 },
        acero: { S: 65900, M: 94900, L: 129900 },
        negro: { S: 59900, M: 89900, L: 119900 },
        blanco: { S: 59900, M: 89900, L: 119900 },
        roble: { S: 59900, M: 89900, L: 119900 }
    },
    mar: {
        madera: { S: 54900, M: 74900, L: 99900 },
        combinado: { S: 48900, M: 67900, L: 89900 },
        negro: { S: 45900, M: 62900, L: 83900 },
        blanco: { S: 45900, M: 62900, L: 83900 }
    },
    puerto: {
        basico: { S: 21900, M: 34900, L: 49900 },
        nogal: { S: 24900, M: 38900, L: 54900 },
        acero: { S: 22900, M: 36900, L: 51900 },
        negro: { S: 20900, M: 33900, L: 48900 },
        blanco: { S: 20900, M: 33900, L: 48900 }
    },
    isla: {
        roble: { S: 29900, M: 42900, L: 58900 },
        nogal: { S: 34900, M: 48900, L: 66900 },
        negro: { S: 27900, M: 39900, L: 54900 },
        blanco: { S: 27900, M: 39900, L: 54900 }
    }
};

// ============================================
// ACCESORIOS Y PIEZAS ADICIONALES POR PRODUCTO (LUJO MUY ALTO)
// ============================================
const accesoriosPorProducto = {
    cala: [
        {
            id: 'cala-estante-extra',
            nombre: 'Estante adicional Cala',
            descripcion: 'Estante extra de 120cm para aumentar capacidad de exposición',
            precio: 4900,
            imagen: 'https://images.pexels.com/photos/6620419/pexels-photo-6620419.jpeg?auto=compress&cs=tinysrgb&w=400',
            compatibleCon: ['roble', 'nogal', 'blanco', 'negro', 'laton']
        },
        {
            id: 'cala-iluminacion-led',
            nombre: 'Kit iluminación LED Pro',
            descripcion: 'Tira LED regulable para estantes, temperatura de luz cálida',
            precio: 3900,
            imagen: 'https://images.pexels.com/photos/3797991/pexels-photo-3797991.jpeg?auto=compress&cs=tinysrgb&w=400',
            compatibleCon: ['roble', 'nogal', 'blanco', 'negro', 'laton']
        },
        {
            id: 'cala-vitrina',
            nombre: 'Vitrina frontal de seguridad',
            descripcion: 'Cierre de seguridad con cristal templado',
            precio: 9900,
            imagen: 'https://images.pexels.com/photos/6620418/pexels-photo-6620418.jpeg?auto=compress&cs=tinysrgb&w=400',
            compatibleCon: ['roble', 'nogal', 'blanco', 'negro', 'laton']
        },
        {
            id: 'cala-base-giratoria',
            nombre: 'Base giratoria Premium',
            descripcion: 'Plataforma giratoria para productos destacados',
            precio: 5900,
            imagen: 'https://images.pexels.com/photos/3773573/pexels-photo-3773573.jpeg?auto=compress&cs=tinysrgb&w=400',
            compatibleCon: ['roble', 'nogal', 'blanco', 'negro']
        },
        {
            id: 'cala-modulo-esquina',
            nombre: 'Módulo esquina (conector en L)',
            descripcion: 'Conector para unir dos unidades Cala en L',
            precio: 12900,
            imagen: 'https://images.pexels.com/photos/5638301/pexels-photo-5638301.jpeg?auto=compress&cs=tinysrgb&w=400',
            compatibleCon: ['roble', 'nogal', 'blanco', 'negro']
        }
    ],
    costa: [
        {
            id: 'costa-estante-extra',
            nombre: 'Estante adicional Costa',
            descripcion: 'Estante regulable extra de 150cm',
            precio: 5900,
            imagen: 'https://images.pexels.com/photos/5638302/pexels-photo-5638302.jpeg?auto=compress&cs=tinysrgb&w=400',
            compatibleCon: ['acero', 'roble', 'nogal', 'blanco', 'negro']
        },
        {
            id: 'costa-barra-colgadores',
            nombre: 'Barra colgadores Pro',
            descripcion: 'Sistema de barras para perchas',
            precio: 6900,
            imagen: 'https://images.pexels.com/photos/5638303/pexels-photo-5638303.jpeg?auto=compress&cs=tinysrgb&w=400',
            compatibleCon: ['acero', 'roble', 'nogal', 'blanco', 'negro']
        },
        {
            id: 'costa-cajones',
            nombre: 'Módulo cajones Premium',
            descripcion: 'Dos cajones con cierre suave',
            precio: 12900,
            imagen: 'https://images.pexels.com/photos/6620416/pexels-photo-6620416.jpeg?auto=compress&cs=tinysrgb&w=400',
            compatibleCon: ['roble', 'nogal', 'blanco', 'negro']
        },
        {
            id: 'costa-iluminacion-led',
            nombre: 'Iluminación LED integrada Pro',
            descripcion: 'Sistema de iluminación para estantes',
            precio: 5900,
            imagen: 'https://images.pexels.com/photos/3797991/pexels-photo-3797991.jpeg?auto=compress&cs=tinysrgb&w=400',
            compatibleCon: ['acero', 'roble', 'nogal', 'blanco', 'negro']
        }
    ],
    horizonte: [
        {
            id: 'horizonte-vitrina-extra',
            nombre: 'Vitrina adicional',
            descripcion: 'Módulo vitrina extra para ampliar espacio',
            precio: 24900,
            imagen: 'https://images.pexels.com/photos/3797991/pexels-photo-3797991.jpeg?auto=compress&cs=tinysrgb&w=400',
            compatibleCon: ['laton', 'acero', 'negro', 'blanco', 'roble']
        },
        {
            id: 'horizonte-iluminacion-spot',
            nombre: 'Iluminaci��n spot focalizada',
            descripcion: 'Focos LED direccionables (x2)',
            precio: 12900,
            imagen: 'https://images.pexels.com/photos/3773573/pexels-photo-3773573.jpeg?auto=compress&cs=tinysrgb&w=400',
            compatibleCon: ['laton', 'acero', 'negro', 'blanco', 'roble']
        },
        {
            id: 'horizonte-base-marmol',
            nombre: 'Base mármol Carrara',
            descripcion: 'Base superior en mármol blanco',
            precio: 19900,
            imagen: 'https://images.pexels.com/photos/6620418/pexels-photo-6620418.jpeg?auto=compress&cs=tinysrgb&w=400',
            compatibleCon: ['laton', 'acero', 'negro', 'blanco']
        }
    ],
    mar: [
        {
            id: 'mar-modulo-extra',
            nombre: 'Módulo expansión Mar',
            descripcion: 'Extensión de 60cm para isla central',
            precio: 19900,
            imagen: 'https://images.pexels.com/photos/3773573/pexels-photo-3773573.jpeg?auto=compress&cs=tinysrgb&w=400',
            compatibleCon: ['madera', 'combinado', 'negro', 'blanco']
        },
        {
            id: 'mar-estantes-inferiores',
            nombre: 'Estantes inferiores extra',
            descripcion: 'Juego de estantes para nivel inferior',
            precio: 9900,
            imagen: 'https://images.pexels.com/photos/5638301/pexels-photo-5638301.jpeg?auto=compress&cs=tinysrgb&w=400',
            compatibleCon: ['madera', 'combinado', 'negro', 'blanco']
        },
        {
            id: 'mar-iluminacion-perimetral',
            nombre: 'Iluminación perimetral LED',
            descripcion: 'Tira LED alrededor de toda la isla',
            precio: 12900,
            imagen: 'https://images.pexels.com/photos/3797991/pexels-photo-3797991.jpeg?auto=compress&cs=tinysrgb&w=400',
            compatibleCon: ['madera', 'combinado', 'negro', 'blanco']
        }
    ],
    puerto: [
        {
            id: 'puerto-estante-extra',
            nombre: 'Estante adicional Puerto',
            descripcion: 'Estante extra para sistema de pared',
            precio: 6900,
            imagen: 'https://images.pexels.com/photos/2343466/pexels-photo-2343466.jpeg?auto=compress&cs=tinysrgb&w=400',
            compatibleCon: ['basico', 'nogal', 'acero', 'negro', 'blanco']
        },
        {
            id: 'puerto-barra-colgadores',
            nombre: 'Barra colgadores',
            descripcion: 'Barra para perchas (80cm)',
            precio: 7900,
            imagen: 'https://images.pexels.com/photos/5638302/pexels-photo-5638302.jpeg?auto=compress&cs=tinysrgb&w=400',
            compatibleCon: ['basico', 'nogal', 'acero', 'negro', 'blanco']
        },
        {
            id: 'puerto-cajon-modulo',
            nombre: 'Módulo cajón',
            descripcion: 'Cajón con cierre suave',
            precio: 9900,
            imagen: 'https://images.pexels.com/photos/6620416/pexels-photo-6620416.jpeg?auto=compress&cs=tinysrgb&w=400',
            compatibleCon: ['basico', 'nogal', 'negro', 'blanco']
        },
        {
            id: 'puerto-vitrina',
            nombre: 'Vitrina expositora',
            descripcion: 'Módulo vitrina con puerta de cristal',
            precio: 12900,
            imagen: 'https://images.pexels.com/photos/3797991/pexels-photo-3797991.jpeg?auto=compress&cs=tinysrgb&w=400',
            compatibleCon: ['basico', 'nogal', 'acero', 'negro', 'blanco']
        }
    ],
    isla: [
        {
            id: 'isla-estante-extra',
            nombre: 'Estante adicional Isla',
            descripcion: 'Estante extra para display central',
            precio: 7900,
            imagen: 'https://images.pexels.com/photos/5638302/pexels-photo-5638302.jpeg?auto=compress&cs=tinysrgb&w=400',
            compatibleCon: ['roble', 'nogal', 'negro', 'blanco']
        },
        {
            id: 'isla-almacenaje',
            nombre: 'Módulo almacenaje',
            descripcion: 'Compartimento con puerta',
            precio: 9900,
            imagen: 'https://images.pexels.com/photos/6620419/pexels-photo-6620419.jpeg?auto=compress&cs=tinysrgb&w=400',
            compatibleCon: ['roble', 'nogal', 'negro', 'blanco']
        },
        {
            id: 'isla-iluminacion-led',
            nombre: 'Iluminación LED integrada',
            descripcion: 'Sistema de iluminación para estantes',
            precio: 8900,
            imagen: 'https://images.pexels.com/photos/3797991/pexels-photo-3797991.jpeg?auto=compress&cs=tinysrgb&w=400',
            compatibleCon: ['roble', 'nogal', 'negro', 'blanco']
        }
    ]
};

// Colores disponibles para cada producto (mapeado por ID) - SOLO COLORES VISUALES
const coloresDisponibles = {
    cala: [
        { nombre: 'Roble natural', valor: 'roble', color: '#8B5A2B', tipo: 'madera' },
        { nombre: 'Nogal', valor: 'nogal', color: '#D2691E', tipo: 'madera' },
        { nombre: 'Blanco', valor: 'blanco', color: '#FFFFFF', tipo: 'lacado' },
        { nombre: 'Negro', valor: 'negro', color: '#000000', tipo: 'lacado' },
        { nombre: 'Latón', valor: 'laton', color: '#B87333', tipo: 'metal' }
    ],
    costa: [
        { nombre: 'Acero lacado', valor: 'acero', color: '#C0C0C0', tipo: 'metal' },
        { nombre: 'Roble natural', valor: 'roble', color: '#8B5A2B', tipo: 'madera' },
        { nombre: 'Nogal', valor: 'nogal', color: '#D2691E', tipo: 'madera' },
        { nombre: 'Blanco', valor: 'blanco', color: '#FFFFFF', tipo: 'lacado' },
        { nombre: 'Negro mate', valor: 'negro', color: '#000000', tipo: 'lacado' }
    ],
    horizonte: [
        { nombre: 'Latón', valor: 'laton', color: '#B87333', tipo: 'metal' },
        { nombre: 'Acero inoxidable', valor: 'acero', color: '#C0C0C0', tipo: 'metal' },
        { nombre: 'Negro brillo', valor: 'negro', color: '#000000', tipo: 'lacado' },
        { nombre: 'Blanco', valor: 'blanco', color: '#FFFFFF', tipo: 'lacado' },
        { nombre: 'Roble', valor: 'roble', color: '#8B5A2B', tipo: 'madera' }
    ],
    mar: [
        { nombre: 'Madera maciza', valor: 'madera', color: '#8B5A2B', tipo: 'madera' },
        { nombre: 'Combinado metal/madera', valor: 'combinado', color: '#C0C0C0', tipo: 'combinado' },
        { nombre: 'Negro mate', valor: 'negro', color: '#000000', tipo: 'lacado' },
        { nombre: 'Blanco', valor: 'blanco', color: '#FFFFFF', tipo: 'lacado' }
    ],
    puerto: [
        { nombre: 'Roble básico', valor: 'basico', color: '#8B5A2B', tipo: 'madera' },
        { nombre: 'Nogal', valor: 'nogal', color: '#D2691E', tipo: 'madera' },
        { nombre: 'Acero', valor: 'acero', color: '#C0C0C0', tipo: 'metal' },
        { nombre: 'Negro mate', valor: 'negro', color: '#000000', tipo: 'lacado' },
        { nombre: 'Blanco', valor: 'blanco', color: '#FFFFFF', tipo: 'lacado' }
    ],
    isla: [
        { nombre: 'Roble natural', valor: 'roble', color: '#8B5A2B', tipo: 'madera' },
        { nombre: 'Nogal premium', valor: 'nogal', color: '#D2691E', tipo: 'madera' },
        { nombre: 'Negro mate', valor: 'negro', color: '#000000', tipo: 'lacado' },
        { nombre: 'Blanco', valor: 'blanco', color: '#FFFFFF', tipo: 'lacado' }
    ]
};

// Materiales disponibles para cada producto (INDEPENDIENTES DE LOS COLORES)
const materialesDisponibles = {
    cala: [
        { nombre: 'Roble natural macizo', valor: 'roble', descripcion: 'Madera noble con vetas naturales', precioExtra: 0 },
        { nombre: 'Nogal americano', valor: 'nogal', descripcion: 'Madera oscura de alta densidad', precioExtra: 2500 },
        { nombre: 'Laca blanca mate', valor: 'blanco', descripcion: 'Acabado liso y elegante', precioExtra: -1500 },
        { nombre: 'Laca negra mate', valor: 'negro', descripcion: 'Acabado sofisticado', precioExtra: -1500 },
        { nombre: 'Latón pulido', valor: 'laton', descripcion: 'Metal premium con brillo', precioExtra: 4500 }
    ],
    costa: [
        { nombre: 'Acero lacado', valor: 'acero', descripcion: 'Metal resistente y moderno', precioExtra: 0 },
        { nombre: 'Roble natural', valor: 'roble', descripcion: 'Madera clara y cálida', precioExtra: 2000 },
        { nombre: 'Nogal americano', valor: 'nogal', descripcion: 'Madera oscura premium', precioExtra: 2000 },
        { nombre: 'Laca blanca', valor: 'blanco', descripcion: 'Acabado liso', precioExtra: -2000 },
        { nombre: 'Laca negra', valor: 'negro', descripcion: 'Acabado mate', precioExtra: -2000 }
    ],
    horizonte: [
        { nombre: 'Latón pulido', valor: 'laton', descripcion: 'Metal premium dorado', precioExtra: 0 },
        { nombre: 'Acero inoxidable', valor: 'acero', descripcion: 'Metal resistente', precioExtra: -2500 },
        { nombre: 'Negro brillo', valor: 'negro', descripcion: 'Acabado lacado', precioExtra: -5000 },
        { nombre: 'Blanco', valor: 'blanco', descripcion: 'Acabado liso', precioExtra: -5000 },
        { nombre: 'Roble', valor: 'roble', descripcion: 'Madera natural', precioExtra: -5000 }
    ],
    mar: [
        { nombre: 'Madera maciza', valor: 'madera', descripcion: 'Roble macizo natural', precioExtra: 0 },
        { nombre: 'Combinado metal/madera', valor: 'combinado', descripcion: 'Estructura de acero con detalles en madera', precioExtra: -4000 },
        { nombre: 'Negro mate', valor: 'negro', descripcion: 'Acabado lacado', precioExtra: -8000 },
        { nombre: 'Blanco', valor: 'blanco', descripcion: 'Acabado liso', precioExtra: -8000 }
    ],
    puerto: [
        { nombre: 'Roble básico', valor: 'basico', descripcion: 'Madera natural', precioExtra: 0 },
        { nombre: 'Nogal', valor: 'nogal', descripcion: 'Madera oscura', precioExtra: 2000 },
        { nombre: 'Acero', valor: 'acero', descripcion: 'Metal industrial', precioExtra: 1000 },
        { nombre: 'Negro mate', valor: 'negro', descripcion: 'Acabado lacado', precioExtra: -1500 },
        { nombre: 'Blanco', valor: 'blanco', descripcion: 'Acabado liso', precioExtra: -1500 }
    ],
    isla: [
        { nombre: 'Roble natural', valor: 'roble', descripcion: 'Madera clara', precioExtra: 0 },
        { nombre: 'Nogal premium', valor: 'nogal', descripcion: 'Madera oscura', precioExtra: 2500 },
        { nombre: 'Negro mate', valor: 'negro', descripcion: 'Acabado lacado', precioExtra: -2000 },
        { nombre: 'Blanco', valor: 'blanco', descripcion: 'Acabado liso', precioExtra: -2000 }
    ]
};

// ============================================
// VARIABLES GLOBALES
// ============================================
let presupuesto = [];
let productoActual = {
    id: '',
    nombre: '',
    materialSeleccionado: '',
    materialNombre: '',
    colorSeleccionado: '',
    colorNombre: '',
    talla: 'M',
    precioBase: 0,
    precioFinal: 0
};

// ============================================
// INICIALIZACIÓN
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    cargarPresupuesto();
    actualizarContadorPresupuesto();
    iniciarNavbarScroll();
    cerrarMenuMovil();
    inicializarSelectorTallas();
    inicializarBotonPresupuesto();
    inicializarBotonVerPresupuesto();

    // CREAR SELECTORES INDEPENDIENTES: COLORES Y MATERIALES
    crearSelectoresIndependientes();

    // ✅ FIX: soporte para páginas como Cala (que NO tienen .material-selector, solo .material-btn)
    inicializarMaterialLegacySiExiste();

    // ✅ FIX: asegurar precio inicial visible
    actualizarPrecioConSelecciones();

    // AÑADIR SECCIÓN DE ACCESORIOS (solo si procede; en Cala NO)
    agregarSeccionAccesorios();
});

// ============================================
// ✅ FIX: inicializar selector legacy de material (.material-btn)
// ============================================
function inicializarMaterialLegacySiExiste() {
    const materialBtns = document.querySelectorAll('.material-btn');
    if (!materialBtns.length) return;

    materialBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            productoActual.materialSeleccionado = this.dataset.material || '';
            productoActual.materialNombre = this.getAttribute('title') || this.dataset.material || 'Material';

            const el = document.getElementById('material-seleccionado');
            if (el) el.textContent = productoActual.materialNombre;

            actualizarPrecioConSelecciones();
        });
    });

    // Selección por defecto (si aún no hay material seleccionado)
    if (!productoActual.materialSeleccionado && materialBtns[0]) {
        materialBtns[0].click();
    }
}

// ============================================
// CREAR SELECTORES INDEPENDIENTES (COLOR Y MATERIAL SEPARADOS)
// ============================================
function crearSelectoresIndependientes() {
    const productoId = obtenerIdProducto();
    const colores = coloresDisponibles[productoId];
    const materiales = materialesDisponibles[productoId];

    if (!colores || !materiales) return;

    const materialSelectorOriginal = document.querySelector('.material-selector');
    if (!materialSelectorOriginal) return;

    const parentElement = materialSelectorOriginal.parentNode;

    const nuevoSelectorContainer = document.createElement('div');
    nuevoSelectorContainer.className = 'selector-container-v2';

    // ========== APARTADO 1: COLOR ==========
    const colorSection = document.createElement('div');
    colorSection.className = 'color-selector-section';
    colorSection.style.marginBottom = '30px';
    colorSection.style.padding = '20px';
    colorSection.style.background = '#f8f8f8';
    colorSection.style.borderRadius = '20px';
    colorSection.style.border = '1px solid rgba(196, 164, 132, 0.2)';

    const colorTitle = document.createElement('h5');
    colorTitle.textContent = '1. Elige el color';
    colorTitle.style.marginBottom = '15px';
    colorTitle.style.fontSize = '1rem';
    colorTitle.style.fontWeight = '600';
    colorTitle.style.color = 'var(--secondary)';
    colorTitle.style.fontFamily = "'Inter', sans-serif";

    const colorGrid = document.createElement('div');
    colorGrid.className = 'color-grid-selector';
    colorGrid.style.display = 'flex';
    colorGrid.style.flexWrap = 'wrap';
    colorGrid.style.gap = '15px';
    colorGrid.style.marginBottom = '10px';

    colores.forEach(color => {
        const colorItem = document.createElement('div');
        colorItem.className = 'color-selector-item';
        colorItem.style.display = 'flex';
        colorItem.style.flexDirection = 'column';
        colorItem.style.alignItems = 'center';
        colorItem.style.cursor = 'pointer';
        colorItem.style.transition = 'all 0.3s ease';
        colorItem.dataset.valor = color.valor;
        colorItem.dataset.nombre = color.nombre;

        const colorCircle = document.createElement('div');
        colorCircle.style.width = '55px';
        colorCircle.style.height = '55px';
        colorCircle.style.borderRadius = '50%';
        colorCircle.style.background = color.color;
        colorCircle.style.border = color.color === '#FFFFFF' ? '2px solid #ddd' : 'none';
        colorCircle.style.boxShadow = '0 3px 10px rgba(0,0,0,0.1)';
        colorCircle.style.transition = 'transform 0.3s ease';

        const colorLabel = document.createElement('span');
        colorLabel.textContent = color.nombre;
        colorLabel.style.fontSize = '0.75rem';
        colorLabel.style.marginTop = '8px';
        colorLabel.style.fontWeight = '500';
        colorLabel.style.color = '#555';

        colorItem.appendChild(colorCircle);
        colorItem.appendChild(colorLabel);

        colorItem.addEventListener('click', function() {
            document.querySelectorAll('.color-selector-item').forEach(item => {
                item.style.transform = 'scale(1)';
                item.querySelector('div').style.transform = 'scale(1)';
                item.querySelector('span').style.color = '#555';
            });

            this.style.transform = 'scale(1.05)';
            this.querySelector('div').style.transform = 'scale(1.1)';
            this.querySelector('span').style.color = 'var(--primary)';

            productoActual.colorSeleccionado = this.dataset.valor;
            productoActual.colorNombre = this.dataset.nombre;

            const colorText = document.getElementById('color-seleccionado');
            if (colorText) {
                colorText.textContent = productoActual.colorNombre;
            }

            actualizarPrecioConSelecciones();
        });

        colorGrid.appendChild(colorItem);
    });

    const colorInfo = document.createElement('p');
    colorInfo.style.fontSize = '0.75rem';
    colorInfo.style.color = '#888';
    colorInfo.style.marginTop = '10px';
    colorInfo.innerHTML = '<i class="fas fa-palette"></i> Selecciona el color de acabado visual';

    const colorSeleccionadoText = document.createElement('p');
    colorSeleccionadoText.id = 'color-seleccionado';
    colorSeleccionadoText.style.marginTop = '12px';
    colorSeleccionadoText.style.fontSize = '0.85rem';
    colorSeleccionadoText.style.fontWeight = '500';
    colorSeleccionadoText.style.color = 'var(--primary)';
    colorSeleccionadoText.style.padding = '8px 12px';
    colorSeleccionadoText.style.background = '#fff';
    colorSeleccionadoText.style.borderRadius = '30px';
    colorSeleccionadoText.style.display = 'inline-block';
    colorSeleccionadoText.textContent = 'Ninguno';

    colorSection.appendChild(colorTitle);
    colorSection.appendChild(colorGrid);
    colorSection.appendChild(colorInfo);
    colorSection.appendChild(colorSeleccionadoText);

    // ========== APARTADO 2: MATERIAL ==========
    const materialSection = document.createElement('div');
    materialSection.className = 'material-selector-section';
    materialSection.style.marginBottom = '30px';
    materialSection.style.padding = '20px';
    materialSection.style.background = '#f8f8f8';
    materialSection.style.borderRadius = '20px';
    materialSection.style.border = '1px solid rgba(196, 164, 132, 0.2)';

    const materialTitle = document.createElement('h5');
    materialTitle.textContent = '2. Elige el material / acabado';
    materialTitle.style.marginBottom = '15px';
    materialTitle.style.fontSize = '1rem';
    materialTitle.style.fontWeight = '600';
    materialTitle.style.color = 'var(--secondary)';
    materialTitle.style.fontFamily = "'Inter', sans-serif";

    const materialButtonsContainer = document.createElement('div');
    materialButtonsContainer.className = 'material-buttons-v2';
    materialButtonsContainer.style.display = 'flex';
    materialButtonsContainer.style.flexWrap = 'wrap';
    materialButtonsContainer.style.gap = '12px';
    materialButtonsContainer.style.marginBottom = '15px';

    materiales.forEach((material) => {
        const materialBtn = document.createElement('button');
        materialBtn.className = 'material-btn-v2';
        materialBtn.type = 'button';
        materialBtn.textContent = material.nombre;
        materialBtn.dataset.material = material.valor;
        materialBtn.dataset.precioExtra = material.precioExtra;
        materialBtn.dataset.descripcion = material.descripcion;
        materialBtn.style.padding = '12px 24px';
        materialBtn.style.border = '2px solid #ddd';
        materialBtn.style.background = '#fff';
        materialBtn.style.color = '#333';
        materialBtn.style.borderRadius = '50px';
        materialBtn.style.fontSize = '0.9rem';
        materialBtn.style.fontWeight = '500';
        materialBtn.style.cursor = 'pointer';
        materialBtn.style.transition = 'all 0.3s ease';

        materialBtn.addEventListener('click', function() {
            document.querySelectorAll('.material-btn-v2').forEach(btn => {
                btn.style.background = '#fff';
                btn.style.color = '#333';
                btn.style.border = '2px solid #ddd';
                btn.style.transform = 'scale(1)';
            });

            this.style.background = 'var(--primary)';
            this.style.color = '#fff';
            this.style.border = `2px solid var(--primary)`;
            this.style.transform = 'scale(1.02)';

            productoActual.materialSeleccionado = this.dataset.material;
            productoActual.materialNombre = this.textContent;

            const materialText = document.getElementById('material-seleccionado-text');
            if (materialText) {
                materialText.innerHTML = `<i class="fas fa-cube"></i> Material seleccionado: <span>${productoActual.materialNombre}</span><br><small style="font-size: 0.7rem;">${this.dataset.descripcion}</small>`;
            }

            actualizarPrecioConSelecciones();
        });

        materialButtonsContainer.appendChild(materialBtn);
    });

    const materialInfo = document.createElement('p');
    materialInfo.style.fontSize = '0.75rem';
    materialInfo.style.color = '#888';
    materialInfo.style.marginTop = '10px';
    materialInfo.innerHTML = '<i class="fas fa-cube"></i> Selecciona el material para calcular el precio final';

    const materialSeleccionadoText = document.createElement('div');
    materialSeleccionadoText.id = 'material-seleccionado-text';
    materialSeleccionadoText.style.marginTop = '12px';
    materialSeleccionadoText.style.fontSize = '0.85rem';
    materialSeleccionadoText.style.fontWeight = '500';
    materialSeleccionadoText.style.color = 'var(--secondary)';
    materialSeleccionadoText.style.padding = '8px 12px';
    materialSeleccionadoText.style.background = '#fff';
    materialSeleccionadoText.style.borderRadius = '30px';
    materialSeleccionadoText.style.display = 'inline-block';
    materialSeleccionadoText.innerHTML = '<i class="fas fa-cube"></i> Material seleccionado: <span>Ninguno</span>';

    materialSection.appendChild(materialTitle);
    materialSection.appendChild(materialButtonsContainer);
    materialSection.appendChild(materialInfo);
    materialSection.appendChild(materialSeleccionadoText);

    nuevoSelectorContainer.appendChild(colorSection);
    nuevoSelectorContainer.appendChild(materialSection);

    parentElement.replaceChild(nuevoSelectorContainer, materialSelectorOriginal);

    setTimeout(() => {
        const primerBoton = document.querySelector('.material-btn-v2');
        if (primerBoton) primerBoton.click();

        // ✅ FIX: también seleccionar primer color para que quede sincronizado
        const primerColor = document.querySelector('.color-selector-item');
        if (primerColor) primerColor.click();
    }, 100);
}

function actualizarPrecioConSelecciones() {
    const precioElemento = document.getElementById('precio-actual');
    if (!precioElemento) return;

    const productoId = productoActual.id || obtenerIdProducto();
    const talla = productoActual.talla || 'M';

    const ledCheckbox = document.getElementById('iluminacion-led');
    const tieneLed = ledCheckbox ? ledCheckbox.checked : false;

    const catalogo = preciosProductos[productoId];
    if (!catalogo) return;

    // ✅ FIX: si no hay material seleccionado, usa el primero disponible
    let material = productoActual.materialSeleccionado;
    if (!material || !catalogo[material]) {
        const firstKey = Object.keys(catalogo)[0];
        if (firstKey) {
            material = firstKey;
            productoActual.materialSeleccionado = firstKey;
            productoActual.materialNombre = firstKey;
        }
    }

    if (material && catalogo[material] && catalogo[material][talla]) {
        let precio = catalogo[material][talla];

        if (tieneLed && productoId === 'puerto') {
            precio += 12900;
        }

        productoActual.precioBase = precio;
        productoActual.precioFinal = precio;
        precioElemento.textContent = precio.toLocaleString('es-ES') + '€';
    } else {
        // ✅ FIX: mostrar placeholder si algo no cuadra
        precioElemento.textContent = '—';
    }
}

// ============================================
// AGREGAR SECCIÓN DE ACCESORIOS PARA EL PRODUCTO ACTUAL
// ============================================
function agregarSeccionAccesorios() {
    const btnPresupuesto = document.getElementById('añadir-presupuesto');
    if (!btnPresupuesto) return;

    const productoId = obtenerIdProducto();

    // ✅ FIX DEFINITIVO: en Cala NO insertamos la sección automática
    // porque ya existe en el HTML (.compat-section).
    if (productoId === 'cala') return;

    // ✅ FIX DEFENSIVO: si ya existe una sección manual, no insertar
    if (document.querySelector('.compat-section')) return;

    // Evita duplicados de la sección generada por JS
    if (document.getElementById('accesorios-section')) return;

    const accesorios = accesoriosPorProducto[productoId];
    if (!accesorios || accesorios.length === 0) return;

    productoActual.id = productoActual.id || productoId;
    productoActual.nombre = obtenerNombreProducto();

    const seccionHTML = `
        <section class="section accesorios-section" id="accesorios-section" style="background: #f8f8f8; padding: 80px 0;">
            <div class="container">
                <div class="section-header text-center mb-5">
                    <span class="section-subtitle">PERSONALIZA TU SISTEMA</span>
                    <h2 class="section-title">Piezas y accesorios compatibles</h2>
                    <div class="divider"></div>
                    <p class="lead mt-3" style="font-size: 1.1rem;">
                      Amplía las posibilidades de tu ${productoActual.nombre} con estos módulos adicionales
                      <br><small style="color:#777;">Precios orientativos. Solo disponible bajo presupuesto.</small>
                    </p>
                </div>
                <div class="row g-4" id="accesorios-grid">
                    ${generarTarjetasAccesorios(accesorios, productoId)}
                </div>
                <div class="text-center mt-5">
                    <a href="coleccion.html" class="btn btn-outline-dark btn-lg">Ver otros sistemas de la colección <i class="fas fa-arrow-right ms-2"></i></a>
                </div>
            </div>
        </section>
    `;

    const footer = document.querySelector('footer');
    if (footer) {
        footer.insertAdjacentHTML('beforebegin', seccionHTML);
    } else {
        document.body.insertAdjacentHTML('beforeend', seccionHTML);
    }

    inicializarBotonesAccesorios();
}

function generarTarjetasAccesorios(accesorios, productoId) {
    if (!accesorios.length) return '<div class="col-12 text-center"><p>No hay accesorios disponibles para este producto</p></div>';

    return accesorios.map(accesorio => `
        <div class="col-lg-4 col-md-6">
            <div class="accesorio-card product-card">
                <div class="product-image" style="aspect-ratio: 1/1;">
                    <img src="${accesorio.imagen}" alt="${accesorio.nombre}" style="object-fit: cover;">
                    <div class="product-overlay">
                        <span class="product-category">Accesorio compatible</span>
                    </div>
                </div>
                <div class="product-info">
                    <h3 style="font-size: 1.5rem;">${accesorio.nombre}</h3>
                    <p class="product-category">Pieza adicional</p>
                    <p>${accesorio.descripcion}</p>
                    <div class="price-tag" style="margin-top: 15px;">
                        ${accesorio.precio.toLocaleString('es-ES')}€
                    </div>
                    <button class="btn-add-accesorio btn-add-to-cart" style="margin-top: 20px; margin-bottom: 0;" data-accesorio-id="${accesorio.id}" data-accesorio-nombre="${accesorio.nombre}" data-accesorio-precio="${accesorio.precio}">
                        <i class="fas fa-plus-circle"></i> Añadir al presupuesto
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

function inicializarBotonesAccesorios() {
    const botones = document.querySelectorAll('.btn-add-accesorio');
    botones.forEach(btn => {
        btn.addEventListener('click', function() {
            const accesorioId = this.dataset.accesorioId;
            const accesorioNombre = this.dataset.accesorioNombre;
            const accesorioPrecio = parseFloat(this.dataset.accesorioPrecio);

            if (!productoActual.materialSeleccionado) {
                alert('Por favor, selecciona primero un material para el producto principal antes de añadir accesorios');
                return;
            }

            const productoId = obtenerIdProducto();
            const accesoriosLista = accesoriosPorProducto[productoId];
            const accesorioInfo = accesoriosLista.find(a => a.id === accesorioId);

            if (accesorioInfo && accesorioInfo.compatibleCon && !accesorioInfo.compatibleCon.includes(productoActual.materialSeleccionado)) {
                alert(`Este accesorio no es compatible con el material "${productoActual.materialNombre}". Por favor, selecciona otro material o elige otro accesorio.`);
                return;
            }

            añadirAlPresupuesto({
                id: accesorioId,
                nombre: `${obtenerNombreProducto()} - ${accesorioNombre}`,
                material: `Accesorio (compatible con ${productoActual.materialNombre}${productoActual.colorSeleccionado ? ` / Color: ${productoActual.colorNombre}` : ''})`,
                talla: 'Accesorio',
                precio: accesorioPrecio,
                esAccesorio: true,
                productoBase: productoActual.id
            });
        });
    });
}

// ============================================
// FUNCIONES DEL PRESUPUESTO
// ============================================
function cargarPresupuesto() {
    const presupuestoGuardado = localStorage.getItem('origenPresupuesto');
    if (presupuestoGuardado) {
        presupuesto = JSON.parse(presupuestoGuardado);
    } else {
        presupuesto = [];
    }
}

function guardarPresupuesto() {
    localStorage.setItem('origenPresupuesto', JSON.stringify(presupuesto));
    actualizarContadorPresupuesto();
}

function actualizarContadorPresupuesto() {
    let presupuestoItem = document.querySelector('.nav-item.presupuesto-item');

    if (!presupuestoItem) {
        const navbar = document.querySelector('.navbar-nav');
        if (!navbar) return;

        presupuestoItem = document.createElement('li');
        presupuestoItem.className = 'nav-item presupuesto-item';

        const presupuestoLink = document.createElement('a');
        presupuestoLink.className = 'nav-link';
        presupuestoLink.href = '#';
        presupuestoLink.id = 'presupuestoLink';
        presupuestoLink.innerHTML = '<i class="fas fa-file-invoice"></i> <span class="presupuesto-contador">0</span>';

        presupuestoItem.appendChild(presupuestoLink);
        navbar.appendChild(presupuestoItem);

        presupuestoLink.addEventListener('click', mostrarPresupuesto);
    }

    const contador = document.querySelector('.presupuesto-contador');
    if (contador) {
        const totalItems = presupuesto.reduce((total, item) => total + item.cantidad, 0);
        contador.textContent = totalItems;

        if (totalItems === 0) {
            contador.style.display = 'none';
        } else {
            contador.style.display = 'flex';
        }
    }
}

function mostrarPresupuesto(e) {
    e.preventDefault();

    const modalHTML = `
        <div class="presupuesto-modal" id="presupuestoModal">
            <div class="presupuesto-modal-content">
                <div class="presupuesto-modal-header">
                    <h3>Mi presupuesto</h3>
                    <button class="presupuesto-close">&times;</button>
                </div>
                <div class="presupuesto-modal-body">
                    ${generarHTMLPresupuesto()}
                </div>
                <div class="presupuesto-modal-footer">
                    <div class="presupuesto-total">
                        <strong>Total estimado: ${calcularTotalPresupuesto()}€</strong>
                        <small class="d-block">*IVA no incluido</small>
                    </div>
                    <button class="btn btn-outline-dark" id="vaciarPresupuesto">Vaciar</button>
                    <button class="btn btn-primary" id="solicitarPresupuesto">Solicitar presupuesto</button>
                </div>
            </div>
        </div>
    `;

    document.body.insertAdjacentHTML('beforeend', modalHTML);

    document.querySelector('.presupuesto-close').addEventListener('click', cerrarPresupuesto);
    document.getElementById('vaciarPresupuesto').addEventListener('click', vaciarPresupuesto);
    document.getElementById('solicitarPresupuesto').addEventListener('click', solicitarPresupuesto);

    window.addEventListener('click', function(e) {
        if (e.target.classList.contains('presupuesto-modal')) {
            cerrarPresupuesto();
        }
    });
}

function generarHTMLPresupuesto() {
    if (presupuesto.length === 0) {
        return '<p class="text-center">Tu lista de productos está vacía</p>';
    }

    let html = '';
    presupuesto.forEach((item, index) => {
        html += `
            <div class="presupuesto-item-detalle">
                <div class="presupuesto-item-info">
                    <h4>${item.nombre}</h4>
                    <p>${item.material} | ${item.talla}</p>
                    <p class="presupuesto-item-precio">${item.precio}€ x ${item.cantidad}</p>
                </div>
                <div class="presupuesto-item-acciones">
                    <button class="btn-eliminar-item" data-index="${index}">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </div>
        `;
    });

    setTimeout(() => {
        document.querySelectorAll('.btn-eliminar-item').forEach(btn => {
            btn.addEventListener('click', function() {
                const index = this.dataset.index;
                eliminarDelPresupuesto(index);
            });
        });
    }, 100);

    return html;
}

function calcularTotalPresupuesto() {
    return presupuesto.reduce((total, item) => total + (item.precio * item.cantidad), 0).toFixed(2);
}

function añadirAlPresupuesto(producto) {
    const existente = presupuesto.find(item =>
        item.id === producto.id &&
        item.material === producto.material &&
        item.talla === producto.talla
    );

    if (existente) {
        existente.cantidad += 1;
    } else {
        presupuesto.push({
            ...producto,
            cantidad: 1
        });
    }

    guardarPresupuesto();
    mostrarNotificacion('Producto añadido a tu lista de presupuesto');
}

function eliminarDelPresupuesto(index) {
    presupuesto.splice(index, 1);
    guardarPresupuesto();

    const modalBody = document.querySelector('.presupuesto-modal-body');
    const modalFooter = document.querySelector('.presupuesto-modal-footer');
    if (modalBody && modalFooter) {
        modalBody.innerHTML = generarHTMLPresupuesto();
        modalFooter.querySelector('.presupuesto-total strong').textContent = `Total estimado: ${calcularTotalPresupuesto()}€`;
    }
}

function vaciarPresupuesto() {
    if (confirm('¿Estás seguro de vaciar tu lista de presupuesto?')) {
        presupuesto = [];
        guardarPresupuesto();
        cerrarPresupuesto();
        mostrarNotificacion('Lista vaciada');
    }
}

function solicitarPresupuesto() {
    if (presupuesto.length === 0) {
        alert('Tu lista de productos está vacía');
        return;
    }

    window.location.href = 'solicitar-presupuesto.html';
}

function cerrarPresupuesto() {
    const modal = document.getElementById('presupuestoModal');
    if (modal) {
        modal.remove();
    }
}

function mostrarNotificacion(mensaje) {
    const notificacion = document.createElement('div');
    notificacion.className = 'notificacion-presupuesto';
    notificacion.textContent = mensaje;
    document.body.appendChild(notificacion);

    setTimeout(() => {
        notificacion.classList.add('show');
    }, 100);

    setTimeout(() => {
        notificacion.classList.remove('show');
        setTimeout(() => {
            notificacion.remove();
        }, 300);
    }, 2000);
}

// ============================================
// FUNCIONES DE PRODUCTO
// ============================================
function inicializarSelectorTallas() {
    const tallaBtns = document.querySelectorAll('.size-btn');
    const precioElemento = document.getElementById('precio-actual');

    if (!tallaBtns.length || !precioElemento) return;

    productoActual.id = obtenerIdProducto();
    productoActual.nombre = obtenerNombreProducto();

    tallaBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            tallaBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            productoActual.talla = this.dataset.talla;
            actualizarPrecioConSelecciones();
        });
    });
}

function inicializarBotonPresupuesto() {
    const btnAñadir = document.getElementById('añadir-presupuesto');
    if (!btnAñadir) return;

    btnAñadir.addEventListener('click', function() {
        if (!productoActual.materialSeleccionado) {
            alert('Por favor, selecciona un material');
            return;
        }

        if (!productoActual.talla) {
            alert('Por favor, selecciona una talla');
            return;
        }

        let materialTexto = productoActual.materialNombre;
        if (productoActual.colorSeleccionado) {
            materialTexto = `${productoActual.materialNombre} (Color: ${productoActual.colorNombre})`;
        }

        añadirAlPresupuesto({
            id: productoActual.id,
            nombre: productoActual.nombre,
            material: materialTexto,
            talla: productoActual.talla,
            precio: productoActual.precioFinal
        });
    });

    const ledCheckbox = document.getElementById('iluminacion-led');
    if (ledCheckbox) {
        ledCheckbox.addEventListener('change', function() {
            actualizarPrecioConSelecciones();
        });
    }
}

function inicializarBotonVerPresupuesto() {
    const btnVer = document.getElementById('ver-presupuesto');
    if (btnVer) {
        btnVer.addEventListener('click', function(e) {
            e.preventDefault();
            mostrarPresupuesto(e);
        });
    }
}

function obtenerIdProducto() {
    const path = window.location.pathname;
    const filename = path.split('/').pop().replace('.html', '').replace('producto-', '');
    return filename;
}

function obtenerNombreProducto() {
    const h1 = document.querySelector('h1');
    return h1 ? h1.textContent.trim() : 'Producto';
}

// ============================================
// FUNCIONES DE UTILIDAD
// ============================================
function iniciarNavbarScroll() {
    window.addEventListener("scroll", function() {
        let navbar = document.querySelector(".navbar");
        if (navbar) {
            if (window.scrollY > 50) {
                navbar.classList.add("scrolled");
            } else {
                navbar.classList.remove("scrolled");
            }
        }
    });
}

function cerrarMenuMovil() {
    const navLinks = document.querySelectorAll('.nav-link');
    const menuCollapse = document.getElementById('menu');

    if (navLinks && menuCollapse) {
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                if (menuCollapse.classList.contains('show')) {
                    menuCollapse.classList.remove('show');
                }
            });
        });
    }
}