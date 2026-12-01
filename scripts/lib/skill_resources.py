"""Canonical copy-only resources carried by individually portable skills."""
from pathlib import Path

CORE = ("route", "define", "implement", "review", "verify")
RECORDING = (*CORE, "learn")
SHARED_RESOURCES = {
    "templates/shared/operational-recording.md": RECORDING,
    "schemas/targeted-recording-v2.schema.json": RECORDING,
    "schemas/rigorloop-records-v4.schema.json": RECORDING,
    "templates/shared/test-quality.md": CORE,
    "templates/shared/test-maintenance.md": CORE,
    "templates/shared/review-reliance.md": CORE,
    "templates/shared/review-assessment.md": ("review",),
    "templates/shared/discovery-support.md": ("define",),
    "templates/shared/requirement-to-delivery-model.md": ("define", "review", "verify"),
}


def shared_copies(root: Path, skill: str):
    for source, consumers in SHARED_RESOURCES.items():
        if skill in consumers:
            path = root / source
            yield path, root / "skills" / skill / "references" / path.name
