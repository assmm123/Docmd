# DocGen - Installation Guide

## Requirements

- Python 3.11+
- pip

## Install

```bash
git clone https://github.com/assmm123/Dokle.git
cd Dokle
pip install -r requirements.txt
```

Run

```bash
python main.py
```

Open: http://127.0.0.1:5000

Docker

```bash
docker build -t docgen .
docker run -p 5000:5000 docgen
```

CLI

```bash
python cli.py analyze app.py
python cli.py github user/repo
```

Dependencies

```
flask, httpx, markdown, fpdf2, requests, pytest, pillow
```

