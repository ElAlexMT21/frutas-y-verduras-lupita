import os
from pathlib import Path
from dotenv import load_dotenv

# Cargar las variables del archivo .env
RUTA_ENV = Path(__file__).resolve().parent / ".env"
load_dotenv(RUTA_ENV)


class Config:

    # Claves de seguridad
    SECRET_KEY = os.getenv("SECRET_KEY")
    JWT_SECRET_KEY = os.getenv("JWT_SECRET_KEY")

    # Configuración de MariaDB
    MYSQL_HOST = os.getenv("MYSQL_HOST")
    MYSQL_USER = os.getenv("MYSQL_USER")
    MYSQL_PASSWORD = os.getenv("MYSQL_PASSWORD")
    MYSQL_DB = os.getenv("MYSQL_DATABASE")

    # Configuración adicional
    MYSQL_PORT = 3306
    MYSQL_CONNECT_TIMEOUT = 10