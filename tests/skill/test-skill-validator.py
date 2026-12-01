#!/usr/bin/env python3
"""Canonical skill integrity and a meaningful missing-resource counterexample."""
import os
import re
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
        self.assertEqual((ROOT / 'skills/VERSION').read_text().strip(), '4.0.0')
        expected = {'route', 'define', 'implement', 'review', 'verify', 'vision', 'learn'}
        with tempfile.TemporaryDirectory() as temporary:
            bundle = Path(temporary) / 'skills'
            shutil.copytree(ROOT / 'skills', bundle)
            self.assertEqual({p.parent.name for p in bundle.glob('*/SKILL.md')}, expected)
            listed = re.findall(r'\]\(([a-z-]+)/SKILL\.md\)', (bundle / 'README.md').read_text())
            self.assertCountEqual(listed, expected)
            self.assertEqual((bundle / 'LICENSE').read_bytes(), (ROOT / 'LICENSE').read_bytes())
            references = bundle / 'review/references'
            criteria = (references / 'rem-methods-requirement-analysis.md').read_text()
            for method in ['rem-methods-5w2h.md', 'rem-methods-scenario-analysis.md']:
                self.assertIn(f']({method})', criteria)
                self.assertTrue((references / method).is_file())
            isolated = validate(bundle)
            self.assertEqual(isolated.returncode, 0, isolated.stdout + isolated.stderr)

    def test_shared_resource_drift_is_detected_and_repaired(self):
        with tempfile.TemporaryDirectory() as temporary:
            root = Path(temporary)
            for folder in ('skills', 'templates/shared', 'schemas', 'rem'):
                shutil.copytree(ROOT / folder, root / folder)
            for file in ('scripts/project-operational-guidance.py', 'scripts/lib/skill_resources.py'):
                (root / file).parent.mkdir(parents=True, exist_ok=True)
                shutil.copy2(ROOT / file, root / file)

            def project(*flags):
                return subprocess.run([sys.executable, 'scripts/project-operational-guidance.py', *flags],
                                      cwd=root, capture_output=True, text=True)

            skill = root / 'skills/review/references'
            policy = skill / 'review-reliance.md'
            method = skill / 'rem-methods-requirement-analysis.md'
            expected = {p: p.read_bytes() for p in (policy, method)}
            clean = project('--check')
            self.assertEqual(clean.returncode, 0, clean.stderr)
            policy.write_text('stale policy')
            method.unlink()
            drift = project('--check')
            self.assertNotEqual(drift.returncode, 0)
            for path in expected:
                self.assertIn(path.name, drift.stderr)
            self.assertEqual(policy.read_text(), 'stale policy')
            self.assertFalse(method.exists())
            repair = project()
            self.assertEqual(repair.returncode, 0, repair.stderr)
            self.assertEqual({p: p.read_bytes() for p in expected}, expected)
            check = project('--check')
            self.assertEqual(check.returncode, 0, check.stderr)
            stamps = {p: p.stat().st_mtime_ns for p in expected}
            repeat = project()
            self.assertEqual(repeat.returncode, 0, repeat.stderr)
            self.assertEqual({p: p.stat().st_mtime_ns for p in expected}, stamps)

            # The catalog owns valid skill names, including skills without record schemas.
            config = root / 'scripts/lib/skill_resources.py'
            source = config.read_text()
            canonical = 'templates/shared/review-assessment.md'
            config.write_text(source + f'\nSHARED_RESOURCES[{canonical!r}] = ("review", "vision", "revieew")\n')
            for flags in (('--check',), ()):
                rejected = project(*flags)
                self.assertNotEqual(rejected.returncode, 0)
                self.assertIn('revieew', rejected.stderr)
                self.assertFalse((root / 'skills/revieew').exists())
                self.assertFalse((root / 'skills/vision/references/review-assessment.md').exists())
            config.write_text(source + f'\nSHARED_RESOURCES[{canonical!r}] = ("review", "vision")\n')
            extended = project()
            self.assertEqual(extended.returncode, 0, extended.stderr)
            self.assertEqual((root / 'skills/vision/references/review-assessment.md').read_bytes(),
                             (root / canonical).read_bytes())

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
