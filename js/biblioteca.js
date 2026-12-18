// Agrega aquí nuevos PDFs en el futuro (asegúrate de subir el archivo a la carpeta pdf/)
const DOCUMENTOS_PDF = [
  {
    titulo: "Archivo 1",
    descripcion: "Prueba de PDF",
    categoria: "libros",
    archivo: "pdf/escultismo-para-muchachos.pdf",
  },
  {
    titulo: "Archivo 2",
    descripcion: "Prueba de PDF",
    categoria: "manuales",
    archivo: "pdf/manual-nudos.pdf",
  },
  {
    titulo: "Archivo 3",
    descripcion: "Prueba de PDF",
    categoria: "adelanto",
    archivo: "pdf/plan-de-adelanto.pdf",
  },
  {
    titulo: "Archivo 4",
    descripcion: "Prueba de PDF",
    categoria: "apoyo",
    archivo: "pdf/autorizacion-padres.pdf",
  },
  {
    titulo: "Archivo 5",
    descripcion: "Prueba de PDF",
    categoria: "secciones",
    archivo: "pdf/cancionero-secciones.pdf",
  },
];

const contenedorPdfs = document.getElementById("listaPdfs");
const inputBuscador = document.getElementById("buscadorBiblioteca");
const filtrosCategoria = document.querySelectorAll(
  ".lista-biblioteca li[data-categoria]",
);
const mensajeSinResultados = document.getElementById("sinResultados");

let categoriaActiva = "todos";

function renderizarDocumentos() {
  const texto = (inputBuscador ? inputBuscador.value : "").toLowerCase().trim();

  const filtrados = DOCUMENTOS_PDF.filter((doc) => {
    const coincideCategoria =
      categoriaActiva === "todos" || doc.categoria === categoriaActiva;
    const coincideTexto =
      !texto ||
      doc.titulo.toLowerCase().includes(texto) ||
      doc.descripcion.toLowerCase().includes(texto) ||
      doc.categoria.toLowerCase().includes(texto);
    return coincideCategoria && coincideTexto;
  });

  if (!contenedorPdfs) return;

  contenedorPdfs.innerHTML = filtrados
    .map(
      (doc) => `
        <div class="pdf-item">
          <h4>${doc.titulo}</h4>
          <p>${doc.descripcion}</p>
          <div class="pdf-acciones">
            <a href="${doc.archivo}" target="_blank" rel="noopener noreferrer" class="btn-ver">Ver PDF</a>
            <a href="${doc.archivo}" download class="btn-descargar">Descargar</a>
          </div>
        </div>
      `,
    )
    .join("");

  if (mensajeSinResultados) {
    mensajeSinResultados.style.display =
      filtrados.length === 0 ? "block" : "none";
  }
}

filtrosCategoria.forEach((item) => {
  item.style.cursor = "pointer";
  item.addEventListener("click", () => {
    filtrosCategoria.forEach((li) => li.classList.remove("activo"));
    item.classList.add("activo");
    categoriaActiva = item.dataset.categoria;
    renderizarDocumentos();
  });
});

if (inputBuscador) {
  inputBuscador.addEventListener("input", renderizarDocumentos);
}

renderizarDocumentos();
