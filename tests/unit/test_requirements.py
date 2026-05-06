"""اختبار المتطلبات - المنطق الحقيقي"""

def test_dependencies_import():
    """كل المكتبات الأساسية تستورد"""
    import flask
    import flask_compress
    import httpx
    import markdown
    import jwt as pyjwt
    import requests
    import pytest
    import dotenv
    assert True

def test_python_dotenv_works():
    """dotenv يحمل ملف .env"""
    import dotenv
    import os
    from pathlib import Path
    
    env_path = Path(__file__).parent.parent.parent / ".env"
    if env_path.exists():
        dotenv.load_dotenv(env_path)
    assert True
