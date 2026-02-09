/**
 * grid.js - Renderizado del grid de píxeles y funcionalidades interactivas
 */

(function () {
  'use strict';

  const grid = document.getElementById('pixel-grid');
  const tooltip = document.getElementById('pixel-tooltip');
  const pixelListContainer = document.getElementById('pixel-list-container');
  const pixelsSoldEl = document.getElementById('pixels-sold');
  const pixelsAvailableEl = document.getElementById('pixels-available');
  const totalRevenueEl = document.getElementById('total-revenue');

  // Mapa de celdas ocupadas: key "x,y" => bloque
  const occupiedCells = new Map();

  /**
   * Inicializar el grid
   */
  function init() {
    buildOccupiedMap();
    renderGrid();
    renderPixelList();
    updateStats();
  }

  /**
   * Construir mapa de celdas ocupadas
   */
  function buildOccupiedMap() {
    occupiedCells.clear();
    PIXEL_BLOCKS.forEach(block => {
      for (let dy = 0; dy < block.height; dy++) {
        for (let dx = 0; dx < block.width; dx++) {
          const key = `${block.x + dx},${block.y + dy}`;
          occupiedCells.set(key, block);
        }
      }
    });
  }

  /**
   * Renderizar el grid usando Canvas para mejor rendimiento
   * y un overlay de divs absolutos para los bloques con enlaces
   */
  function renderGrid() {
    const { cols, rows, cellSize } = GRID_CONFIG;
    const totalWidth = cols * cellSize;
    const totalHeight = rows * cellSize;

    // Contenedor principal del grid
    grid.style.width = totalWidth + 'px';
    grid.style.height = totalHeight + 'px';
    grid.style.position = 'relative';

    // Canvas de fondo (celdas vacías)
    const canvas = document.createElement('canvas');
    canvas.width = totalWidth;
    canvas.height = totalHeight;
    canvas.className = 'grid-canvas';
    const ctx = canvas.getContext('2d');

    // Dibujar fondo (celdas vacías)
    ctx.fillStyle = '#e8e8e8';
    ctx.fillRect(0, 0, totalWidth, totalHeight);

    // Dibujar líneas del grid (sutiles)
    ctx.strokeStyle = '#d0d0d0';
    ctx.lineWidth = 0.5;

    for (let x = 0; x <= cols; x++) {
      ctx.beginPath();
      ctx.moveTo(x * cellSize, 0);
      ctx.lineTo(x * cellSize, totalHeight);
      ctx.stroke();
    }

    for (let y = 0; y <= rows; y++) {
      ctx.beginPath();
      ctx.moveTo(0, y * cellSize);
      ctx.lineTo(totalWidth, y * cellSize);
      ctx.stroke();
    }

    grid.appendChild(canvas);

    // Capa de bloques vendidos (divs posicionados absolutamente)
    const blocksLayer = document.createElement('div');
    blocksLayer.className = 'blocks-layer';
    blocksLayer.style.position = 'absolute';
    blocksLayer.style.top = '0';
    blocksLayer.style.left = '0';
    blocksLayer.style.width = totalWidth + 'px';
    blocksLayer.style.height = totalHeight + 'px';

    PIXEL_BLOCKS.forEach(block => {
      const blockEl = createBlockElement(block);
      blocksLayer.appendChild(blockEl);
    });

    grid.appendChild(blocksLayer);

    // Event listeners para tooltip
    blocksLayer.addEventListener('mousemove', handleMouseMove);
    blocksLayer.addEventListener('mouseleave', hideTooltip);
  }

  /**
   * Crear elemento DOM para un bloque vendido
   */
  function createBlockElement(block) {
    const { cellSize } = GRID_CONFIG;
    const link = document.createElement('a');
    link.href = block.url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.className = 'pixel-block';
    link.title = block.title;
    link.setAttribute('aria-label', `${block.title} - ${block.owner}`);
    link.dataset.blockId = block.id;

    // Posición y tamaño
    link.style.left = (block.x * cellSize) + 'px';
    link.style.top = (block.y * cellSize) + 'px';
    link.style.width = (block.width * cellSize) + 'px';
    link.style.height = (block.height * cellSize) + 'px';

    // Imagen de fondo o color
    if (block.imageUrl) {
      link.style.backgroundImage = `url(${block.imageUrl})`;
      link.style.backgroundSize = 'contain';
      link.style.backgroundPosition = 'center';
      link.style.backgroundRepeat = 'no-repeat';
      link.style.backgroundColor = block.color || '#ffffff';
    } else {
      link.style.backgroundColor = block.color || '#cccccc';
    }

    return link;
  }

  /**
   * Manejar el movimiento del ratón sobre los bloques
   */
  function handleMouseMove(e) {
    const blockEl = e.target.closest('.pixel-block');
    if (blockEl) {
      const blockId = parseInt(blockEl.dataset.blockId);
      const block = PIXEL_BLOCKS.find(b => b.id === blockId);
      if (block) {
        showTooltip(e, block);
      }
    } else {
      hideTooltip();
    }
  }

  /**
   * Mostrar tooltip con información del bloque
   */
  function showTooltip(e, block) {
    const pixels = block.width * block.height * (GRID_CONFIG.cellSize * GRID_CONFIG.cellSize);
    tooltip.innerHTML = `
      <strong>${block.title}</strong><br>
      <span class="tooltip-owner">${block.owner}</span><br>
      <span class="tooltip-size">${block.width * GRID_CONFIG.cellSize}x${block.height * GRID_CONFIG.cellSize} píxeles</span><br>
      <span class="tooltip-url">${block.url}</span>
    `;
    tooltip.style.display = 'block';

    // Posicionar tooltip
    const tooltipRect = tooltip.getBoundingClientRect();
    let left = e.pageX + 15;
    let top = e.pageY + 15;

    // Evitar que se salga de la pantalla
    if (left + tooltipRect.width > window.innerWidth) {
      left = e.pageX - tooltipRect.width - 15;
    }
    if (top + tooltipRect.height > window.innerHeight + window.scrollY) {
      top = e.pageY - tooltipRect.height - 15;
    }

    tooltip.style.left = left + 'px';
    tooltip.style.top = top + 'px';
  }

  /**
   * Ocultar tooltip
   */
  function hideTooltip() {
    tooltip.style.display = 'none';
  }

  /**
   * Actualizar estadísticas
   */
  function updateStats() {
    let totalSoldCells = 0;
    PIXEL_BLOCKS.forEach(block => {
      totalSoldCells += block.width * block.height;
    });

    const totalSoldPixels = totalSoldCells * GRID_CONFIG.cellSize * GRID_CONFIG.cellSize;
    const totalAvailable = GRID_CONFIG.totalPixels - totalSoldPixels;
    const revenue = totalSoldPixels * GRID_CONFIG.pricePerPixel;

    pixelsSoldEl.textContent = totalSoldPixels.toLocaleString('es-ES');
    pixelsAvailableEl.textContent = totalAvailable.toLocaleString('es-ES');
    totalRevenueEl.textContent = '$' + revenue.toLocaleString('es-ES');
  }

  /**
   * Renderizar la lista de píxeles vendidos
   */
  function renderPixelList() {
    if (!pixelListContainer) return;

    if (PIXEL_BLOCKS.length === 0) {
      pixelListContainer.innerHTML = '<p class="no-pixels">Aún no se han vendido píxeles. ¡Sé el primero!</p>';
      return;
    }

    const table = document.createElement('table');
    table.className = 'pixel-table';
    table.innerHTML = `
      <thead>
        <tr>
          <th>#</th>
          <th>Anunciante</th>
          <th>Propietario</th>
          <th>Tamaño</th>
          <th>Píxeles</th>
          <th>Fecha</th>
          <th>Enlace</th>
        </tr>
      </thead>
    `;

    const tbody = document.createElement('tbody');
    PIXEL_BLOCKS.forEach((block, index) => {
      const pixels = block.width * block.height * GRID_CONFIG.cellSize * GRID_CONFIG.cellSize;
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td>${index + 1}</td>
        <td>
          <span class="color-dot" style="background-color: ${block.color}"></span>
          ${block.title}
        </td>
        <td>${block.owner}</td>
        <td>${block.width * GRID_CONFIG.cellSize}x${block.height * GRID_CONFIG.cellSize}px</td>
        <td>${pixels.toLocaleString('es-ES')}</td>
        <td>${new Date(block.date).toLocaleDateString('es-ES')}</td>
        <td><a href="${block.url}" target="_blank" rel="noopener noreferrer">Visitar</a></td>
      `;
      tbody.appendChild(tr);
    });

    table.appendChild(tbody);
    pixelListContainer.appendChild(table);
  }

  // Inicializar cuando el DOM esté listo
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
