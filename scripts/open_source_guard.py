#!/usr/bin/env python3
"""Check repository-record integrity, not legal compliance or ownership."""
from hashlib import sha1
from pathlib import Path
import re
import sys

ROOT = Path(__file__).resolve().parents[1]
# Git blob of the Apache-2.0 root LICENSE adopted on 2026-12-28.
# An authorized future license change must explicitly review this baseline.
LICENSE_BASELINE = "98f705efd27dc01da65d42fc5a02cfaddbb5db58"
REQUIRED = {
    "LICENSE": ("Apache License", "Version 2.0, January 2004"),
    "LICENSE-MIGRATION-PROPOSAL.md": (
        "Current root license: Apache-2.0", "Historical license: LicenseRef-MITNC-1.1",
        "not OSI-approved Open Source", "2026-12-28",
    ),
    "OPEN_SOURCE_PRINCIPLES.md": (
        "Fair and evidence-based enforcement", "Apache-2.0",
        "LicenseRef-MITNC-1.1",
    ),
    "docs/OPEN_SOURCE_PROTECTION_SYSTEM.md": ("Incident workflow",),
    "NOTICE": ("Apache License, Version 2.0", "NOT automatically", "template"),
    "THIRD_PARTY_NOTICES.md": ("Third-Party Notices", "Audit status:"),
    "PROVENANCE.yml": ("schema_version: 1", "audit_status:"),
}


def validate(records):
    errors = []
    for rel, markers in REQUIRED.items():
        if rel not in records:
            errors.append(f"Missing required record: {rel}")
            continue
        for marker in markers:
            if marker not in records[rel]:
                errors.append(f"Expected marker {marker!r} not found in {rel}")

    if "LICENSE" in records:
        payload = records["LICENSE"].encode("utf-8")
        blob = sha1(f"blob {len(payload)}\0".encode("ascii") + payload).hexdigest()
        if blob != LICENSE_BASELINE:
            errors.append("Root LICENSE differs from the recorded Apache-2.0 baseline; review the change, migration record and guard together.")
    provenance = records.get("PROVENANCE.yml", "")
    identity = re.search(r'^repository:\s*"KitvisetLabs/([^"/]+)"\s*$', provenance, re.MULTILINE)
    if "PROVENANCE.yml" in records and not identity:
        errors.append("PROVENANCE.yml must identify its KitvisetLabs repository")
    if identity and "NOTICE" in records:
        if records["NOTICE"].splitlines()[0:1] != [identity.group(1)]:
            errors.append("NOTICE heading does not match the repository name in PROVENANCE.yml")
    return errors


def regression_check(records):
    # Verify that missing records, modified license text, stale migration markers
    # and a copied/mismatched NOTICE heading are actually rejected.
    cases = (
        ("NOTICE missing", {k: v for k, v in records.items() if k != "NOTICE"}),
        ("root license changed", dict(records, LICENSE=records["LICENSE"] + "\nchanged\n")),
        ("current migration marker missing", {**records, "LICENSE-MIGRATION-PROPOSAL.md":
            records["LICENSE-MIGRATION-PROPOSAL.md"].replace("Current root license: Apache-2.0", "")}),
        ("historical marker missing", {**records, "LICENSE-MIGRATION-PROPOSAL.md":
            records["LICENSE-MIGRATION-PROPOSAL.md"].replace("Historical license: LicenseRef-MITNC-1.1", "")}),
        ("NOTICE title mismatched", {**records, "NOTICE":
            "WRONG REPOSITORY\n" + "\n".join(records["NOTICE"].splitlines()[1:])}),
    )
    return [f"Regression check accepted invalid fixture: {name}" for name, bad in cases if not validate(bad)]


def main():
    records, errors = {}, []
    for rel in REQUIRED:
        path = ROOT / rel
        if not path.is_file():
            continue
        try:
            records[rel] = path.read_text(encoding="utf-8")
        except (OSError, UnicodeError) as exc:
            errors.append(f"Unable to read {rel}: {exc}")
    errors.extend(validate(records))
    if not errors:
        errors.extend(regression_check(records))
    if errors:
        print("OPEN SOURCE RECORD CHECK: FAILED")
        for item in errors:
            print(f" - {item}")
        return 1

    print("OPEN SOURCE RECORD CHECK: PASSED")
    print("Apache-2.0 baseline, historical migration, core policy, notice and provenance records are consistent.")
    print("Five negative regression fixtures were rejected.")
    print("LIMITATION: this check does not audit every dependency, establish ownership, detect copying, or determine anyone's beliefs or eligibility.")
    if 'audit_status: "template_only_not_yet_audited"' in records["PROVENANCE.yml"]:
        print("ACTION REQUIRED: complete PROVENANCE.yml and THIRD_PARTY_NOTICES.md before claiming a full provenance audit.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
