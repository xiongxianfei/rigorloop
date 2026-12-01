#!/usr/bin/env python3
"""Canonical skill integrity and a meaningful missing-resource counterexample."""
import os
import shutil
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path
ROOT = Path(__file__).resolve().parents[2]

def validate(path):
    return subprocess.run([sys.executable, str(ROOT / 'scripts/validate-skills.py'), str(path)], cwd=ROOT, text=True, capture_output=True)

class SkillIntegrityTests(unittest.TestCase):
    def test_canonical_skills_and_resources(self):
        result = validate(ROOT / 'skills')
        self.assertEqual(result.returncode, 0, result.stdout + result.stderr)
        self.assertEqual((ROOT / 'skills/VERSION').read_text().strip(), '3.0.0')
        expected = {'route', 'define', 'implement', 'review', 'verify', 'vision', 'learn', 'pr'}
        with tempfile.TemporaryDirectory() as temporary:
            bundle = Path(temporary) / 'skills'
            shutil.copytree(ROOT / 'skills', bundle)
            self.assertEqual({p.parent.name for p in bundle.glob('*/SKILL.md')}, expected)
            self.assertEqual((bundle / 'LICENSE').read_bytes(), (ROOT / 'LICENSE').read_bytes())
            references = bundle / 'review/references'
            criteria = (references / 'rem-methods-requirement-analysis.md').read_text()
            for method in ['rem-methods-5w2h.md', 'rem-methods-scenario-analysis.md']:
                self.assertIn(f']({method})', criteria)
                self.assertTrue((references / method).is_file())
            isolated = validate(bundle)
            self.assertEqual(isolated.returncode, 0, isolated.stdout + isolated.stderr)

    def test_retired_installers_preserve_existing_projects(self):
        cli = ROOT / 'packages/rigorloop/dist/bin/rigorloop.js'
        for target, discovery in [('codex', '.agents'), ('claude', '.claude')]:
            with self.subTest(target=target), tempfile.TemporaryDirectory() as temporary:
                project = Path(temporary)
                original = project / discovery / 'skills' / 'route' / 'SKILL.md'
                original.parent.mkdir(parents=True)
                original.write_text('local instructions')
                initial_paths = set(project.rglob('*'))
                result = subprocess.run(
                    ['node', str(cli), 'init', target, '--force'],
                    cwd=project, capture_output=True, text=True,
                    env={**os.environ, 'RIGORLOOP_LOG_DIR': str(project / 'diagnostics')},
                )
                self.assertEqual(result.returncode, 4, result.stdout + result.stderr)
                self.assertIn('skills/', result.stdout + result.stderr)
                self.assertEqual(set(project.rglob('*')), initial_paths)
                self.assertEqual(original.read_text(), 'local instructions')

    def test_missing_declared_resource_is_rejected(self):
        with tempfile.TemporaryDirectory() as temporary:
            skill = Path(temporary) / 'route'
            shutil.copytree(ROOT / 'skills/route', skill)
            control = validate(skill)
            self.assertEqual(control.returncode, 0, control.stdout + control.stderr)
            resource = skill / 'references/operational-recording.md'
            resource.unlink()
            result = validate(skill)
            self.assertNotEqual(result.returncode, 0)
            self.assertIn('operational-recording.md', result.stderr)
            self.assertFalse(resource.exists())
if __name__ == '__main__':
    unittest.main()
