from flask import Flask, jsonify, request
from flask_mysqldb import MySQL
from flask_cors import CORS
from flask_jwt_extended import (
    JWTManager,
    create_access_token,
    jwt_required,
    get_jwt_identity
)
from werkzeug.security import generate_password_hash, check_password_hash

from config_app import Config


# Crear aplicacion
app = Flask(__name__)
app.config.from_object(Config)

# Configurar comunicacion con React
CORS(
    app,
    resources={
        r"/api/*": {
            "origins": "http://localhost:5173"
        }
    }
)

# Inicializar MariaDB y JWT
mariadb = MySQL(app)
jwt = JWTManager(app)


# RUTA PRINCIPAL
@app.route("/")
def inicio():
    return jsonify({
        "mensaje": "Bienvenido a Frutas y Verduras Lupita"
    })


@app.route("/api/test", methods=["GET"])
def comprobar_conexion():

    try:
        cursor = mariadb.connection.cursor()

        cursor.execute("SELECT 1")
        resultado = cursor.fetchone()

        cursor.close()

        return jsonify({
            "mensaje": "Conexion con MariaDB exitosa",
            "resultado": resultado[0]
        }), 200

    except Exception:
        app.logger.exception("ERROR AL CONECTAR CON MARIADB")

        return jsonify({
            "error": "No se pudo conectar con MariaDB"
        }), 500

# REGISTRAR USUARIOS
@app.route("/api/registro", methods=["POST"])
def registro():

    datos = request.get_json(silent=True) or {}

    nombre = datos.get("nombre", "").strip()
    apellidos = datos.get("apellidos", "").strip()
    correo = datos.get("correo", "").strip().lower()
    telefono = datos.get("telefono", "").strip()
    password = datos.get("password", "")

    if not nombre or not apellidos or not correo or not password:
        return jsonify({
            "error": "Todos los campos obligatorios deben completarse"
        }), 400

    if len(password) < 8:
        return jsonify({
            "error": "La contraseña debe tener al menos 8 caracteres"
        }), 400

    try:
        cursor = mariadb.connection.cursor()

        cursor.execute(
            "SELECT id_usuario FROM usuarios WHERE correo = %s",
            (correo,)
        )

        usuario_existente = cursor.fetchone()

        if usuario_existente:
            cursor.close()

            return jsonify({
                "error": "Este correo ya esta registrado"
            }), 409

        password_hash = generate_password_hash(password)

        sql = """
            INSERT INTO usuarios
            (nombre, apellidos, correo, telefono, password_hash)
            VALUES (%s, %s, %s, %s, %s)
        """

        cursor.execute(
            sql,
            (nombre, apellidos, correo, telefono, password_hash)
        )

        mariadb.connection.commit()
        cursor.close()

        return jsonify({
            "mensaje": "Cuenta creada correctamente"
        }), 201

    except Exception:
        mariadb.connection.rollback()

        return jsonify({
            "error": "No fue posible registrar el usuario"
        }), 500


# INICIAR SESION
@app.route("/api/login", methods=["POST"])
def login():

    datos = request.get_json(silent=True) or {}

    correo = datos.get("correo", "").strip().lower()
    password = datos.get("password", "")

    if not correo or not password:
        return jsonify({
            "error": "Ingresa tu correo y contraseña"
        }), 400

    try:
        cursor = mariadb.connection.cursor()

        sql = """
            SELECT id_usuario, nombre, password_hash, rol, activo
            FROM usuarios
            WHERE correo = %s
        """

        cursor.execute(sql, (correo,))
        usuario = cursor.fetchone()

        cursor.close()

        if usuario is None:
            return jsonify({
                "error": "Correo o contraseña incorrectos"
            }), 401

        if not usuario[4]:
            return jsonify({
                "error": "Esta cuenta se encuentra desactivada"
            }), 403

        if not check_password_hash(usuario[2], password):
            return jsonify({
                "error": "Correo o contraseña incorrectos"
            }), 401

        token = create_access_token(
            identity=str(usuario[0])
        )

        return jsonify({
            "mensaje": "Inicio de sesion exitoso",
            "token": token,
            "usuario": usuario[1],
            "tipo": usuario[3]
        }), 200

    except Exception:
        return jsonify({
            "error": "Error al iniciar sesion"
        }), 500


# CONSULTAR PERFIL
@app.route("/api/perfil", methods=["GET"])
@jwt_required()
def perfil():

    id_usuario = get_jwt_identity()

    try:
        cursor = mariadb.connection.cursor()

        sql = """
            SELECT id_usuario, nombre, apellidos, correo, telefono, rol
            FROM usuarios
            WHERE id_usuario = %s
        """

        cursor.execute(sql, (id_usuario,))
        usuario = cursor.fetchone()

        cursor.close()

        if usuario is None:
            return jsonify({
                "error": "Usuario no encontrado"
            }), 404

        return jsonify({
            "datos": {
                "id": usuario[0],
                "nombre": usuario[1],
                "apellidos": usuario[2],
                "correo": usuario[3],
                "telefono": usuario[4],
                "rol": usuario[5]
            }
        }), 200

    except Exception:
        return jsonify({
            "error": "No fue posible consultar el perfil"
        }), 500


# CONSULTAR CATEGORIAS
@app.route("/api/categorias", methods=["GET"])
def obtener_categorias():

    try:
        cursor = mariadb.connection.cursor()

        cursor.execute("""
            SELECT id_categoria, nombre, descripcion
            FROM categorias
            WHERE activa = TRUE
        """)

        resultados = cursor.fetchall()
        cursor.close()

        categorias = []

        for categoria in resultados:
            categorias.append({
                "id": categoria[0],
                "nombre": categoria[1],
                "descripcion": categoria[2]
            })

        return jsonify(categorias), 200

    except Exception:
        return jsonify({
            "error": "No fue posible consultar las categorias"
        }), 500


# CONSULTAR PRODUCTOS
@app.route("/api/productos", methods=["GET"])
def obtener_productos():

    try:
        cursor = mariadb.connection.cursor()

        sql = """
            SELECT
                p.id_producto,
                p.nombre,
                p.descripcion,
                p.precio,
                p.stock,
                p.unidad,
                p.imagen_url,
                c.nombre
            FROM productos p
            INNER JOIN categorias c
                ON p.id_categoria = c.id_categoria
            WHERE p.activo = TRUE
        """

        cursor.execute(sql)
        resultados = cursor.fetchall()

        cursor.close()

        productos = []

        for producto in resultados:
            productos.append({
                "id": producto[0],
                "nombre": producto[1],
                "descripcion": producto[2],
                "precio": float(producto[3]),
                "stock": float(producto[4]),
                "unidad": producto[5],
                "imagen": producto[6],
                "categoria": producto[7]
            })

        return jsonify(productos), 200

    except Exception:
        return jsonify({
            "error": "No fue posible consultar los productos"
        }), 500


# INICIAR SERVIDOR
if __name__ == "__main__":
    app.run(
        host="127.0.0.1",
        port=5000,
        debug=True
    )