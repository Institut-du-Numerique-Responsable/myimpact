#!/usr/bin/env ruby
# frozen_string_literal: true

require "pathname"
require "json"

ROOT = Pathname.new(__dir__).join("..").expand_path
HTML_FILES = ROOT.glob("**/*.html").freeze
DEVICE_FILES = %w[
  devices-en.js
  fr/devices.js
  nl/devices.js
  de/devices.js
  es/devices.js
  it/devices.js
].freeze

def assert(condition, message)
  abort "ÉCHEC : #{message}" unless condition
end

assert(HTML_FILES.length == 28, "28 pages HTML attendues (dont 404.html et 2 déclarations d'accessibilité), #{HTML_FILES.length} trouvées")

HTML_FILES.each do |path|
  content = path.read
  relative = path.relative_path_from(ROOT)
  assert(content.include?('content="width=device-width, initial-scale=1"'), "viewport accessible manquant dans #{relative}")
  # La page 404 ne charge aucun traceur : elle n'a pas besoin du bandeau.
  assert(content.include?("cookie-consent.js") || relative.to_s == "404.html", "gestion du consentement absente de #{relative}")
  assert(!content.include?("var _paq = window._paq"), "chargement Matomo direct dans #{relative}")
  assert(!content.include?('\n'), "séquence \\n littérale visible dans #{relative}")

  content.scan(/(?:href|src)="([^"]+)"/).flatten.each do |reference|
    next if reference.empty? || reference.match?(/\A(?:https?:|mailto:|tel:|#|data:|javascript:)/)

    target = reference.split(/[?#]/).first
    # Chemin absolu (page 404, servie à toute profondeur) : relatif à la racine du site.
    local_path = target.start_with?("/") ? ROOT.join(target.delete_prefix("/")) : path.dirname.join(target)
    local_path = local_path.join("index.html") if local_path.directory?
    assert(local_path.exist?, "référence locale cassée dans #{relative} : #{reference}")
  end
end

consent = ROOT.join("cookie-consent.js").read
assert(consent.include?('matomoHost + "matomo.js"'), "script Matomo auto-hébergé non configuré")
assert(consent.include?('push("matomoinr")'), "service Matomo soumis au consentement absent")

equipment = ROOT.join("equipment-additions.js").read
{
  '"production": 36.1' => "box/routeur",
  '"production": 6.25' => "clé USB",
  '"production": 109' => "SSD externe",
  '"production": 15.8' => "disque dur externe",
  '"production": 3.17' => "webcam externe",
  '"scope": "manufacturing-only"' => "périmètre matériel de la webcam"
}.each do |factor, label|
  assert(equipment.include?(factor), "facteur manquant pour #{label}")
end
assert(equipment.scan(/^[ ]{4}(?:en|fr|nl|de|es|it): \{$/).length == 6, "six traductions d’équipements attendues")
assert(equipment.include?('"production": window.impactCO2Factors.laptop'), "ordinateur portable générique récent absent")
assert(equipment.include?('"production": window.impactCO2Factors.smartphone'), "smartphone générique récent absent")
assert(equipment.include?("including MacBook"), "repère MacBook récent absent")
assert(equipment.include?("including iPhone"), "repère iPhone récent absent")
[
  "Apple MacBook Air 13-inch M4 (2025)",
  "Apple MacBook Air M2 256GB (2022)",
  "Dell Latitude 7450 (2024)",
  "Dell XPS 9320 (2022)",
  "HP EliteBook 8 G2i 14-inch (2026)",
  "HP Spectre x360 16-inch (2022)",
  "Lenovo ThinkPad X1 Carbon Gen 8 (2020)",
  "Apple iPhone 16 128GB (2024)",
  "Samsung Galaxy S25 (2025)",
  "OPPO Find X5 Pro (2022)"
].each { |model| assert(equipment.include?(model), "modèle récent manquant : #{model}") }
assert(equipment.include?('"scope": "manufacturer-model"'), "périmètre constructeur absent")
assert(equipment.include?('"scope": "generic-category-branded-example"'), "périmètre générique OPPO absent")
assert(equipment.include?('"scope": "boavizta-manufacturer-model"'), "périmètre Boavizta absent")

DEVICE_FILES.each do |relative|
  script = ROOT.join(relative).read
  assert(!script.match?(/201[0-4]/), "équipement 2010-2014 encore présent dans #{relative}")
  assert(!script.include?('"name": "Apple iPhone"'), "ancien iPhone générique encore présent dans #{relative}")
end
# Mêmes facteurs, dans le même ordre, quelle que soit la langue.
factors = DEVICE_FILES.to_h { |relative| [relative, ROOT.join(relative).read.scan(/"(production|usage)": ([\d.]+)/)] }
factors.each { |relative, values| assert(values.any? && values == factors["devices-en.js"], "facteurs de #{relative} différents de devices-en.js") }
assert(system("node", "--check", ROOT.join("equipment-additions.js").to_s, out: File::NULL), "syntaxe des équipements invalide")

mixes = ROOT.join("electricity-mixes.js").read.scan(/"indicator": "(\w+)", "energyMix": ([\d.]+)/).to_h.transform_values(&:to_f)
calculator_pages = %w[index.html fr/index.html nl/index.html de/index.html es/index.html it/index.html]
calculator_pages.each do |relative|
  content = ROOT.join(relative).read
  assert(content.include?("electricity-mixes.js"), "mix électriques absents de #{relative}")
  options = content[/id="select_country">(.*?)<\/select>/m, 1].scan(/value="(\w+)"/).flatten
  assert(options.sort == mixes.keys.sort, "pays proposés sans mix, ou l'inverse, dans #{relative}")
end
methodology_pages = %w[
  about-sustainable-it.html
  fr/a-propos-numerique-responsable.html
  nl/over-de-rekenmachine-duurzame-it.html
  de/about-sustainable-it.html
  es/about-sustainable-it.html
  it/about-sustainable-it.html
]
methodology_pages.each do |relative|
  content = ROOT.join(relative).read
  assert(content.include?("https://www.electricitymaps.com/"), "source électrique absente de #{relative}")
  table = content[%r{/ kWh</th></tr></thead>(.*?)</table>}m, 1]
  shown = table.scan(/>(\d[.,]\d+)</).flatten.map { |number| number.tr(",", ".").to_f }
  assert(shown == mixes.values.sort, "tableau des mix différent de electricity-mixes.js dans #{relative}")
end

calculator = ROOT.join("calculator.js").read
ai_models = JSON.parse(ROOT.join("ai-models.js").read[/var aiModels = (.*);/m, 1])
calculator_pages.each do |relative|
  content = ROOT.join(relative).read
  assert(content.match?(/ai-models\.js.*calculator\.js/m), "facteurs IA absents ou chargés après le calculateur dans #{relative}")
  assert(content.include?(%(id="ai_model_hint" role="status" hidden)), "avertissement ai_model absent de #{relative}")
  assert(!content.match?(/visio_tool_hint|impact_visio_weekly|_quotidien"/), "ancien avertissement visio ou case hebdo, quotidien dans #{relative}")
  %w[visio_tool ai_model].each { |id| assert(content.match?(/<fieldset class="tools" id="#{id}"[^>]*>\s*<legend class="question">[^<]+<\/legend>/) && content.include?(%(id="#{id}_split" hidden)), "choix multiple #{id} absent ou sans légende dans #{relative}") }
  %w[ai_chat ai_report ai_code].each do |id|
    assert(content.include?(%(for="#{id}")) && content.include?(%(id="#{id}")), "champ #{id} absent ou sans étiquette dans #{relative}")
  end
end
methodology_pages.each do |relative|
  content = ROOT.join(relative).read
  ai_models.each do |model|
    row = content[%r{<td[^>]*>#{Regexp.escape(model["name"])}</td>(.*?)</tr>}m, 1]
    assert(row, "modèle #{model["name"]} absent des sources de #{relative}")
    # Tableau arrondi à trois chiffres significatifs : 0,5 % d'écart au plus.
    cells = row.scan(%r{<td[^>]*>(.*?)</td>}m).flatten.map { |cell| cell.tr(",", ".").scan(/\d+(?:\.\d+)?/).map(&:to_f) }
    expected = model.values_at("chat", "report", "code").map(&:uniq)
    same = cells.map(&:length) == expected.map(&:length) &&
           cells.flatten.zip(expected.flatten).all? { |shown, value| (shown - value).abs <= value * 0.0051 }
    assert(same, "valeurs de #{model["name"]} différentes de ai-models.js dans #{relative}")
  end
end
assert(calculator.include?("function positiveNumber"), "validation numérique absente du calculateur")
assert(calculator.include?('[["model", "model_" + newId], ["lifetime", "lifetime_" + newId], ["quantity", "quantity_" + newId]]'), "identifiants d'équipement non uniques")
assert(system("node", "--check", ROOT.join("calculator.js").to_s, out: File::NULL), "syntaxe du calculateur invalide")
DEVICE_FILES.each do |relative|
  path = ROOT.join(relative)
  assert(path.read.start_with?("// ") && path.read.include?("var deviceTypes = ["), "liste d'équipements absente de #{relative}")
  assert(system("node", "--check", path.to_s, out: File::NULL), "syntaxe JavaScript invalide dans #{relative}")
end

assert(system("node", "--check", ROOT.join("cookie-consent.js").to_s, out: File::NULL), "syntaxe du consentement invalide")

impact_co2 = ROOT.join("impactco2-equivalents.js").read
%w[repasavecduboeuf ordinateurportable smartphone voiturethermique avion-moyencourrier avion-longcourrier].each do |slug|
  assert(impact_co2.include?(slug), "équivalent Impact CO₂ manquant : #{slug}")
end
assert(impact_co2.include?('credentials: "omit"'), "identifiants indûment transmis à Impact CO₂")
assert(system("node", ROOT.join("tests/check-impactco2.js").to_s, out: File::NULL), "intégration Impact CO₂ invalide")
assert(system("node", ROOT.join("tests/check-calculator.js").to_s, out: File::NULL), "résultat du calculateur faux")
calculator_pages.each do |relative|
  content = ROOT.join(relative).read
  assert(content.include?("impactco2-equivalents.js"), "API Impact CO₂ absente de #{relative}")
  assert(content.include?("INR &amp; ISIT"), "nom de site INR/ISIT absent de #{relative}")
  assert(content.include?("https://institutnr.org/"), "INR France absent de #{relative}")
  assert(content.include?("https://isit-be.org/"), "ISIT Belgique absent de #{relative}")
  assert(content.include?("https://isit-ch.org/"), "ISIT Suisse absent de #{relative}")
  json_ld = content[/<script type="application\/ld\+json">\s*(.*?)\s*<\/script>/m, 1]
  assert(json_ld && JSON.parse(json_ld), "JSON-LD invalide dans #{relative}")
end
assert(HTML_FILES.none? { |path| path.read.include?("monconvertisseurco2.fr") }, "ancien convertisseur CO₂ encore référencé")
legal_pages = %w[
  legal-notice.html fr/mentions-legales.html nl/wettelijke-vermeldingen.html
  de/rechtliche-hinweise.html es/aviso-legal.html it/note-legali.html
]
legal_pages.each do |relative|
  content = ROOT.join(relative).read
  assert(content.include?("https://impactco2.fr/doc/api"), "API Impact CO₂ absente de #{relative}")
  assert(content.include?("https://impactco2.fr/politique-de-confidentialite"), "confidentialité Impact CO₂ absente de #{relative}")
  assert(content.include?("THIRD_PARTY_NOTICES.md"), "notice des composants tiers absente de #{relative}")
end

assert(HTML_FILES.none? { |path| path.read.include?("Font Awesome Pro") }, "icône Font Awesome Pro encore présente")
assert(ROOT.join("THIRD_PARTY_NOTICES.md").read.include?("Font Awesome Free 7.3.1"), "attribution Font Awesome Free absente")
assert(ROOT.join("ai-models.js").read.include?("SPDX-License-Identifier: MPL-2.0"), "licence MPL-2.0 absente de ai-models.js")
assert(ROOT.join("LICENSES/MPL-2.0.txt").file?, "texte de la MPL-2.0 absent")
methodology_pages.each { |relative| assert(ROOT.join(relative).read.include?("10.21105/joss.07471"), "article EcoLogits non cité dans #{relative}") }
assert(ROOT.join("fonts/OFL.txt").read.include?("SIL OPEN FONT LICENSE"), "licence Montserrat absente")
assert(ROOT.join("README.md").read.include?("CC0 1.0 Universal"), "licence du README incohérente avec LICENSE")

# Fil d'Ariane : « MyImpact » mène à l'accueil de la langue de la page.
HTML_FILES.each do |path|
  content = path.read
  home = content[/"position": 1,\s*"name": "MyImpact",\s*"item": "([^"]+)"/, 1]
  next unless home
  lang = content[/<html lang="([a-z]+)"/, 1]
  assert(home == "https://myimpact.isit-europe.org/#{lang == "en" ? "" : "#{lang}/"}", "fil d'Ariane faux dans #{path.relative_path_from(ROOT)} : #{home}")
end
calculator_pages.each { |relative| assert(!ROOT.join(relative).read.include?('href="#"'), "lien vide dans #{relative}") }

presentation = ROOT.join("fr/presentation-myimpact.html").read
assert(presentation.include?('rel="canonical"'), "URL canonique absente de la présentation")
assert(presentation.include?('"@type": "WebApplication"'), "données structurées WebApplication absentes")
assert(presentation.include?('"@type": "FAQPage"'), "données structurées FAQ absentes")
assert(ROOT.join("sitemap.xml").read.include?("fr/presentation-myimpact.html"), "présentation absente du sitemap")
stylesheet = ROOT.join("stylesheet-inr.css").read
assert(stylesheet.include?(".block-unit"), "style des unités absent des libellés")
calculator_pages.each do |relative|
  content = ROOT.join(relative).read
  assert(content.scan('class="block-unit"').length == 9, "9 libellés avec unité attendus dans #{relative}")
end
assert(stylesheet.include?('#total_impact::after'), "unités absentes des totaux")

# Audit du 2026-12-18 : régressions à ne pas réintroduire.
calculator_pages.each do |relative|
  content = ROOT.join(relative).read
  assert(!content.include?('"FAQPage"'), "FAQPage sans FAQ visible dans #{relative}")
  assert(!content.include?('"HowTo"'), "HowTo inutile dans #{relative}")
end
HTML_FILES.each do |file|
  content = file.read
  assert(!content.include?("texte_94-2021_green-cloud-computing.pdf"), "lien UBA mort dans #{file}")
  content.scan(%r{"logo": "https://myimpact\.isit-europe\.org/([^"]+)"}).flatten.each do |logo|
    assert(ROOT.join(logo).file?, "logo JSON-LD absent : #{logo}")
  end
end
assert(!consent.include?(%q{push("matomocloud")}), "service matomocloud (repli avant consentement) réintroduit")
assert(consent.include?("fallback: function () {}"), "le service Matomo ne doit rien charger sans consentement")
assert(stylesheet.include?("#logo img{max-width:100%;height:auto}"), "logo déformé sur mobile")
assert(stylesheet.include?("results__sum{display:flex;flex-wrap:wrap") && stylesheet.match?(/h1\{[^}]*overflow-wrap:anywhere/), "débordement horizontal à 320 px (RGAA 10.11)")

calculator_pages.each do |relative|
  content = ROOT.join(relative).read
  assert(content.include?('<main id="main">'), "<main> absent de #{relative}")
  assert(content.include?('class="skip-link" href="#main"'), "lien d'évitement absent de #{relative}")
  assert(content.include?('id="total_announce" role="status" aria-live="polite"'), "total non annoncé dans #{relative}")
  assert(content.include?('<fieldset class="groupe" data-device-id="1">'), "équipement sans fieldset dans #{relative}")
  assert(content.match?(/Accessibilit|Toegankelijkheid|Barrierefreiheit|Accesibilidad/), "mention d'accessibilité absente de #{relative}")
end
assert(!calculator.include?("Mon équipement n°"), "titre d'équipement en dur dans le calculateur")

# CSP sans 'unsafe-inline' pour les scripts : ni jQuery, ni attribut on*, ni
# script inline hors redirection de langue, dont l'empreinte figure dans la CSP.
require "digest"
require "base64"
htaccess = ROOT.join(".htaccess").read
csp = htaccess[/Content-Security-Policy "([^"]+)"/, 1]
script_src = csp[/script-src ([^;]+);/, 1]
assert(!script_src.include?("'unsafe-inline'"), "script-src autorise encore les scripts inline")
assert(!ROOT.join("jquery-3.7.1.min.js").exist?, "jQuery réintroduit")
HTML_FILES.each do |path|
  content = path.read
  relative = path.relative_path_from(ROOT)
  assert(!content.include?("jquery"), "jQuery chargé par #{relative}")
  assert(!content.match?(/\son[a-z]+\s*=/i), "attribut de gestionnaire inline (on*) dans #{relative}")
  assert(!content.match?(/href\s*=\s*["']?\s*javascript:/i), "lien javascript: dans #{relative}")
  content.scan(%r{<script(?![^>]*\bsrc=)(?![^>]*ld\+json)[^>]*>(.*?)</script>}m).flatten.each do |inline|
    digest = "'sha256-#{Base64.strict_encode64(Digest::SHA256.digest(inline))}'"
    assert(script_src.include?(digest), "script inline de #{relative} absent de la CSP (#{digest})")
  end
end
calculator_pages.each do |relative|
  content = ROOT.join(relative).read
  # Étiquette calculée sur place : aucune iframe ne reçoit les saisies.
  assert(content.include?('id="total_equivalent"') && !content.include?("<iframe"), "équivalent absent ou iframe dans #{relative}")
  assert(content[/<footer.*/m].scan('class="partners__logo"').length == 2, "logos INR et ISIT absents du pied de page de #{relative}")
  %w[device online ai cloud emails business-trips].each { |id| assert(content.include?(%(class="part" href="##{id}")) && content.include?(%(id="part_#{id}")) && content.include?(%(<section id="#{id}")), "rubrique #{id} absente du sommaire de #{relative}") }
  assert(content.include?('id="dots"') && content.include?('id="dot_unit"'), "champ de points absent de #{relative}")
  assert(content.include?('id="breakdown"') && content.include?('id="breakdown_block"'), "répartition par poste absente de #{relative}")
  assert(content[/<select id="storage_region".*?<\/select>/m].to_s.scan(/value="(\w+)"/).flatten == %w[fr ie us], "lieux d'hébergement du stockage absents de #{relative}")
  assert(content.include?('id="storage_min"') && content.include?('id="storage_max"'), "fourchette du stockage absente de #{relative}")
  %w[lifetime camera ai attachments hosting train].each { |key| assert(content.include?(%(id="lever_#{key}" hidden)) && content.include?(%(id="lever_#{key}_value")), "levier #{key} absent de #{relative}") }
  # Total visible pendant la saisie, et chaque résultat nommé.
  assert(content.include?('id="total_bar"') && content.include?("data-remove-label="), "barre de total ou retrait d'équipement absent de #{relative}")
  assert(content.scan(/data-label="[^"]+"/).length == 8, "résultat sans intitulé dans #{relative}")
  assert(content.match?(/<select data-device-field="model"[^>]*><option value="placeholder">/), "choix d'équipement sans option par défaut dans #{relative}")
  assert(content.include?('data-lang-choice="en"'), "choix de l'anglais non mémorisé dans #{relative}")
end
assert(htaccess.include?('ExpiresByType text/html            "access plus 0 seconds"'), "HTML non revalidé : les versions ?v= ne seraient pas vues")
assert(stylesheet.include?("html{font-size:62.5%}"), "taille de police du navigateur écrasée")

# security.txt (RFC 9116) : contact présent, date d'expiration à venir.
require "time"
security = ROOT.join(".well-known/security.txt").read
assert(security.match?(/^Contact: https:\/\//), "security.txt sans contact")
expires = security[/^Expires: (.+)$/, 1]
assert(expires && Time.iso8601(expires) > Time.now, "security.txt expiré : mettre à jour Expires")
HTML_FILES.each do |file|
  assert(!file.read.match?(/green-cloud-computing"[^>]*>[^<]*PDF/), "le lien UBA mène à une page, pas à un PDF (#{file})")
end

# Contrôles issus du test Tanaguru Webext (RGAA 4.1) du 2026-12-18.
require "cgi"
HTML_FILES.each do |path|
  content = path.read
  relative = path.relative_path_from(ROOT)
  # 9.2.1 et 12.7 : une zone principale et un lien d'évitement qui y mène.
  assert(content.scan(/<main\b/).length == 1, "une seule balise <main> attendue dans #{relative}")
  target = content[/class="skip-link" href="#([^"]+)"/, 1]
  assert(target && content.include?(%(id="#{target}")), "lien d'évitement absent ou sans cible dans #{relative}")
  # 6.1 : le title d'un lien reprend son intitulé visible (texte ou alt).
  content.scan(%r{<a\b([^>]*)>(.*?)</a>}m).each do |attrs, inner|
    title = attrs[/\btitle="([^"]*)"/, 1]
    next unless title
    text = CGI.unescapeHTML(inner.gsub(/<[^>]+>/, " ")).gsub(/\s+/, " ").strip
    name = text.empty? ? inner.scan(/alt="([^"]*)"/).join(" ") : text
    assert(CGI.unescapeHTML(title).downcase.include?(name.downcase), "title « #{title} » sans l'intitulé « #{name} » dans #{relative}")
  end
  # 5.7 : en-têtes de colonne associés aux cellules.
  assert(!content.match?(/<th scope="[a-z]+"[a-z]/), "balise de tableau corrompue dans #{relative}")
  assert(content.scan("<thead>").length == content.scan("</thead>").length, "<thead> mal formé dans #{relative}")
  content.scan(%r{<thead>.*?</thead>}m).each do |thead|
    assert(!thead.match?(/<th(?![^>]*\bscope=)[\s>]/), "<th> sans scope dans #{relative}")
  end
  # 1.1.5 et 1.2.4 : SVG décoratif masqué, ou SVG porteur d'information nommé.
  content.scan(/<svg\b[^>]*>/).each do |svg|
    assert(svg.include?('aria-hidden="true"') || svg.include?('role="img"'), "SVG ni masqué ni nommé dans #{relative}")
  end
end

puts "OK : 28 pages, 6 calculateurs, Impact CO₂, les équipements, les localisations et la présentation SEO contrôlés"
