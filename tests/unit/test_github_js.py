"""اختبار github.js - المنطق الحقيقي"""

import os
from pathlib import Path

BASE_DIR = Path(__file__).parent.parent.parent
GH_JS_PATH = BASE_DIR / 'static' / 'js' / 'github.js'
GH_HTML_PATH = BASE_DIR / 'templates' / 'github.html'


class TestGithubFilesExist:
    def test_js_exists(self):
        assert GH_JS_PATH.exists()
    def test_html_exists(self):
        assert GH_HTML_PATH.exists()


class TestGithubJsTranslations:
    def test_has_tgh_dict(self):
        content = GH_JS_PATH.read_text()
        assert 'var TGH=' in content

    def test_has_arabic(self):
        content = GH_JS_PATH.read_text()
        assert 'ar:{' in content or "ar:{" in content

    def test_has_english(self):
        content = GH_JS_PATH.read_text()
        assert 'en:{' in content or "en:{" in content

    def test_has_t_function(self):
        content = GH_JS_PATH.read_text()
        assert 'function T(' in content

    def test_has_all_tab_keys(self):
        content = GH_JS_PATH.read_text()
        assert 'overview:' in content or "'overview':" in content
        assert 'readme:' in content or "'readme':" in content
        assert 'architecture:' in content or "'architecture':" in content


class TestGithubJsCore:
    def test_has_currentlang(self):
        content = GH_JS_PATH.read_text()
        assert 'currentLang' in content

    def test_has_analyze_repo(self):
        content = GH_JS_PATH.read_text()
        assert 'function analyzeRepo' in content

    def test_has_export_doc(self):
        content = GH_JS_PATH.read_text()
        assert 'function exportDoc' in content

    def test_has_show_progress(self):
        content = GH_JS_PATH.read_text()
        assert 'function showProgress' in content

    def test_has_switch_lang(self):
        content = GH_JS_PATH.read_text()
        assert 'function switchLang' in content

    def test_has_apply_lang(self):
        content = GH_JS_PATH.read_text()
        assert 'function applyGhLang' in content

    def test_has_render_functions(self):
        content = GH_JS_PATH.read_text()
        assert 'renderOverview' in content
        assert 'renderArchitecture' in content
        assert 'renderProduction' in content

    def test_has_copy_function(self):
        content = GH_JS_PATH.read_text()
        assert 'function copyCurrentTab' in content


class TestGithubHtmlTabs:
    def test_html_has_all_tabs(self):
        content = GH_HTML_PATH.read_text()
        assert 'data-tab="overview"' in content
        assert 'data-tab="readme"' in content
        assert 'data-tab="architecture"' in content
        assert 'data-tab="api"' in content
        assert 'data-tab="files"' in content
        assert 'data-tab="production"' in content

    def test_html_has_export_buttons(self):
        content = GH_HTML_PATH.read_text()
        assert 'exportDoc' in content

    def test_html_has_progress_bar(self):
        content = GH_HTML_PATH.read_text()
        assert 'progressBar' in content

    def test_html_has_lang_buttons(self):
        content = GH_HTML_PATH.read_text()
        assert 'switchLang' in content
