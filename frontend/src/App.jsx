import { useEffect, useState } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  useNavigate
} from "react-router-dom";

import { api } from "./services/api";

import Login from "./componentes/Login";
import Registro from "./componentes/Registro";
import Perfil from "./componentes/Perfil";

import "./App.css";

// Productos de ejemplo mientras agregamos productos a MariaDB
const productosDemo = [
  {
    id: 1,
    nombre: "Manzana roja",
    descripcion: "Dulce, fresca y deliciosa.",
    precio: 38,
    stock: 20,
    unidad: "kg",
    categoria: "Frutas"
  },
  {
    id: 2,
    nombre: "Plátano",
    descripcion: "Perfecto para tus desayunos.",
    precio: 24,
    stock: 30,
    unidad: "kg",
    categoria: "Frutas"
  },
  {
    id: 3,
    nombre: "Naranja",
    descripcion: "Ideal para preparar jugos.",
    precio: 28,
    stock: 25,
    unidad: "kg",
    categoria: "Frutas"
  },
  {
    id: 4,
    nombre: "Fresas",
    descripcion: "Frescas y llenas de sabor.",
    precio: 55,
    stock: 15,
    unidad: "kg",
    categoria: "Frutas"
  },
  {
    id: 5,
    nombre: "Zanahoria",
    descripcion: "Fresca y crujiente.",
    precio: 18,
    stock: 25,
    unidad: "kg",
    categoria: "Verduras"
  },
  {
    id: 6,
    nombre: "Brócoli",
    descripcion: "Ideal para una alimentación saludable.",
    precio: 32,
    stock: 12,
    unidad: "pieza",
    categoria: "Verduras"
  },
  {
    id: 7,
    nombre: "Aguacate",
    descripcion: "Cremoso y delicioso.",
    precio: 48,
    stock: 18,
    unidad: "kg",
    categoria: "Frutas"
  },
  {
    id: 8,
    nombre: "Tomate",
    descripcion: "Un ingrediente básico en tu cocina.",
    precio: 26,
    stock: 30,
    unidad: "kg",
    categoria: "Hortalizas"
  }
];

// Identificar el emoji correspondiente a cada producto
function obtenerIcono(nombre) {

  const producto = nombre.toLowerCase();

  if (producto.includes("manzana")) return "🍎";
  if (producto.includes("plátano") || producto.includes("platano")) return "🍌";
  if (producto.includes("naranja")) return "🍊";
  if (producto.includes("fresa")) return "🍓";
  if (producto.includes("zanahoria")) return "🥕";
  if (producto.includes("brócoli") || producto.includes("brocoli")) return "🥦";
  if (producto.includes("aguacate")) return "🥑";
  if (producto.includes("tomate")) return "🍅";

  return "🥬";
}

// Página principal de la tienda
function Inicio() {

  const [productos, setProductos] = useState(productosDemo);
  const [categorias, setCategorias] = useState([
    "Todos",
    "Frutas",
    "Verduras",
    "Hortalizas",
    "Otros productos"
  ]);

  const [categoriaActiva, setCategoriaActiva] = useState("Todos");
  const [busqueda, setBusqueda] = useState("");
  const [carrito, setCarrito] = useState(0);
  const [modoDemo, setModoDemo] = useState(true);

  // Consultar productos y categorías desde Flask
  useEffect(() => {

    const cargarCatalogo = async () => {

      const respuestaProductos = await api.productos();
      const respuestaCategorias = await api.categorias();

      // Cargar productos si existen en MariaDB
      if (
        Array.isArray(respuestaProductos) &&
        respuestaProductos.length > 0
      ) {
        setProductos(respuestaProductos);
        setModoDemo(false);
      }

      // Cargar categorías de MariaDB
      if (
        Array.isArray(respuestaCategorias) &&
        respuestaCategorias.length > 0
      ) {
        const nombres = respuestaCategorias.map(
          (categoria) => categoria.nombre
        );

        setCategorias(["Todos", ...nombres]);
      }
    };

    cargarCatalogo();

  }, []);

  // Filtrar productos por nombre y categoría
  const productosFiltrados = productos.filter((producto) => {

    const coincideCategoria =
      categoriaActiva === "Todos" ||
      producto.categoria?.toLowerCase() === categoriaActiva.toLowerCase();

    const coincideBusqueda =
      producto.nombre.toLowerCase().includes(busqueda.toLowerCase());

    return coincideCategoria && coincideBusqueda;
  });

  // Formatear los precios en pesos mexicanos
  const formatoPrecio = (precio) => {

    return new Intl.NumberFormat("es-MX", {
      style: "currency",
      currency: "MXN"
    }).format(precio);
  };

  return (

    <div className="pagina">

      {/* ENCABEZADO */}

      <header className="encabezado">

        <div className="contenedor barra-navegacion">

          <a href="#inicio" className="logo">

            <span className="logo-icono">🥑</span>

            <span>
              <strong>Frutas y Verduras</strong>
              <small>LUPITA</small>
            </span>

          </a>

          <nav className="menu">

            <a href="#inicio">Inicio</a>
            <a href="#productos">Productos</a>
            <a href="#nosotros">Nosotros</a>
            <a href="#contacto">Contacto</a>

            <Link to="/login">Iniciar sesión</Link>
            <Link to="/registro">Registrarse</Link>

          </nav>

          <button className="boton-carrito">
            🛒 Mi carrito <span>{carrito}</span>
          </button>

        </div>

      </header>

      <main>

        {/* PRESENTACIÓN */}

        <section className="hero" id="inicio">

          <div className="contenedor hero-contenido">

            <div className="hero-texto">

              <span className="etiqueta">
                🌱 Frescura para tu hogar
              </span>

              <h1>
                Lo mejor de la
                <span> naturaleza </span>
                en tu mesa.
              </h1>

              <p>
                Encuentra frutas y verduras frescas para ti y tu familia.
                Productos seleccionados con cariño y calidad.
              </p>

              <a href="#productos" className="boton-principal">
                Explorar productos →
              </a>

              <div className="hero-datos">

                <div>
                  <strong>100%</strong>
                  <span>Frescura</span>
                </div>

                <div>
                  <strong>Natural</strong>
                  <span>Calidad</span>
                </div>

                <div>
                  <strong>🥬</strong>
                  <span>Variedad</span>
                </div>

              </div>

            </div>

            <div className="hero-imagen">

              <div className="circulo-fondo"></div>

              <span className="fruta fruta-uno">🍎</span>
              <span className="fruta fruta-dos">🍊</span>
              <span className="fruta fruta-tres">🥑</span>
              <span className="fruta fruta-cuatro">🍓</span>
              <span className="fruta fruta-cinco">🥕</span>
              <span className="fruta fruta-seis">🥦</span>

              <div className="mensaje-frescura">
                <span>🌿</span>

                <div>
                  <strong>Siempre fresco</strong>
                  <small>Calidad para tu familia</small>
                </div>
              </div>

            </div>

          </div>

        </section>

        {/* BENEFICIOS */}

        <section className="beneficios">

          <div className="contenedor beneficios-grid">

            <div className="beneficio">
              <span>🍃</span>

              <div>
                <strong>Productos frescos</strong>
                <small>Calidad en cada compra</small>
              </div>
            </div>

            <div className="beneficio">
              <span>🥗</span>

              <div>
                <strong>Variedad para todos</strong>
                <small>Frutas y verduras</small>
              </div>
            </div>

            <div className="beneficio">
              <span>❤️</span>

              <div>
                <strong>Atención cercana</strong>
                <small>Compras con confianza</small>
              </div>
            </div>

          </div>

        </section>

        {/* CATÁLOGO */}

        <section className="seccion-productos" id="productos">

          <div className="contenedor">

            <div className="titulo-seccion">

              <span className="etiqueta">
                🛒 Nuestra tienda
              </span>

              <h2>
                Productos <span>frescos</span>
              </h2>

              <p>
                Encuentra tus favoritos y disfruta de su sabor natural.
              </p>

            </div>

            {modoDemo && (
              <div className="aviso-demo">
                Mostrando productos de ejemplo mientras registramos
                nuestro inventario.
              </div>
            )}

            {/* BUSCADOR */}

            <div className="controles-productos">

              <div className="buscador">

                <span>🔎</span>

                <input
                  type="text"
                  placeholder="Buscar frutas o verduras..."
                  value={busqueda}
                  onChange={(e) => setBusqueda(e.target.value)}
                />

              </div>

              {/* FILTROS */}

              <div className="filtros">

                {categorias.map((categoria) => (

                  <button
                    key={categoria}
                    className={
                      categoriaActiva === categoria
                        ? "filtro activo"
                        : "filtro"
                    }
                    onClick={() => setCategoriaActiva(categoria)}
                  >
                    {categoria}
                  </button>

                ))}

              </div>

            </div>

            {/* PRODUCTOS */}

            <div className="productos-grid">

              {productosFiltrados.map((producto) => (

                <article className="tarjeta-producto" key={producto.id}>

                  <div className="producto-imagen">

                    {producto.imagen ? (

                      <img
                        src={producto.imagen}
                        alt={producto.nombre}
                      />

                    ) : (

                      <span>{obtenerIcono(producto.nombre)}</span>

                    )}

                    <span className="etiqueta-producto">
                      Fresco
                    </span>

                  </div>

                  <div className="producto-informacion">

                    <small className="producto-categoria">
                      {producto.categoria}
                    </small>

                    <h3>{producto.nombre}</h3>

                    <p>{producto.descripcion}</p>

                    <div className="producto-pie">

                      <div>
                        <strong>
                          {formatoPrecio(producto.precio)}
                        </strong>

                        <small> / {producto.unidad}</small>
                      </div>

                      <button
                        className="boton-agregar"
                        disabled={Number(producto.stock) <= 0}
                        onClick={() => setCarrito(carrito + 1)}
                      >
                        {Number(producto.stock) > 0 ? "+" : "Agotado"}
                      </button>

                    </div>

                  </div>

                </article>

              ))}

            </div>

            {productosFiltrados.length === 0 && (
              <div className="sin-productos">
                <span>🍃</span>
                <h3>No encontramos productos</h3>
                <p>Intenta con otra búsqueda.</p>
              </div>
            )}

          </div>

        </section>

        {/* NOSOTROS */}

        <section className="nosotros" id="nosotros">

          <div className="contenedor nosotros-contenido">

            <div className="nosotros-ilustracion">
              <span>🍎</span>
              <span>🥑</span>
              <span>🥕</span>
              <span>🍊</span>
              <span>🥬</span>
            </div>

            <div className="nosotros-texto">

              <span className="etiqueta">
                💚 Conócenos
              </span>

              <h2>
                Somos Frutas y
                <span> Verduras Lupita</span>
              </h2>

              <p>
                Queremos acercarte a una gran variedad de productos frescos
                para que disfrutes de alimentos de calidad en tu hogar.
              </p>

              <p>
                Nuestra tienda busca hacer más fácil la consulta de
                productos, precios y disponibilidad.
              </p>

            </div>

          </div>

        </section>

        {/* CONTACTO */}

        <section className="contacto" id="contacto">

          <div className="contenedor contacto-contenido">

            <span>🥬</span>

            <h2>¡Gracias por visitarnos!</h2>

            <p>
              Frutas y Verduras Lupita, productos frescos para tu familia.
            </p>

            <a href="#inicio" className="boton-principal">
              Volver al inicio ↑
            </a>

          </div>

        </section>

      </main>

      {/* PIE DE PÁGINA */}

      <footer className="footer">

        <div className="contenedor footer-contenido">

          <div className="logo footer-logo">
            <span className="logo-icono">🥑</span>

            <span>
              <strong>Frutas y Verduras</strong>
              <small>LUPITA</small>
            </span>
          </div>

          <p>
            © {new Date().getFullYear()} Frutas y Verduras Lupita.
            Todos los derechos reservados.
          </p>

          <a href="#inicio">Volver arriba ↑</a>

        </div>

      </footer>

    </div>

  );
}


// Página provisional del administrador
function Admin() {

  const navigate = useNavigate();

  return (

    <div className="formulario-contenedor">

      <h2>Panel de administración</h2>

      <p>
        Bienvenido a Frutas y Verduras Lupita.
      </p>

      <p>
        El panel de administración está en desarrollo.
      </p>

      <button onClick={() => navigate("/perfil")}>
        Mi perfil
      </button>

      <button
        className="boton-regresar"
        onClick={() => {

          localStorage.removeItem("token");
          localStorage.removeItem("usuario");
          localStorage.removeItem("tipo");

          navigate("/login");
        }}
      >
        Cerrar sesión
      </button>

    </div>

  );
}


// Conectar todas las páginas mediante React Router
function App() {

  return (

    <BrowserRouter>

      <Routes>

        <Route path="/" element={<Inicio />} />

        <Route path="/registro" element={<Registro />} />

        <Route path="/login" element={<Login />} />

        <Route path="/perfil" element={<Perfil />} />

        <Route path="/admin" element={<Admin />} />

      </Routes>

    </BrowserRouter>

  );
}

export default App;