"""اختبار index.html - المنطق الحقيقي"""

import os
from pathlib import Path

BASE_DIR = Path(__file__).parent.parent.parent
INDEX_PATH = BASE_DIR / 'templates' / 'index.html'
APP_JS_PATH = BASE_DIR / 'static' / 'js' / 'app.js'


class TestIndexHtmlExists:
    def test_file_exists(self):
        assert INDEX_PATH.exists()


class TestIndexHtmlLangButtons:
    def test_has_ar_button(self):
        content = INDEX_PATH.read_text()
        assert "switchLang('ar')" in content

    def test_has_en_button(self):
        content = INDEX_PATH.read_text()
        assert "switchLang('en')" in content

    def test_has_btnAr(self):
        content = INDEX_PATH.read_text()
        assert 'id="btnAr"' in content

    def test_has_btnEn(self):
        content = INDEX_PATH.read_text()
        assert 'id="btnEn"' in content


class TestSwitchLangInAppJs:
    def test_switchlang_in_app_js(self):
        content = APP_JS_PATH.read_text()
        assert 'function switchLang' in content

    def test_applylang_in_app_js(self):
        content = APP_JS_PATH.read_text()
        assert 'function applyLang' in content


class TestIndexHtmlStructure:
    def test_has_header(self):
        content = INDEX_PATH.read_text()
        assert 'class="header"' in content

    def test_has_dropzone(self):
        content = INDEX_PATH.read_text()
        assert 'id="dropzone"' in content

    def test_has_results_area(self):
        content = INDEX_PATH.read_text()
        assert 'id="resultsArea"' in content

    def test_has_6_tabs(self):
        content = INDEX_PATH.read_text()
        assert 'data-tab="overview"' in content
        assert 'data-tab="readme"' in content
        assert 'data-tab="architecture"' in content
        assert 'data-tab="api"' in content
        assert 'data-tab="files"' in content
        assert 'data-tab="production"' in content

    def test_has_export_buttons(self):
        content = INDEX_PATH.read_text()
        assert 'id="btnMD"' in content
        assert 'id="btnHTML"' in content
        assert 'id="btnPDF"' in content
        assert 'id="btnZIP"' in content

    def test_has_github_icon(self):
        content = INDEX_PATH.read_text()
        assert 'github-page' in content
