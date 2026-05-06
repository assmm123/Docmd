"""اختبار app.js - المنطق الحقيقي"""

import os
from pathlib import Path

BASE_DIR = Path(__file__).parent.parent.parent
APP_JS_PATH = BASE_DIR / 'static' / 'js' / 'app.js'
LANG_JS_PATH = BASE_DIR / 'static' / 'js' / 'lang.js'


class TestAppJsExists:
    def test_app_js_file_exists(self):
        assert APP_JS_PATH.exists()

    def test_lang_js_removed(self):
        assert not LANG_JS_PATH.exists()


class TestAppJsContent:
    def test_contains_t_dict(self):
        content = APP_JS_PATH.read_text()
        assert 'var T={' in content

    def test_has_txt_function(self):
        content = APP_JS_PATH.read_text()
        assert 'function Txt(' in content

    def test_contains_switch_lang(self):
        content = APP_JS_PATH.read_text()
        assert 'function switchLang' in content

    def test_contains_apply_lang(self):
        content = APP_JS_PATH.read_text()
        assert 'function applyLang' in content

    def test_contains_copy_function(self):
        content = APP_JS_PATH.read_text()
        assert 'function copyCurrentTab' in content

    def test_contains_render_functions(self):
        content = APP_JS_PATH.read_text()
        assert 'renderOverview' in content
        assert 'renderProduction' in content
