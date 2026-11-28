# -*- coding: utf-8 -*-
"""
Script automatizado para capturar pantallas reales de PlanoClaro con Microsoft Edge headless.
"""
import os
import time
import subprocess
import threading
from http.server import SimpleHTTPRequestHandler, HTTPServer
from pathlib import Path

PORT = 8089
BASE_DIR = Path(__file__).resolve().parent.parent / "planoclaro"
OUT_DIR = BASE_DIR / "capturas"
OUT_DIR.mkdir(parents=True, exist_ok=True)

EDGE_EXE = r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"

class QuietHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(BASE_DIR), **kwargs)
    def log_message(self, format, *args):
        pass

def start_server():
    httpd = HTTPServer(('127.0.0.1', PORT), QuietHandler)
    server_thread = threading.Thread(target=httpd.serve_forever, daemon=True)
    server_thread.start()
    return httpd

def capture(url, out_name, width=1440, height=900, delay=2500):
    out_path = OUT_DIR / out_name
    args = [
        EDGE_EXE,
        "--headless=new",
        "--disable-gpu",
        f"--window-size={width},{height}",
        f"--screenshot={str(out_path)}",
        f"--virtual-time-budget={delay}",
        url
    ]
    print(f"Capturando {out_name} desde {url} ({width}x{height})...")
    res = subprocess.run(args, capture_output=True)
    if out_path.exists():
        print(f"  ✔ Creada: {out_name} ({out_path.stat().st_size} bytes)")
    else:
        print(f"  ✘ Falló {out_name}: {res.stderr.decode('utf-8', errors='ignore')}")

def main():
    server = start_server()
    time.sleep(1)

    capturas = [
        ("http://127.0.0.1:8089/", "figura1_inicio.png", 1440, 900),
        ("http://127.0.0.1:8089/?vista=cuestionario", "figura3_cuestionario.png", 1440, 900),
        ("http://127.0.0.1:8089/?vista=resultados", "figura4_catalogo.png", 1440, 900),
        ("http://127.0.0.1:8089/?vista=resultados", "figura5_tarjeta.png", 1440, 900),
        ("http://127.0.0.1:8089/?vista=comparar", "figura6_comparador.png", 1440, 900),
        ("http://127.0.0.1:8089/#ahorro", "figura7_ahorro.png", 1440, 900),
        ("http://127.0.0.1:8089/#reclamos", "figura8_reclamos.png", 1440, 900),
        ("http://127.0.0.1:8089/#destinos", "figura9_viajes.png", 1440, 900),
        ("http://127.0.0.1:8089/?vista=resultados", "figura10_movil.png", 390, 844),
        ("http://127.0.0.1:8089/", "figura2_menu.png", 1440, 900),
    ]

    for url, nombre, w, h in capturas:
        capture(url, nombre, w, h)
        time.sleep(0.5)

    print("\nProceso de captura finalizado.")

if __name__ == "__main__":
    main()
