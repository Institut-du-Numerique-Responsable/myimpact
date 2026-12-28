// Généré par tools/build-ai-models.py : ne pas modifier à la main.
// SPDX-License-Identifier: MPL-2.0
// This Source Code Form is subject to the terms of the Mozilla Public
// License, v. 2.0. If a copy of the MPL was not distributed with this
// file, You can obtain one at https://mozilla.org/MPL/2.0/.
// Source : EcoLogits 0.12.0 (GenAI Impact, MPL-2.0), https://ecologits.ai/
// Fourchettes [min, max] en g CO₂e par usage : chat = 400 tokens, report = 5000 tokens, code = 100000 tokens.
var aiModels = [
  {"key": "gpt-6.2-sol", "name": "GPT 6.2 Sol (OpenAI)", "chat": [0.2425, 0.3669], "report": [2.814, 4.369], "code": [55.91, 87.01]},
  {"key": "gpt-5.5", "name": "GPT 5.5 (OpenAI)", "chat": [0.6929, 1.399], "report": [8.31, 17.14], "code": [165.6, 342.1]},
  {"key": "claude-opus-5-5", "name": "Claude Opus 5.5 (Anthropic)", "chat": [0.5053, 0.9424], "report": [5.953, 11.41], "code": [118.5, 227.5]},
  {"key": "claude-sonnet-5-5", "name": "Claude Sonnet 5.5 (Anthropic)", "chat": [0.1893, 0.2916], "report": [2.257, 3.532], "code": [44.95, 70.45]},
  {"key": "gemini-4-carbon", "name": "Gemini 4 Carbon (Google)", "chat": [1.474, 3.185], "report": [17.11, 38.49], "code": [340.1, 767.6]},
  {"key": "gemini-3.8-flash", "name": "Gemini 3.8 Flash (Google)", "chat": [0.5612, 0.9429], "report": [6.585, 11.36], "code": [131.0, 226.4]},
  {"key": "mistral-large-4", "name": "Mistral Large 4 (Mistral AI)", "chat": [0.09098, 0.09098], "report": [1.06, 1.06], "code": [21.07, 21.07]},
  {"key": "mistral-medium-2604", "name": "Mistral Medium (Mistral AI)", "chat": [0.04569, 0.04569], "report": [0.5711, 0.5711], "code": [11.42, 11.42]}
];
