#!/usr/bin/env python3
"""Génère ai-models.js : impact des usages d'IA générative calculé par EcoLogits.

    uv run --with ecologits==0.12.0 tools/build-ai-models.py

Changer la version ci-dessus et relire MODELS à chaque mise à jour d'EcoLogits.
"""

import json
from importlib.metadata import version
from pathlib import Path

from ecologits.estimations import text_impacts

OUTPUT = Path(__file__).resolve().parent.parent / "ai-models.js"

# Identifiant EcoLogits, nom affiché.
MODELS = [
    ("openai/gpt-6.2-sol", "GPT 6.2 Sol (OpenAI)"),
    ("openai/gpt-5.5", "GPT 5.5 (OpenAI)"),
    ("anthropic/claude-opus-5-5", "Claude Opus 5.5 (Anthropic)"),
    ("anthropic/claude-sonnet-5-5", "Claude Sonnet 5.5 (Anthropic)"),
    ("google/gemini-4-carbon", "Gemini 4 Carbon (Google)"),
    ("google/gemini-3.8-flash", "Gemini 3.8 Flash (Google)"),
    ("mistralai/mistral-large-4", "Mistral Large 4 (Mistral AI)"),
    ("mistralai/mistral-medium-2604", "Mistral Medium (Mistral AI)"),
]
# Tokens générés par usage : scénarios de la calculatrice EcoLogits.
TASKS = {"chat": 400, "report": 5000, "code": 100000}


def grams(model, tokens):
    """Fourchette [min, max] en g CO₂e pour une requête."""
    impacts = text_impacts(model, input_tokens=0, output_tokens=tokens)
    if impacts.gwp is None:
        raise SystemExit(f"{model} : {impacts.errors}")
    value = impacts.gwp.value
    bounds = (value.min, value.max) if hasattr(value, "min") else (value, value)
    return [float(f"{bound * 1000:.4g}") for bound in bounds]


rows = []
for model, name in MODELS:
    entry = {"key": model.split("/")[1], "name": name}
    entry.update({task: grams(model, tokens) for task, tokens in TASKS.items()})
    rows.append("  " + json.dumps(entry, ensure_ascii=False))

OUTPUT.write_text(
    "// Généré par tools/build-ai-models.py : ne pas modifier à la main.\n"
    "// SPDX-License-Identifier: MPL-2.0\n"
    "// This Source Code Form is subject to the terms of the Mozilla Public\n"
    "// License, v. 2.0. If a copy of the MPL was not distributed with this\n"
    "// file, You can obtain one at https://mozilla.org/MPL/2.0/.\n"
    f"// Source : EcoLogits {version('ecologits')} (GenAI Impact, MPL-2.0), https://ecologits.ai/\n"
    "// Fourchettes [min, max] en g CO₂e par usage : " +
    ", ".join(f"{task} = {tokens} tokens" for task, tokens in TASKS.items()) + ".\n"
    "var aiModels = [\n" + ",\n".join(rows) + "\n];\n", encoding="utf-8")
print(f"{len(rows)} modèles écrits dans {OUTPUT.name}")
